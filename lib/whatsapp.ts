export const WHATSAPP_URL = "https://wa.me/971503482477";

/** WhatsApp chat link with an enquiry about one experience already typed in. */
export function experienceWhatsAppUrl(title: string) {
  const message = `Hi ECHO BOOTHS! I'm interested in the ${title} for my event. Could you please share more information?`;
  return `${WHATSAPP_URL}?text=${encodeURIComponent(message)}`;
}
