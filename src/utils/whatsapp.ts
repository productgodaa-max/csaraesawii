// رقم الواتس الرسمي للمنصة
export const WHATSAPP_NUMBER = '201095937515';
export const WHATSAPP_URL = `https://wa.me/${WHATSAPP_NUMBER}`;

/**
 * يفتح محادثة واتس اب بعدة طرق احتياطية لضمان عملها
 * في أكبر عدد ممكن من البيئات (متصفحات، تطبيقات جوال، إلخ)
 */
export function openWhatsApp(message?: string) {
  const text = message ? `?text=${encodeURIComponent(message)}` : '';
  const url = `${WHATSAPP_URL}${text}`;

  try {
    // المحاولة الأولى: فتح نافذة/تبويب جديد
    const newWindow = window.open(url, '_blank', 'noopener,noreferrer');

    // إذا تم حظر النافذة المنبثقة (popup blocker) أو فشلت المحاولة
    if (!newWindow || newWindow.closed || typeof newWindow.closed === 'undefined') {
      // المحاولة الثانية: التنقل في نفس النافذة
      window.location.href = url;
    }
  } catch (error) {
    // المحاولة الثالثة: كحل أخير
    window.location.assign(url);
  }
}
