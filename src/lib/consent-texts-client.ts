/**
 * Versionierte Einwilligungs- und Informationstexte.
 * Bei JEDER inhaltlichen Änderung die Version erhöhen – gespeichert wird Version + SHA-256
 * des exakt angezeigten Texts als Nachweis (Art. 7 Abs. 1 DSGVO).
 * ⚠️ Texte vor Veröffentlichung rechtlich prüfen lassen.
 */
export const consentTexts = {
  KONTAKTAUFNAHME: {
    version: "2026-12-16.v1",
    text:
      "Ich bitte um Kontaktaufnahme zu meiner Anfrage über den von mir gewählten Kontaktweg. " +
      "Meine Angaben werden ausschließlich zur Bearbeitung dieser Anfrage und zur Vorbereitung eines " +
      "unverbindlichen Erstgesprächs verwendet. Die Datenschutzhinweise habe ich zur Kenntnis genommen. " +
      "Ich kann meine Anfrage jederzeit zurückziehen und die Löschung meiner Daten verlangen.",
    required: true,
  },
  CHECK_DATEN: {
    version: "2026-12-16.v1",
    text:
      "Optional: Meine Angaben aus dem Immobilien-Startklar-Check dürfen gespeichert und zur Vorbereitung " +
      "des Gesprächs verwendet werden. Ohne dieses Häkchen werden nur meine Kontaktdaten übermittelt. " +
      "Widerruf jederzeit mit Wirkung für die Zukunft möglich.",
    required: false,
  },
  NEWSLETTER: {
    version: "2026-12-16.v1",
    text:
      "Optional: Ich möchte gelegentlich Informationen rund um Eigenkapital, Immobilienkauf und " +
      "Finanzierung per E-Mail erhalten. Ich bestätige dies über einen Link in einer separaten E-Mail " +
      "(Double-Opt-in). Abmeldung jederzeit möglich.",
    required: false,
  },
} as const;

