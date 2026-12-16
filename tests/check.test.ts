import { describe, expect, it } from "vitest";
import { checkSchema, evaluateCheck, type CheckInput } from "@/lib/check";

const base: CheckInput = {
  ageGroup: "25-29",
  netIncome: 2800,
  employment: "unbefristet",
  equity: 10000,
  savingsRate: 400,
  fixedCosts: 1300,
  loanPayments: 0,
  timeframe: "1-3",
  buyers: "allein",
  propertyType: "wohnung",
  region: "kassel",
};

describe("Immobiliencheck – Validierung", () => {
  it("akzeptiert gültige Angaben", () => {
    expect(checkSchema.safeParse(base).success).toBe(true);
  });
  it("lehnt negative Beträge und unbekannte Optionen ab", () => {
    expect(checkSchema.safeParse({ ...base, equity: -1 }).success).toBe(false);
    expect(checkSchema.safeParse({ ...base, region: "berlin" }).success).toBe(false);
  });
});

describe("Immobiliencheck – Auswertung", () => {
  it("liefert Prognosen für 3, 5 und 10 Jahre ohne Zins", () => {
    const e = evaluateCheck(base);
    expect(e.projections).toEqual([
      { years: 3, amount: 10000 + 400 * 36 },
      { years: 5, amount: 10000 + 400 * 60 },
      { years: 10, amount: 10000 + 400 * 120 },
    ]);
  });

  it("kennzeichnet sich als unverbindlich und ohne Finanzierungszusage", () => {
    const e = evaluateCheck(base);
    expect(e.disclaimer).toMatch(/Unverbindlich/);
    expect(e.disclaimer).toMatch(/keine Finanzierungszusage/);
  });

  it("erkennt ein monatliches Minus als Handlungsbedarf", () => {
    const e = evaluateCheck({ ...base, fixedCosts: 2600, savingsRate: 400 });
    expect(e.situation[0].light).toBe("rot");
    expect(e.nextSteps.join(" ")).toMatch(/Haushaltsplan/);
  });

  it("stellt situationsabhängige offene Fragen", () => {
    const e = evaluateCheck({ ...base, employment: "probezeit", buyers: "gemeinsam", loanPayments: 200 });
    const q = e.openQuestions.join(" ");
    expect(q).toMatch(/Probezeit/);
    expect(q).toMatch(/gemeinsam/);
    expect(q).toMatch(/Kredite/);
  });

  it("nennt keine konkreten Förderprogramme mit Konditionen", () => {
    const text = JSON.stringify(evaluateCheck(base));
    expect(text).not.toMatch(/\d+(,\d+)? ?% Zins/);
    expect(text).toMatch(/individuell und tagesaktuell/);
  });
});
