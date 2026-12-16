/**
 * Konfigurierbare Annahmen für Rechner und Check.
 *
 * Alle Werte sind Modellannahmen mit Standdatum. Vor Veröffentlichung und danach
 * regelmäßig prüfen! Gesetzliche Werte (Grunderwerbsteuer) ändern sich per Landesgesetz,
 * Maklerprovisionen sind frei verhandelbar, Notar-/Grundbuchkosten richten sich nach GNotKG
 * und dem konkreten Vorgang.
 */
export const financeAssumptions = {
  asOf: "2026-12-16",
  asOfLabel: "Stand: 16.12.2026 – vor Veröffentlichung prüfen",
  state: "Hessen",

  closingCosts: {
    /** Grunderwerbsteuer Hessen (seit 01.08.2014: 6,0 %). Quelle: Hessisches Grunderwerbsteuergesetz. */
    landTransferTaxPct: 6.0,
    /** Notarkosten – grober Erfahrungswert, tatsächlich nach GNotKG. */
    notaryPct: 1.5,
    /** Grundbuchkosten (Eigentumsumschreibung, Grundschuldeintragung) – grober Erfahrungswert. */
    landRegistryPct: 0.5,
    /**
     * Maklerprovision Käuferanteil inkl. USt. – Modellannahme.
     * Seit 23.12.2020 gilt bei Wohnungen/Einfamilienhäusern für Verbraucher die
     * Teilung nach §§ 656a ff. BGB. Häufig genannter Gesamtwert in Hessen 5,95 % → Käuferanteil 2,975 %.
     * Frei verhandelbar – immer konkretes Exposé prüfen.
     */
    brokerPct: 2.975,
  },

  savings: {
    /** Standard-Zins für das Modell: 0 % (konservativ). Nutzer:innen können einen Wert eingeben. */
    defaultInterestPct: 0,
    maxInterestPct: 6,
    maxYears: 15,
  },

  check: {
    /** Orientierungswerte für die Ampel-Einschätzung – keine Bankkriterien! */
    goodSavingsQuotaPct: 10,
    highDebtQuotaPct: 15,
    /** Häufig genannte Faustregel: Eigenkapital mindestens in Höhe der Kaufnebenkosten. */
    examplePurchasePrices: [200_000, 300_000, 400_000],
  },
} as const;

export type ClosingCostConfig = {
  landTransferTaxPct: number;
  notaryPct: number;
  landRegistryPct: number;
  brokerPct: number;
  includeBroker: boolean;
};

export const defaultClosingCostConfig: ClosingCostConfig = {
  ...financeAssumptions.closingCosts,
  includeBroker: true,
};
