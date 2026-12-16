/* ================================================================
   تنظیمات مرکزی تصاویر Nailoura
   برای تعویض هر تصویر، فایل PNG دلخواه را در assets/images قرار بده
   و فقط نام فایل متناظر را در این شیء تغییر بده.
   فرمت پیشنهادی: PNG شفاف برای لوگو و آیکن‌ها.
   ================================================================ */
window.NAILOURA_CONFIG = {
  images: {
    logo: "assets/images/logo.png",
    nailArt: "assets/images/nail-art.png",
    "service-reminder": "assets/images/reminder.png",
    "service-gallery": "assets/images/gallery.png",
    "service-upload": "assets/images/upload.png",
    "service-home": "assets/images/home.png",
    "service-care": "assets/images/care.png",
    "service-club": "assets/images/club.png",
    "service-packages": "assets/images/packages.png",
    "service-pedicure": "assets/images/pedicure.png",
    "service-nail-extension": "assets/images/nail-extension.png",
    "service-manicure": "assets/images/manicure.png",
    "social-instagram": "assets/images/instagram.png",
    "social-telegram": "assets/images/telegram.png",
    "social-booking": "assets/images/booking.png",
  }
};

/* بارگذاری پویا: اگر PNG موجود نباشد، جای خالی خراب نمایش داده نمی‌شود. */
document.addEventListener("DOMContentLoaded", () => {
  const imageMap = window.NAILOURA_CONFIG?.images || {};
  document.querySelectorAll("img[data-image]").forEach((image) => {
    const key = image.dataset.image;
    const source = imageMap[key];
    if (!source) return;
    // مسیرها در صفحه اصلی از ریشه پروژه و در صفحات داخلی از پوشه والد خوانده می‌شوند.
    const basePath = document.body.classList.contains("detail-page") ? "../" : "";
    image.src = basePath + source;
    image.addEventListener("error", () => {
      image.hidden = true;
      image.closest(".service-card__icon")?.classList.add("icon-image-missing");
    }, { once: true });
  });
});
