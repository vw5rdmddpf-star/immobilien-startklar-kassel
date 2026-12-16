/**
 * Manuell erfasste Leads (z. B. aus WhatsApp, Instagram-/TikTok-Nachrichten oder Telefon).
 * Rechtsgrundlage der Kontaktaufnahme: Die Person hat selbst angefragt (Art. 6 Abs. 1 lit. b DSGVO,
 * vorvertragliche Anfrage). Dokumentiert wird ein fester, versionierter Nachweistext.
 * ⚠️ Formulierung vor Veröffentlichung rechtlich prüfen lassen.
 */
export const manualSources = {
  whatsapp: "WhatsApp",
  instagram: "Instagram (Direktnachricht)",
  tiktok: "TikTok (Direktnachricht)",
  telefon: "Telefon",
  empfehlung: "Empfehlung / persönlich",
  sonstiges: "Sonstiges",
} as const;
export type ManualSource = keyof typeof manualSources;

export const MANUAL_PROOF_VERSION = "manuell-2026-12-16.v1";

export function manualProofText(source: ManualSource, contactDate: string): string {
  return (
    `Die Person hat am ${contactDate} selbst über ${manualSources[source]} Kontakt aufgenommen und um ` +
    "Rückmeldung zu ihrer Anfrage gebeten. Die Daten werden ausschließlich zur Bearbeitung dieser Anfrage " +
    "und zur Vorbereitung eines unverbindlichen Erstgesprächs verwendet. Die Person wurde auf die " +
    "Datenschutzhinweise hingewiesen bzw. erhält sie mit der ersten Antwort."
  );
}
