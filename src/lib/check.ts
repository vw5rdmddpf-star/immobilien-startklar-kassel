import { z } from "zod";
import { defaultClosingCostConfig, financeAssumptions } from "@/config/finance";
import {
  balanceAfterYears,
  closingCosts,
  formatEUR,
  formatPct,
  priceCoveredByEquity,
} from "@/lib/calc";

/* ------------------------------------------------------------------ */
/* Fragen / Antwortoptionen                                            */
/* ------------------------------------------------------------------ */

export const ageGroups = [
  { value: "u25", label: "unter 25" },
  { value: "25-29", label: "25 – 29" },
  { value: "30-35", label: "30 – 35" },
  { value: "36+", label: "36 oder älter" },
] as const;

export const employmentOptions = [
  { value: "unbefristet", label: "Angestellt, unbefristet (nach Probezeit)" },
  { value: "probezeit", label: "Angestellt, noch in der Probezeit" },
  { value: "befristet", label: "Angestellt, befristet" },
  { value: "beamtet", label: "Verbeamtet" },
  { value: "selbststaendig", label: "Selbstständig / freiberuflich" },
  { value: "ausbildung", label: "Ausbildung / Studium" },
  { value: "sonstiges", label: "Sonstiges" },
] as const;

export const timeframeOptions = [
  { value: "0-1", label: "In den nächsten 12 Monaten" },
  { value: "1-3", label: "In 1 – 3 Jahren" },
  { value: "3-5", label: "In 3 – 5 Jahren" },
  { value: "5+", label: "In mehr als 5 Jahren" },
  { value: "offen", label: "Noch offen" },
] as const;

export const buyerOptions = [
  { value: "allein", label: "Alleine" },
  { value: "gemeinsam", label: "Gemeinsam (z. B. mit Partner:in)" },
] as const;

export const propertyOptions = [
  { value: "wohnung", label: "Eigentumswohnung" },
  { value: "haus", label: "Einfamilienhaus" },
  { value: "dhh-rh", label: "Doppelhaushälfte / Reihenhaus" },
  { value: "offen", label: "Noch offen" },
] as const;

export const regionOptions = [
  { value: "kassel", label: "Kassel (Stadt)" },
  { value: "baunatal", label: "Baunatal" },
  { value: "vellmar", label: "Vellmar" },
  { value: "lohfelden", label: "Lohfelden" },
  { value: "fuldatal", label: "Fuldatal" },
  { value: "kaufungen", label: "Kaufungen" },
  { value: "landkreis", label: "Anderer Ort im Landkreis Kassel" },
  { value: "umgebung", label: "Weitere Umgebung von Kassel" },
  { value: "offen", label: "Noch offen" },
] as const;

const values = <T extends readonly { value: string }[]>(o: T) =>
  o.map((x) => x.value) as unknown as [T[number]["value"], ...T[number]["value"][]];

const money = (max: number) => z.coerce.number().min(0).max(max);

export const checkSchema = z.object({
  ageGroup: z.enum(values(ageGroups)),
  netIncome: money(100_000), // monatliches Netto (bei "gemeinsam": Haushaltsnetto)
  employment: z.enum(values(employmentOptions)),
  equity: money(5_000_000),
  savingsRate: money(50_000),
  fixedCosts: money(100_000),
  loanPayments: money(50_000),
  timeframe: z.enum(values(timeframeOptions)),
  buyers: z.enum(values(buyerOptions)),
  propertyType: z.enum(values(propertyOptions)),
  region: z.enum(values(regionOptions)),
});

export type CheckInput = z.infer<typeof checkSchema>;

export const labelOf = (
  opts: readonly { value: string; label: string }[],
  v: string,
): string => opts.find((o) => o.value === v)?.label ?? v;

/* ------------------------------------------------------------------ */
/* Auswertung                                                          */
/* ------------------------------------------------------------------ */

export type Light = "gruen" | "gelb" | "rot" | "neutral";

export type CheckEvaluation = {
  disclaimer: string;
  situation: { label: string; value: string; light: Light; hint: string }[];
  projections: { years: number; amount: number }[];
  projectionsNote: string;
  savingsPotential: { freeAmount: number; text: string };
  coverage: { price: number; text: string };
  openQuestions: string[];
  nextSteps: string[];
  closingCostInfo: string[];
  generalInfo: string[];
  summaryForAdvisor: string;
};

export function evaluateCheck(input: CheckInput): CheckEvaluation {
  const cfg = defaultClosingCostConfig;
  const {
    netIncome,
    equity,
    savingsRate,
    fixedCosts,
    loanPayments,
    employment,
    timeframe,
    buyers,
  } = input;

  const free = netIncome - fixedCosts - loanPayments - savingsRate;
  const savingsQuota = netIncome > 0 ? (savingsRate / netIncome) * 100 : 0;
  const debtQuota = netIncome > 0 ? (loanPayments / netIncome) * 100 : 0;
  const projections = [3, 5, 10].map((y) => ({
    years: y,
    amount: balanceAfterYears({ startCapital: equity, monthlyRate: savingsRate, interestPct: 0 }, y),
  }));
  const covered = priceCoveredByEquity(equity, cfg);
  const ccPct = cfg.landTransferTaxPct + cfg.notaryPct + cfg.landRegistryPct + cfg.brokerPct;

  const situation: CheckEvaluation["situation"] = [];

  situation.push({
    label: "Monatlicher Überschuss nach Fixkosten, Krediten und Sparrate",
    value: formatEUR(free),
    light: free < 0 ? "rot" : free < 150 ? "gelb" : "gruen",
    hint:
      free < 0
        ? "Deine Angaben ergeben ein monatliches Minus. Prüfe Fixkosten und Sparrate. Ein Haushaltsplan hilft als erster Schritt."
        : free < 150
          ? "Wenig finanzieller Puffer. Für unerwartete Ausgaben ist eine Rücklage sinnvoll."
          : "Es bleibt ein Puffer. Ein Teil davon könnte zusätzlich gespart werden.",
  });

  situation.push({
    label: "Sparquote",
    value: formatPct(savingsQuota),
    light:
      savingsQuota >= financeAssumptions.check.goodSavingsQuotaPct
        ? "gruen"
        : savingsQuota > 0
          ? "gelb"
          : "rot",
    hint:
      savingsQuota >= financeAssumptions.check.goodSavingsQuotaPct
        ? "Du sparst regelmäßig einen spürbaren Anteil deines Einkommens."
        : savingsQuota > 0
          ? `Eine Sparquote von ${financeAssumptions.check.goodSavingsQuotaPct} % oder mehr beschleunigt den Eigenkapitalaufbau deutlich (Orientierungswert, keine Vorgabe).`
          : "Aktuell sparst du nicht regelmäßig. Ein Dauerauftrag direkt nach Gehaltseingang ist ein einfacher Start.",
  });

  situation.push({
    label: "Anteil laufender Kreditraten am Einkommen",
    value: formatPct(debtQuota),
    light:
      loanPayments === 0
        ? "gruen"
        : debtQuota > financeAssumptions.check.highDebtQuotaPct
          ? "rot"
          : "gelb",
    hint:
      loanPayments === 0
        ? "Keine laufenden Kredite angegeben. Das schafft Spielraum."
        : debtQuota > financeAssumptions.check.highDebtQuotaPct
          ? "Laufende Kredite (z. B. Auto, Ratenkauf) belasten den Spielraum spürbar. Ein Abbauplan kann sinnvoll sein."
          : "Bestehende Raten werden bei einer späteren Finanzierung berücksichtigt.",
  });

  situation.push({
    label: "Vorhandenes Eigenkapital",
    value: formatEUR(equity),
    light: equity <= 0 ? "rot" : covered >= 250_000 ? "gruen" : "gelb",
    hint:
      equity <= 0
        ? "Noch kein Eigenkapital vorhanden. Jetzt ist ein guter Zeitpunkt, mit dem Aufbau zu starten."
        : `Rechnerisch deckt dein Eigenkapital die Kaufnebenkosten (ca. ${formatPct(ccPct)}) einer Immobilie bis etwa ${formatEUR(covered)}.`,
  });

  const openQuestions: string[] = [];
  if (employment === "probezeit")
    openQuestions.push(
      "Wann endet deine Probezeit? Viele Banken bewerten ein Arbeitsverhältnis erst danach als gefestigt.",
    );
  if (employment === "befristet")
    openQuestions.push("Ist eine Entfristung oder Verlängerung deines Vertrags absehbar?");
  if (employment === "selbststaendig")
    openQuestions.push(
      "Wie viele Jahresabschlüsse bzw. Steuerbescheide kannst du vorlegen? Bei Selbstständigen schauen Banken meist auf mehrere Jahre.",
    );
  if (employment === "ausbildung")
    openQuestions.push(
      "Wann rechnest du mit deinem ersten regulären Einkommen? Bis dahin steht der Eigenkapitalaufbau im Vordergrund.",
    );
  if (buyers === "gemeinsam")
    openQuestions.push(
      "Habt ihr eure Einkommen, Ausgaben und Sparziele gemeinsam aufgestellt? Wie soll das Eigentum später aufgeteilt werden?",
    );
  if (loanPayments > 0)
    openQuestions.push("Wann laufen deine bestehenden Kredite aus und wie hoch ist die Restschuld?");
  if (input.region === "offen")
    openQuestions.push("In welchem Ort bzw. Stadtteil möchtest du langfristig leben?");
  if (input.propertyType === "offen")
    openQuestions.push("Welche Wohnform passt zu deinen Plänen: Wohnung oder Haus, Neubau oder Bestand?");
  openQuestions.push(
    "Gibt es Rücklagen für Notfälle, die unabhängig vom Eigenkapital für den Kauf bestehen bleiben?",
  );
  openQuestions.push(
    "Welche Förderprogramme könnten in deinem Fall infrage kommen? Das sollte individuell und tagesaktuell geprüft werden.",
  );

  const nextSteps: string[] = [];
  if (free < 0) nextSteps.push("Haushaltsplan erstellen und Fixkosten prüfen (z. B. Abos, Verträge).");
  if (savingsRate === 0) nextSteps.push("Feste monatliche Sparrate per Dauerauftrag einrichten.");
  if (loanPayments > 0) nextSteps.push("Konsumkredite möglichst vor einer Immobilienfinanzierung abbauen.");
  nextSteps.push("Notgroschen (häufig genannt: 3 – 6 Netto-Monatsgehälter) getrennt vom Eigenkapital halten.");
  if (timeframe === "0-1" || timeframe === "1-3")
    nextSteps.push(
      "Unterlagen sammeln: Gehaltsnachweise, Kontoauszüge, Eigenkapitalnachweise, Selbstauskunft.",
    );
  nextSteps.push("Eigenkapitalziel mit dem Rechner festlegen und regelmäßig überprüfen.");
  nextSteps.push(
    "Persönliches Gespräch vereinbaren, um deine Situation individuell und unverbindlich einzuordnen.",
  );

  const example = closingCosts(300_000, cfg);
  const closingCostInfo = [
    `Grunderwerbsteuer in Hessen: ${formatPct(cfg.landTransferTaxPct)} des Kaufpreises.`,
    `Notar und Grundbuch: zusammen grob ${formatPct(cfg.notaryPct + cfg.landRegistryPct)} (Erfahrungswert).`,
    `Makler (falls beauftragt): Käuferanteil im Modell ${formatPct(cfg.brokerPct, 3)}, frei verhandelbar, siehe Exposé.`,
    `Beispiel: Bei 300.000 € Kaufpreis ergeben sich im Modell rund ${formatEUR(example.total)} Nebenkosten.`,
    financeAssumptions.asOfLabel,
  ];

  const generalInfo = [
    "Banken prüfen u. a. Einkommen, Ausgaben, Eigenkapital, Beschäftigung und die Immobilie selbst. Die Kriterien unterscheiden sich je nach Institut.",
    "Mehr Eigenkapital kann die Finanzierung erleichtern. Eine feste Mindestgrenze, die für alle gilt, gibt es aber nicht.",
    "Zinsbindung, Tilgung und Sondertilgungen beeinflussen Monatsrate und Gesamtkosten erheblich.",
    "Dieser Check ersetzt keine Beratung und ist keine Kreditwürdigkeitsprüfung.",
  ];

  const summaryForAdvisor = [
    `Alter: ${labelOf(ageGroups, input.ageGroup)}`,
    `Netto/Monat: ${formatEUR(netIncome)} · Fixkosten: ${formatEUR(fixedCosts)} · Kreditraten: ${formatEUR(loanPayments)}`,
    `Sparrate: ${formatEUR(savingsRate)} · Eigenkapital: ${formatEUR(equity)}`,
    `Beschäftigung: ${labelOf(employmentOptions, employment)}`,
    `Kaufzeitraum: ${labelOf(timeframeOptions, timeframe)} · ${labelOf(buyerOptions, buyers)}`,
    `Objekt: ${labelOf(propertyOptions, input.propertyType)} · Region: ${labelOf(regionOptions, input.region)}`,
  ].join("\n");

  return {
    disclaimer:
      "Unverbindliches Rechenbeispiel auf Basis deiner Angaben. Keine Kreditwürdigkeitsprüfung, keine Finanzierungszusage und keine Anlage-, Rechts- oder Steuerberatung.",
    situation,
    projections,
    projectionsNote:
      "Modellrechnung ohne Zinsen, mit gleichbleibender Sparrate und ohne Entnahmen. Tatsächliche Werte können abweichen.",
    savingsPotential: {
      freeAmount: Math.max(0, free),
      text:
        free > 0
          ? `Rechnerisch bleiben dir monatlich ca. ${formatEUR(free)} nach Fixkosten, Krediten und Sparrate. Würdest du davon z. B. 50 € mehr sparen, wären das in 5 Jahren zusätzlich ${formatEUR(50 * 60)} (ohne Zinsen).`
          : "Nach deinen Angaben besteht derzeit kein zusätzliches Sparpotenzial. Ein genauer Blick auf die Ausgaben lohnt sich.",
    },
    coverage: {
      price: covered,
      text:
        equity > 0
          ? `Faustregel aus der Praxis: Eigenkapital sollte mindestens die Kaufnebenkosten decken. Dein heutiges Eigenkapital entspricht den Nebenkosten (Modell ${formatPct(ccPct)}) eines Kaufpreises von etwa ${formatEUR(covered)}.`
          : "Sobald Eigenkapital vorhanden ist, zeigen wir hier, für welchen Kaufpreis es rechnerisch die Nebenkosten decken würde.",
    },
    openQuestions,
    nextSteps,
    closingCostInfo,
    generalInfo,
    summaryForAdvisor,
  };
}
