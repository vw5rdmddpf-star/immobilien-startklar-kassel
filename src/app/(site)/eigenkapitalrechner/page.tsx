import type { Metadata } from "next";
import { SavingsCalculator } from "@/components/calculators/SavingsCalculator";
import { ClosingCostCalculator } from "@/components/calculators/ClosingCostCalculator";
import { CtaBand } from "@/components/CtaBand";
import { PageHero, Section, SectionHeader } from "@/components/ui";

export const metadata: Metadata = {
  title: "Eigenkapitalrechner & Kaufnebenkostenrechner Hessen",
  description:
    "Berechne, wie sich dein Eigenkapital in 3, 5 und 10 Jahren entwickeln kann, vergleiche Sparraten und rechne die Kaufnebenkosten in Hessen (6 % Grunderwerbsteuer) aus.",
  alternates: { canonical: "/eigenkapitalrechner" },
};

export default function CalculatorPage() {
  return (
    <>
      <PageHero eyebrow="Rechner" title="Eigenkapital & Kaufnebenkosten berechnen" intro="Zwei Rechner, ein Ziel: herausfinden, wann du startklar bist. Alle Ergebnisse sind unverbindliche Beispiele." />
      <Section id="sparrechner">
        <SectionHeader eyebrow="Eigenkapital- und Sparrechner" title="Wie entwickelt sich dein Eigenkapital?" intro="Mit Diagramm und Vergleich unterschiedlicher Sparraten. Ein Zins kann optional als Modellannahme berücksichtigt werden." />
        <div className="rounded-3xl border border-line bg-white p-5 shadow-card sm:p-8">
          <SavingsCalculator />
        </div>
      </Section>
      <Section tone="mist" id="nebenkosten">
        <SectionHeader eyebrow="Kaufnebenkostenrechner Hessen" title="Was kostet der Kauf zusätzlich zum Kaufpreis?" intro="Grunderwerbsteuer, Notar, Grundbuch und Makler. Alle Annahmen sind anpassbar und mit Standdatum versehen." />
        <div className="rounded-3xl border border-line bg-white p-5 shadow-card sm:p-8">
          <ClosingCostCalculator />
        </div>
      </Section>
      <CtaBand />
    </>
  );
}
