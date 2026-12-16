/**
 * WhatsApp-Hilfsfunktionen (client- und serverseitig nutzbar).
 * WhatsApp ist nur aktiv, wenn NEXT_PUBLIC_WHATSAPP_NUMBER gesetzt ist (internationales Format, z. B. 4917612345678).
 */
export const whatsappNumber = (process.env.NEXT_PUBLIC_WHATSAPP_NUMBER ?? "").replace(/\D/g, "");
export const whatsappEnabled = whatsappNumber.length >= 8;

/** Deutsche Telefonnummer in internationales Format ohne „+“ bringen (für wa.me-Links). */
export function normalizePhone(input: string): string | null {
  let n = input.trim().replace(/[\s()/.-]/g, "");
  if (n.startsWith("+")) n = n.slice(1);
  else if (n.startsWith("00")) n = n.slice(2);
  else if (n.startsWith("0")) n = "49" + n.slice(1);
  if (!/^\d{8,15}$/.test(n)) return null;
  return n;
}

/** Click-to-Chat-Link. Text wird vorausgefüllt, aber erst nach Klick in WhatsApp übertragen. */
export function waLink(number: string, text?: string): string {
  const base = `https://wa.me/${number}`;
  return text ? `${base}?text=${encodeURIComponent(text)}` : base;
}
