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

/** Betreiberangaben für Impressum, Datenschutz und Erstinformation. */
export const operator = {
  name: "[PLATZHALTER: Vor- und Nachname]",
  businessDescription:
    "Selbstständiger Finanzberater und Versicherungsmakler [PLATZHALTER: exakte Bezeichnung lt. Gewerbeerlaubnis prüfen]",
  street: "[PLATZHALTER: Straße und Hausnummer, ladungsfähige Anschrift]",
  zipCity: "[PLATZHALTER: PLZ Ort]",
  email: "[PLATZHALTER: E-Mail-Adresse]",
  phone: "[PLATZHALTER: Telefonnummer]",
  vatId: "[PLATZHALTER: USt-IdNr., falls vorhanden – sonst Zeile entfernen]",
  /** Erlaubnisse nach GewO – nur tatsächlich vorhandene angeben! */
  permits: [
    {
      label: "Versicherungsmakler mit Erlaubnis nach § 34d Abs. 1 GewO",
      registerNo: "[PLATZHALTER: D-XXXX-XXXXX-XX]",
    },
    {
      label:
        "Immobiliardarlehensvermittler mit Erlaubnis nach § 34i Abs. 1 GewO (nur falls erteilt)",
      registerNo: "[PLATZHALTER: D-W-XXX-XXXX-XX]",
    },
    {
      label:
        "Finanzanlagenvermittler mit Erlaubnis nach § 34f Abs. 1 GewO (nur falls erteilt)",
      registerNo: "[PLATZHALTER: D-F-XXX-XXXX-XX]",
    },
  ],
  permitAuthority:
    "[PLATZHALTER: zuständige Erlaubnisbehörde, i. d. R. IHK – Name und Anschrift]",
  register:
    "Vermittlerregister des Deutschen Industrie- und Handelskammertages (DIHK), www.vermittlerregister.info",
  /** Hinweis auf Vertriebszugehörigkeit – Formulierung mit tecis-Compliance abstimmen. */
  affiliationNotice:
    "[PLATZHALTER: Formulierung zur Tätigkeit im Vertrieb der tecis Finanzdienstleistungen AG – nur nach Freigabe durch tecis-Compliance verwenden]",
  responsibleForContent: "[PLATZHALTER: Name, Anschrift (Verantwortlich nach § 18 Abs. 2 MStV)]",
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
