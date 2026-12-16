/**
 * Zentrale Marken- und Betreiberkonfiguration.
 *
 * ⚠️ Alle mit [PLATZHALTER] markierten Angaben MÜSSEN vor Veröffentlichung durch den
 * Betreiber ersetzt und rechtlich geprüft werden (siehe docs/COMPLIANCE-CHECKLISTE.md).
 * Es werden bewusst keine Angaben erfunden.
 */
export const site = {
  name: "Immobilien-Startklar Kassel",
  shortName: "Immobilien-Startklar",
  claim: "Dein Weg zur ersten eigenen Immobilie beginnt mit einem guten Plan.",
  description:
    "Kostenloser Immobilien-Startklar-Check, Eigenkapitalrechner und verständliches Finanzierungswissen für junge Menschen in Kassel und Umgebung, mit persönlicher Beratung auf Wunsch.",
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000",
  locale: "de_DE",
  regions: [
    "Kassel",
    "Landkreis Kassel",
    "Baunatal",
    "Vellmar",
    "Lohfelden",
    "Fuldatal",
    "Kaufungen",
  ],
} as const;

export const PLACEHOLDER = "[PLATZHALTER]";

/** Betreiberangaben für Impressum, Datenschutz und Erstinformation (Stand: Angaben des Betreibers, 16.12.2026). */
export const operator = {
  name: "Malik Said",
  businessDescription: "Gebundener Vermittler",
  street: "Karl-Marx-Str. 36",
  zipCity: "34233 Fuldatal",
  email: "maliksaid410@gmail.com",
  phone: "0176 72461837",
  phoneHref: "+4917672461837",
  /** Keine USt-IdNr. vorhanden → Abschnitt wird im Impressum nicht angezeigt. */
  vatId: null as string | null,
  /** Tätigkeiten laut Eintrag im Vermittlerregister – nur tatsächlich eingetragene angeben! */
  permits: [
    {
      label: "Gebundener Versicherungsvermittler nach § 34d Abs. 7 GewO [PLATZHALTER: Bezeichnung exakt wie im Vermittlerregister]",
      registerNo: "[PLATZHALTER: Registrierungsnummer D-XXXX-XXXXX-XX]",
    },
  ],
  /** Registrierungsstelle (gebundene Vermittler benötigen keine eigene Erlaubnis, werden aber über die IHK registriert). */
  registrationAuthority: "IHK Kassel-Marburg, Kurfürstenstraße 9, 34117 Kassel",
  register:
    "Vermittlerregister des Deutschen Industrie- und Handelskammertages (DIHK), www.vermittlerregister.info",
  /**
   * Angabe des Unternehmens, für das als gebundener Vermittler gehandelt wird bzw. das die Haftung
   * übernimmt. Auf Wunsch des Betreibers wird tecis in Werbung und Texten nicht genannt. Ob diese
   * Pflichtangabe im Impressum/in der Erstinformation entfallen darf, MUSS mit tecis-Compliance bzw.
   * Rechtsberatung geklärt werden – siehe docs/COMPLIANCE-CHECKLISTE.md.
   */
  liabilityNotice:
    "[PLATZHALTER: Pflichtangabe zum Unternehmen, für das die Vermittlung erfolgt bzw. das die Haftung übernimmt – Formulierung mit tecis-Compliance klären]",
  responsibleForContent: "Malik Said, Karl-Marx-Str. 36, 34233 Fuldatal",
} as const;

export const nav = [
  { href: "/immobilien-check", label: "Startklar-Check" },
  { href: "/eigenkapitalrechner", label: "Rechner" },
  { href: "/finanzierungswissen", label: "Finanzierungswissen" },
  { href: "/ratgeber", label: "Ratgeber" },
  { href: "/ueber-das-projekt", label: "Über das Projekt" },
] as const;

export const footerNav = [
  { href: "/termin", label: "Termin buchen" },
  { href: "/kontakt", label: "Kontakt" },
  { href: "/impressum", label: "Impressum" },
  { href: "/datenschutz", label: "Datenschutz" },
  { href: "/widerruf", label: "Einwilligung widerrufen / Daten löschen" },
] as const;
