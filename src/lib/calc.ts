import type { ClosingCostConfig } from "@/config/finance";

/**
 * Reine Rechenfunktionen (ohne Seiteneffekte) – unit-getestet in tests/calc.test.ts.
 * Alle Ergebnisse sind unverbindliche Modellrechnungen.
 */

export type SavingsInput = {
  startCapital: number;
  monthlyRate: number;
  years: number;
  /** Modellannahme in % p. a., monatliche Verzinsung, Zinsen verbleiben im Guthaben. 0 = ohne Zins. */
  interestPct: number;
};

export type SavingsPoint = { month: number; balance: number; deposits: number };

const clampNum = (v: number, min: number, max: number) =>
  Number.isFinite(v) ? Math.min(Math.max(v, min), max) : min;

export function projectSavings(input: SavingsInput): SavingsPoint[] {
  const start = clampNum(input.startCapital, 0, 10_000_000);
  const rate = clampNum(input.monthlyRate, 0, 100_000);
  const years = Math.round(clampNum(input.years, 0, 40));
  const r = clampNum(input.interestPct, 0, 20) / 100 / 12;

  const points: SavingsPoint[] = [{ month: 0, balance: start, deposits: start }];
  let balance = start;
  let deposits = start;
  for (let m = 1; m <= years * 12; m++) {
    balance = balance * (1 + r) + rate; // Einzahlung am Monatsende
    deposits += rate;
    points.push({ month: m, balance, deposits });
  }
  return points;
}

/** Kapital nach n Jahren (geschlossene Form, identisch zur Simulation). */
export function balanceAfterYears(input: Omit<SavingsInput, "years">, years: number): number {
  const pts = projectSavings({ ...input, years });
  return pts[pts.length - 1].balance;
}

export type ClosingCostBreakdown = {
  price: number;
  landTransferTax: number;
  notary: number;
  landRegistry: number;
  broker: number;
  total: number;
  totalPct: number;
};

export function closingCosts(price: number, cfg: ClosingCostConfig): ClosingCostBreakdown {
  const p = clampNum(price, 0, 50_000_000);
  const landTransferTax = (p * cfg.landTransferTaxPct) / 100;
  const notary = (p * cfg.notaryPct) / 100;
  const landRegistry = (p * cfg.landRegistryPct) / 100;
  const broker = cfg.includeBroker ? (p * cfg.brokerPct) / 100 : 0;
  const total = landTransferTax + notary + landRegistry + broker;
  return {
    price: p,
    landTransferTax,
    notary,
    landRegistry,
    broker,
    total,
    totalPct: p > 0 ? (total / p) * 100 : 0,
  };
}

export function closingCostPct(cfg: ClosingCostConfig): number {
  return (
    cfg.landTransferTaxPct +
    cfg.notaryPct +
    cfg.landRegistryPct +
    (cfg.includeBroker ? cfg.brokerPct : 0)
  );
}

/**
 * Bis zu welchem Kaufpreis würde ein Eigenkapital rechnerisch die Kaufnebenkosten decken?
 * (Häufig genannte Faustregel: mind. Nebenkosten aus Eigenkapital – keine Bankregel!)
 */
export function priceCoveredByEquity(equity: number, cfg: ClosingCostConfig): number {
  const pct = closingCostPct(cfg);
  if (pct <= 0 || equity <= 0) return 0;
  return equity / (pct / 100);
}

/** Monate bis ein Zielbetrag erreicht ist (null, wenn innerhalb von 40 Jahren nicht erreichbar). */
export function monthsToTarget(
  start: number,
  monthlyRate: number,
  target: number,
  interestPct = 0,
): number | null {
  if (start >= target) return 0;
  const r = clampNum(interestPct, 0, 20) / 100 / 12;
  let b = Math.max(0, start);
  for (let m = 1; m <= 480; m++) {
    b = b * (1 + r) + Math.max(0, monthlyRate);
    if (b >= target) return m;
  }
  return null;
}

const eur = new Intl.NumberFormat("de-DE", {
  style: "currency",
  currency: "EUR",
  maximumFractionDigits: 0,
});
export const formatEUR = (v: number) => eur.format(Math.round(v));
export const formatPct = (v: number, digits = 1) =>
  `${v.toLocaleString("de-DE", { minimumFractionDigits: digits, maximumFractionDigits: digits })} %`;
