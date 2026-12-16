/* ================================================================
   تعامل‌های فرانت‌اند Nailoura
   نکته: این فایل هیچ درخواست شبکه‌ای ارسال نمی‌کند. رزرو، پرداخت و
   بارگذاری عکس در این نسخه فقط برای نمایش رفتار رابط کاربری هستند.
   ================================================================ */

// انتخاب عناصر اصلی صفحه برای دسترسی ساده‌تر در توابع مختلف
const bookingForm = document.querySelector('#bookingForm');
const bookingSection = document.querySelector('#booking');
const toast = document.querySelector('#toast');
const dialog = document.querySelector('#infoDialog');
const dialogContent = document.querySelector('#dialogContent');
const dialogClose = document.querySelector('#dialogClose');

// عناصر انتخاب خدمات
const serviceCards = [...document.querySelectorAll('.service-card')];
const servicePickerToggle = document.querySelector('#servicePickerToggle');
const servicePickerPanel = document.querySelector('#servicePickerPanel');
const servicePickerText = document.querySelector('#servicePickerText');
const serviceCheckboxes = [...document.querySelectorAll('input[name="services"]')];
const selectedServicesBox = document.querySelector('#selectedServices');

// عناصر آپلود و پیش‌نمایش تصویر
const photoInput = document.querySelector('#nailPhoto');
const filePreview = document.querySelector('#filePreview');
const filePreviewImage = document.querySelector('#filePreviewImage');
const filePreviewName = document.querySelector('#filePreviewName');
const removePhotoButton = document.querySelector('#removePhoto');

// نگهداری زمان پیام برای جلوگیری از باقی ماندن متن قبلی
let toastTimer = null;

/* نمایش پیام کوچک پایین صفحه؛ برای موفقیت، خطا و راهنمایی */
function showToast(message) {
  toast.textContent = message;
  toast.classList.add('is-visible');
  window.clearTimeout(toastTimer);
  toastTimer = window.setTimeout(() => {
    toast.classList.remove('is-visible');
  }, 3000);
}

/* نمایش پنجره راهنما با محتوای HTML کنترل‌شده از همین فایل */
function openDialog(markup) {
  dialogContent.innerHTML = markup;
  if (typeof dialog.showModal === 'function') {
    dialog.showModal();
  } else {
    // پشتیبان ساده برای مرورگرهای قدیمی‌تر که dialog را پشتیبانی نمی‌کنند
    dialog.setAttribute('open', '');
  }
}

/* بستن پنجره راهنما */
function closeDialog() {
  if (typeof dialog.close === 'function') dialog.close();
  else dialog.removeAttribute('open');
}

dialogClose.addEventListener('click', closeDialog);
dialog.addEventListener('click', (event) => {
  // اگر کاربر روی فضای تیره بیرون پنجره کلیک کند، پنجره بسته می‌شود
  if (event.target === dialog) closeDialog();
});

/* به‌روزرسانی نوشته دکمه انتخاب خدمات و برچسب خدمات انتخاب‌شده */
function refreshSelectedServices() {
  const selected = serviceCheckboxes.filter((checkbox) => checkbox.checked).map((checkbox) => checkbox.value);
  servicePickerText.textContent = selected.length
    ? `${selected.length} خدمت انتخاب شد`
    : 'انتخاب خدمات';

  selectedServicesBox.innerHTML = '';
  selected.forEach((service) => {
    const chip = document.createElement('span');
    chip.textContent = service;
    selectedServicesBox.appendChild(chip);
  });

  // کارت‌های خدمات بالای صفحه نیز با انتخاب‌های فرم همگام می‌شوند
  serviceCards.forEach((card) => {
    const value = card.dataset.service;
    card.classList.toggle('is-selected', Boolean(value && selected.includes(value)));
  });
}

/* باز و بسته کردن منوی انتخاب خدمت */
servicePickerToggle.addEventListener('click', () => {
  const willOpen = servicePickerPanel.hidden;
  servicePickerPanel.hidden = !willOpen;
  servicePickerToggle.setAttribute('aria-expanded', String(willOpen));
});

// هر تغییر در تیک خدمات باعث به‌روزرسانی تعداد و برچسب‌ها می‌شود
serviceCheckboxes.forEach((checkbox) => {
  checkbox.addEventListener('change', refreshSelectedServices);
});

/* انتخاب خدمت از کارت‌های بالای صفحه و انتقال به فرم رزرو */
function selectService(serviceName) {
  const matchingCheckbox = serviceCheckboxes.find((checkbox) => checkbox.value === serviceName);

  if (!matchingCheckbox) {
    showToast('برای این مورد، از بخش انتخاب خدمات استفاده کنید.');
    return;
  }

  matchingCheckbox.checked = true;
  refreshSelectedServices();
  servicePickerPanel.hidden = true;
  servicePickerToggle.setAttribute('aria-expanded', 'false');
  bookingSection.scrollIntoView({ behavior: 'smooth', block: 'start' });
  showToast(`${serviceName} به خدمات انتخاب‌شده اضافه شد.`);
}

/* پنجره‌های محتوایی برای لینک‌هایی که در تصویر به بخش‌های داخلی اشاره دارند */
const dialogTemplates = {
  packages: `
    <h2 id="dialogTitle">پکیج‌های مناسبتی</h2>
    <p>برای مناسبت‌های خاص می‌توانید چند خدمت را در قالب یک پکیج رزرو کنید.</p>
    <ul class="dialog-list">
      <li>پکیج دست: کاشت یا ژلیش به همراه طراحی ساده</li>
      <li>پکیج دست و پا: خدمات هماهنگ برای یک استایل کامل</li>
      <li>پکیج مناسبتی: طراحی ویژه متناسب با سلیقه شما</li>
    </ul>
    <p>جزئیات و قیمت نهایی پس از انتخاب خدمات هماهنگ می‌شود.</p>
  `,
  club: `
    <h2 id="dialogTitle">باشگاه مشتریان</h2>
    <p>در نسخه کامل سایت می‌توان امتیاز خرید، کد تخفیف و پیشنهادهای اختصاصی را به حساب مشتری متصل کرد.</p>
    <ul class="dialog-list">
      <li>ثبت سوابق نوبت‌ها</li>
      <li>هدیه تولد و پیشنهادهای مناسبتی</li>
      <li>امتیاز برای معرفی مشتری جدید</li>
    </ul>
  `,
  care: `
    <h2 id="dialogTitle">راهنمای مراقبت از ناخن</h2>
    <ul class="dialog-list">
      <li>در ۲۴ ساعت اول، از وارد کردن فشار زیاد به ناخن‌ها خودداری کنید.</li>
      <li>هنگام استفاده از شوینده‌ها دستکش بپوشید.</li>
      <li>برای حفظ رطوبت پوست اطراف ناخن از روغن کوتیکول استفاده کنید.</li>
      <li>برای جدا کردن مواد، ناخن را نکنید و زمان ترمیم را به تعویق نیندازید.</li>
    </ul>
  `,
  gallery: `
    <h2 id="dialogTitle">گالری مدل‌ها</h2>
    <p>چند نمونه رنگ و فرم به‌صورت گرافیکی و نمایشی:</p>
    <div class="dialog-gallery" aria-label="نمونه‌های طراحی ناخن">
      <div class="gallery-swatch"><span class="gallery-nail"></span></div>
      <div class="gallery-swatch" style="background:linear-gradient(145deg,#e6d3bd,#f5e8dc)"><span class="gallery-nail" style="background:linear-gradient(90deg,#9a5d42,#e0b99a 65%,#f4dfca)"></span></div>
      <div class="gallery-swatch" style="background:linear-gradient(145deg,#edd5df,#e4c4ce)"><span class="gallery-nail" style="background:linear-gradient(90deg,#bd668d,#f0c4d5 65%,#fff0f2)"></span></div>
    </div>
  `
};

/* رویداد کلیک روی میانبرهای بالای صفحه */
serviceCards.forEach((card) => {
  // کارت‌های جدید لینک صفحه مستقل هستند؛ فقط دکمه‌های قدیمی فرم رفتار انتخاب خدمت دارند.
  if (card.tagName !== 'BUTTON') return;
  card.addEventListener('click', () => {
    const action = card.dataset.action;
    const service = card.dataset.service;

    // کارت‌هایی که مستقیماً یک خدمت را انتخاب می‌کنند
    if (service) {
      selectService(service);
      return;
    }

    // کارت‌های ناوبری و راهنما
    switch (action) {
      case 'home':
        window.scrollTo({ top: 0, behavior: 'smooth' });
        break;
      case 'upload':
        bookingSection.scrollIntoView({ behavior: 'smooth', block: 'start' });
        // باز کردن انتخاب‌گر فایل در همان رویداد کلیک، برای سازگاری بهتر مرورگرها
        photoInput.click();
        break;
      case 'reminder':
        selectService('ترمیم ناخن');
        showToast('برای یادآوری ترمیم، تاریخ پیشنهادی خود را انتخاب کنید.');
        break;
      case 'packages':
      case 'club':
      case 'care':
      case 'gallery':
        openDialog(dialogTemplates[action]);
        break;
      default:
        showToast('این بخش در نسخه نمایشی فعال نیست.');
    }
  });
});

/* تاریخ رزرو را از امروز به بعد محدود می‌کنیم تا تاریخ گذشته انتخاب نشود */
const dateInput = document.querySelector('#bookingDate');
const today = new Date();
const localToday = new Date(today.getTime() - today.getTimezoneOffset() * 60000)
  .toISOString()
  .slice(0, 10);
dateInput.min = localToday;

/* نمایش پیش‌نمایش عکس انتخاب‌شده؛ عکس به سرور ارسال نمی‌شود */
let currentPhotoUrl = null;
photoInput.addEventListener('change', () => {
  const file = photoInput.files && photoInput.files[0];
  if (!file) return;

  // فقط فایل تصویری پذیرفته می‌شود و حجم خیلی بزرگ هشدار می‌گیرد
  if (!file.type.startsWith('image/')) {
    showToast('لطفاً یک فایل تصویری انتخاب کنید.');
    photoInput.value = '';
    return;
  }
  if (file.size > 8 * 1024 * 1024) {
    showToast('حجم عکس باید کمتر از ۸ مگابایت باشد.');
    photoInput.value = '';
    return;
  }

  if (currentPhotoUrl) URL.revokeObjectURL(currentPhotoUrl);
  currentPhotoUrl = URL.createObjectURL(file);
  filePreviewImage.src = currentPhotoUrl;
  filePreviewName.textContent = file.name;
  filePreview.hidden = false;
  showToast('عکس برای پیش‌نمایش انتخاب شد.');
});

/* حذف عکس انتخاب‌شده و پاک کردن پیش‌نمایش */
function clearPhoto() {
  photoInput.value = '';
  filePreview.hidden = true;
  filePreviewImage.removeAttribute('src');
  filePreviewName.textContent = '';
  if (currentPhotoUrl) {
    URL.revokeObjectURL(currentPhotoUrl);
    currentPhotoUrl = null;
  }
}
removePhotoButton.addEventListener('click', clearPhoto);

/* اعتبارسنجی اولیه شماره موبایل ایران */
function isValidIranianMobile(value) {
  // فاصله و خط تیره احتمالی از شماره حذف می‌شود
  const normalized = value.replace(/[\s-]/g, '');
  return /^(\+98|0098|0)?9\d{9}$/.test(normalized);
}

/* ثبت نمایشی فرم؛ در پروژه واقعی این بخش باید به API و درگاه امن متصل شود */
bookingForm.addEventListener('submit', (event) => {
  event.preventDefault();

  const fullName = document.querySelector('#fullName').value.trim();
  const phone = document.querySelector('#phone').value.trim();
  const chosenServices = serviceCheckboxes.filter((checkbox) => checkbox.checked).map((checkbox) => checkbox.value);
  const selectedPayment = document.querySelector('input[name="payment"]:checked')?.value || 'بیعانه';
  const chosenDate = dateInput.value;
  const chosenTime = document.querySelector('#bookingTime').value;

  // جلوگیری از ارسال فرم بدون انتخاب خدمت
  if (chosenServices.length === 0) {
    servicePickerPanel.hidden = false;
    servicePickerToggle.setAttribute('aria-expanded', 'true');
    showToast('لطفاً حداقل یک خدمت انتخاب کنید.');
    servicePickerToggle.focus();
    return;
  }

  // بررسی شماره تماس پیش از نمایش رسید دمو
  if (!isValidIranianMobile(phone)) {
    document.querySelector('#phone').setCustomValidity('شماره موبایل را به شکل صحیح وارد کنید.');
    document.querySelector('#phone').reportValidity();
    document.querySelector('#phone').setCustomValidity('');
    return;
  }

  // تبدیل تاریخ میلادی ورودی به رشته فارسی/محلی برای نمایش در رسید
  const formattedDate = new Intl.DateTimeFormat('fa-IR', {
    year: 'numeric', month: 'long', day: 'numeric'
  }).format(new Date(`${chosenDate}T12:00:00`));

  const safeName = escapeHtml(fullName);
  const safeDate = escapeHtml(formattedDate);
  const safeTime = escapeHtml(chosenTime);
  const safeServices = chosenServices.map(escapeHtml).join('، ');

  openDialog(`
    <h2 id="dialogTitle">درخواست شما ثبت شد 🎀</h2>
    <p>این یک رسید نمایشی است و به معنی رزرو قطعی یا پرداخت وجه نیست.</p>
    <ul class="dialog-list">
      <li>نام: ${safeName}</li>
      <li>خدمات: ${safeServices}</li>
      <li>تاریخ: ${safeDate}</li>
      <li>ساعت: ${safeTime}</li>
      <li>روش پرداخت انتخاب‌شده: ${escapeHtml(selectedPayment)}</li>
    </ul>
    <p style="margin-top:14px">در نسخه واقعی، درخواست برای مدیریت سایت ارسال و پس از تأیید با شما هماهنگ می‌شود.</p>
  `);

  // پیام موفقیت نمایشی؛ فرم پاک نمی‌شود تا کاربر بتواند جزئیات را بررسی کند
  showToast('درخواست آزمایشی با موفقیت ثبت شد.');
});

/* جلوگیری از تزریق HTML هنگام قرار دادن متن ورودی کاربر در رسید نمایشی */
function escapeHtml(value) {
  return String(value).replace(/[&<>"']/g, (character) => ({
    '&': '&amp;',
    '<': '&lt;',
    '>': '&gt;',
    '"': '&quot;',
    "'": '&#39;'
  })[character]);
}

/* با کلیک بیرون منوی انتخاب خدمات، پنل بسته می‌شود */
document.addEventListener('click', (event) => {
  const clickedInsidePicker = event.target.closest('.service-picker');
  if (!clickedInsidePicker && !servicePickerPanel.hidden) {
    servicePickerPanel.hidden = true;
    servicePickerToggle.setAttribute('aria-expanded', 'false');
  }
});

// وضعیت اولیه کارت‌ها و برچسب‌ها یک‌بار در شروع صفحه هماهنگ می‌شود
refreshSelectedServices();
