export const leadStatusLabel: Record<string, string> = {
  NEU: "Neuer Lead",
  CHECK_ABGESCHLOSSEN: "Check abgeschlossen",
  TERMIN_ANGEFRAGT: "Termin angefragt",
  TERMIN_BESTAETIGT: "Termin bestätigt",
  ERSTGESPRAECH_GEFUEHRT: "Erstgespräch geführt",
  NACHBEARBEITUNG: "Nachbearbeitung",
  ABGESCHLOSSEN: "Abgeschlossen",
};
export const leadStatuses = Object.keys(leadStatusLabel);

export const apptStatusLabel: Record<string, string> = {
  ANGEFRAGT: "Angefragt",
  GEBUCHT: "Gebucht/bestätigt",
  UMGEBUCHT: "Umgebucht",
  STORNIERT: "Storniert",
  ABGESCHLOSSEN: "Abgeschlossen",
};
export const apptTypeLabel: Record<string, string> = { VIDEO: "Video", TELEFON: "Telefon", PERSOENLICH: "Persönlich" };
export const channelLabel: Record<string, string> = { EMAIL: "E-Mail", TELEFON: "Telefon", VIDEO: "Video", WHATSAPP: "WhatsApp" };
export const consentPurposeLabel: Record<string, string> = {
  KONTAKTAUFNAHME: "Kontaktaufnahme (erforderlich)",
  CHECK_DATEN: "Nutzung Check-Angaben",
  NEWSLETTER: "E-Mail-Informationen",
};
export const consentStateLabel: Record<string, string> = { ERTEILT: "erteilt", AUSSTEHEND_DOI: "DOI ausstehend", WIDERRUFEN: "widerrufen" };

export const fmtDateTime = (d: Date | null | undefined) =>
  d ? d.toLocaleString("de-DE", { timeZone: "Europe/Berlin", dateStyle: "short", timeStyle: "short" }) : "–";
