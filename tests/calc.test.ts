import { describe, expect, it } from "vitest";
import {
  balanceAfterYears,
  closingCostPct,
  closingCosts,
  monthsToTarget,
  priceCoveredByEquity,
  projectSavings,
} from "@/lib/calc";
import { defaultClosingCostConfig, financeAssumptions } from "@/config/finance";

describe("Sparrechner", () => {
  it("rechnet ohne Zins linear", () => {
    expect(balanceAfterYears({ startCapital: 5000, monthlyRate: 300, interestPct: 0 }, 5)).toBe(23000);
    expect(balanceAfterYears({ startCapital: 0, monthlyRate: 100, interestPct: 0 }, 10)).toBe(12000);
  });

  it("liefert einen Punkt pro Monat plus Startwert", () => {
    expect(projectSavings({ startCapital: 0, monthlyRate: 1, years: 3, interestPct: 0 })).toHaveLength(37);
  });

  it("verzinst monatlich (Modellannahme)", () => {
    // 1.000 € Start, 0 Sparrate, 12 % p. a. → 1 % pro Monat → 1.000 × 1,01^12
    const v = balanceAfterYears({ startCapital: 1000, monthlyRate: 0, interestPct: 12 }, 1);
    expect(v).toBeCloseTo(1000 * 1.01 ** 12, 6);
  });

  it("begrenzt unsinnige Eingaben", () => {
    const pts = projectSavings({ startCapital: -500, monthlyRate: Number.NaN, years: 2, interestPct: -3 });
    expect(pts.at(-1)!.balance).toBe(0);
  });

  it("berechnet Monate bis zum Ziel", () => {
    expect(monthsToTarget(0, 500, 6000)).toBe(12);
    expect(monthsToTarget(10000, 0, 5000)).toBe(0);
    expect(monthsToTarget(0, 0, 1000)).toBeNull();
  });
});

describe("Kaufnebenkosten Hessen", () => {
  it("nutzt 6 % Grunderwerbsteuer", () => {
    expect(financeAssumptions.closingCosts.landTransferTaxPct).toBe(6);
  });

  it("rechnet das Ratgeber-Beispiel (300.000 €) korrekt", () => {
    const r = closingCosts(300000, defaultClosingCostConfig);
    expect(r.landTransferTax).toBe(18000);
    expect(r.notary).toBe(4500);
    expect(r.landRegistry).toBe(1500);
    expect(r.broker).toBeCloseTo(8925, 6);
    expect(r.total).toBeCloseTo(32925, 6);
  });

  it("lässt den Makler weg, wenn abgewählt", () => {
    const r = closingCosts(300000, { ...defaultClosingCostConfig, includeBroker: false });
    expect(r.broker).toBe(0);
    expect(r.total).toBe(24000);
    expect(r.totalPct).toBeCloseTo(8, 6);
  });

  it("berechnet den durch Eigenkapital gedeckten Kaufpreis", () => {
    const pct = closingCostPct(defaultClosingCostConfig);
    expect(priceCoveredByEquity(32925, defaultClosingCostConfig)).toBeCloseTo(32925 / (pct / 100), 6);
    expect(priceCoveredByEquity(0, defaultClosingCostConfig)).toBe(0);
  });
});
