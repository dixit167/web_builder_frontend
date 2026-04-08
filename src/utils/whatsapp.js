export function getWhatsAppLink(phone) {
  const cleaned = phone.replace(/[^0-9]/g, '');
  if (!cleaned) return '#';
  return `https://wa.me/${cleaned}`;
}
