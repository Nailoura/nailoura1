/* تعاملات سبک صفحات جزئیات؛ همه عملیات در مرورگر و صرفاً نمایشی‌اند. */
document.addEventListener("DOMContentLoaded", () => {
  const lastDate = document.querySelector("#lastDate");
  const result = document.querySelector("#reminderResult");
  if (lastDate) lastDate.addEventListener("change", () => {
    if (!lastDate.value) return;
    const date = new Date(`${lastDate.value}T12:00:00`);
    date.setDate(date.getDate() + 21);
    result.textContent = `زمان پیشنهادی برای بررسی و ترمیم: ${new Intl.DateTimeFormat("fa-IR").format(date)}`;
  });
  const photo = document.querySelector("#detailPhoto");
  const preview = document.querySelector("#detailPreview");
  if (photo && preview) photo.addEventListener("change", () => {
    const file = photo.files?.[0];
    if (!file || !file.type.startsWith("image/")) return;
    preview.src = URL.createObjectURL(file);
    preview.hidden = false;
  });
});
