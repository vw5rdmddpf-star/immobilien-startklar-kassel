import type { Metadata } from "next";
import Link from "next/link";
import { CtaBand } from "@/components/CtaBand";
import { Faq, FaqJsonLd } from "@/components/Faq";
import { Disclaimer, PageHero, Section, SectionHeader } from "@/components/ui";
import { financeAssumptions } from "@/config/finance";

export const metadata: Metadata = {
  title: "Immobilienfinanzierung verstehen – Baufinanzierung Kassel einfach erklärt",
  description:
    "Annuität, Zinsbindung, Tilgung, Eigenkapital, Kaufnebenkosten: Die Grundlagen der Immobilien- und Baufinanzierung verständlich erklärt – für Kassel und Umgebung.",
  alternates: { canonical: "/finanzierungswissen" },
};

const glossary = [
  { t: "Annuitätendarlehen", d: "Gleichbleibende Monatsrate aus Zins und Tilgung. Mit jeder Rate sinkt die Restschuld, der Tilgungsanteil steigt." },
  { t: "Sollzins", d: "Der vereinbarte Zinssatz auf das Darlehen." },
  { t: "Effektiver Jahreszins", d: "Enthält zusätzlich bestimmte Kosten. Besser geeignet, um Angebote zu vergleichen." },
  { t: "Zinsbindung", d: "Zeitraum, in dem der Zinssatz fest ist (z. B. 10 oder 15 Jahre). Danach folgt die Anschlussfinanzierung." },
  { t: "Tilgung", d: "Rückzahlungsanteil der Rate. Höhere Tilgung = höhere Rate, aber schnellere Entschuldung." },
  { t: "Sondertilgung", d: "Zusätzliche Rückzahlung, z. B. aus Bonuszahlungen – nur wenn vertraglich vereinbart." },
  { t: "Restschuld", d: "Offener Betrag am Ende der Zinsbindung, entscheidend für das Zinsänderungsrisiko." },
  { t: "Beleihungswert & -auslauf", d: "Vorsichtiger Wert der Immobilie aus Bankensicht bzw. der finanzierte Anteil davon." },
  { t: "Grundschuld", d: "Sicherheit der Bank, eingetragen im Grundbuch, bestellt beim Notar." },
  { t: "Haushaltsrechnung", d: "Prüfung der Bank, ob die Rate zu Einkommen und Ausgaben passt. Jede Bank hat eigene Kriterien." },
  { t: "Bereitstellungszinsen", d: "Können für noch nicht abgerufene Darlehensbeträge anfallen, etwa beim Neubau." },
  { t: "Eigenkapital", d: "Eigene Mittel, die du in den Kauf einbringst. Faustregel: mindestens die Kaufnebenkosten." },
];

const faq = [
  { q: "Kann ich eine Immobilie ohne Eigenkapital finanzieren?", a: "Einige Banken bieten unter bestimmten Voraussetzungen Finanzierungen mit sehr wenig Eigenkapital an. Das ist meist mit höheren Kosten und Risiken verbunden und hängt stark vom Einzelfall ab. Eine pauschale Aussage ist nicht möglich." },
  { q: "Wie hoch sollte die monatliche Rate maximal sein?", a: "Dafür gibt es keine allgemeingültige Zahl. Entscheidend ist, dass nach Rate, Lebenshaltung und Rücklagen genug Spielraum bleibt – auch bei Veränderungen wie Elternzeit oder Jobwechsel." },
  { q: "Gibt es Förderprogramme?", a: "Es gibt Förderungen von Bund (z. B. KfW), Ländern und Kommunen. Voraussetzungen und Konditionen ändern sich regelmäßig und müssen individuell und tagesaktuell geprüft werden. Wir nennen deshalb bewusst keine Konditionen." },
];

export default function KnowledgePage() {
  const cc = financeAssumptions.closingCosts;
  return (
    <>
      <FaqJsonLd items={faq} />
      <PageHero eyebrow="Immobilienfinanzierung" title="Finanzierungswissen – verständlich erklärt" intro="Die wichtigsten Grundlagen für deine erste Immobilienfinanzierung. Damit du weißt, worüber in Gesprächen mit Banken und Berater:innen gesprochen wird." />

      <Section>
        <SectionHeader eyebrow="Grundlagen" title="So funktioniert eine Immobilienfinanzierung" />
        <div className="grid gap-6 md:grid-cols-3">
          {[
            { n: "1", t: "Gesamtkosten ermitteln", d: "Kaufpreis + Kaufnebenkosten (+ ggf. Renovierung) ergibt den Gesamtbedarf." },
            { n: "2", t: "Eigenkapital einbringen", d: "Eigene Mittel reduzieren den Darlehensbetrag. Idealerweise decken sie mindestens die Nebenkosten." },
            { n: "3", t: "Darlehen strukturieren", d: "Zinsbindung, Tilgung, Sondertilgungen und Laufzeit bestimmen Rate und Gesamtkosten." },
          ].map((s) => (
            <div key={s.n} className="rounded-2xl border border-line p-6">
              <span className="font-display text-3xl font-extrabold text-sky-600">{s.n}</span>
              <h3 className="mt-2 text-lg font-bold">{s.t}</h3>
              <p className="mt-2 text-muted">{s.d}</p>
            </div>
          ))}
        </div>
      </Section>

      <Section tone="mist">
        <SectionHeader eyebrow="Beispiel" title="So setzt sich eine Monatsrate zusammen" />
        <div className="max-w-3xl rounded-2xl bg-white p-6 shadow-card">
          <p>Bei einem Annuitätendarlehen ergibt sich die anfängliche Monatsrate vereinfacht aus:</p>
          <p className="my-4 rounded-xl bg-sky-50 p-4 text-center font-display text-lg font-bold text-navy-900">Rate = Darlehen × (Sollzins + anfängliche Tilgung) ÷ 12</p>
          <p>Beispiel: 200.000 € × (3,5 % + 2 %) ÷ 12 ≈ <strong>917 € pro Monat</strong>.</p>
          <Disclaimer className="mt-4">Der Zinssatz von 3,5 % ist eine frei gewählte Beispielannahme und keine Aussage über aktuelle oder künftige Konditionen.</Disclaimer>
        </div>
      </Section>

      <Section>
        <SectionHeader eyebrow="Kaufnebenkosten" title="Kaufnebenkosten in Hessen" intro={financeAssumptions.asOfLabel} />
        <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {[
            { t: "Grunderwerbsteuer", v: `${cc.landTransferTaxPct.toLocaleString("de-DE")} %`, d: "gesetzlich (Hessen)" },
            { t: "Notar", v: `ca. ${cc.notaryPct.toLocaleString("de-DE")} %`, d: "Erfahrungswert, GNotKG" },
            { t: "Grundbuch", v: `ca. ${cc.landRegistryPct.toLocaleString("de-DE")} %`, d: "Erfahrungswert" },
            { t: "Makler (Käuferanteil)", v: `${cc.brokerPct.toLocaleString("de-DE")} %`, d: "Modellannahme, verhandelbar" },
          ].map((x) => (
            <li key={x.t} className="rounded-2xl border border-line p-5">
              <p className="text-sm text-muted">{x.t}</p>
              <p className="mt-1 font-display text-2xl font-extrabold text-navy-900">{x.v}</p>
              <p className="text-xs text-muted">{x.d}</p>
            </li>
          ))}
        </ul>
        <p className="mt-6"><Link className="font-semibold text-sky-700 underline" href="/eigenkapitalrechner#nebenkosten">Zum Kaufnebenkostenrechner →</Link></p>
      </Section>

      <Section tone="mist" id="glossar">
        <SectionHeader eyebrow="Glossar" title="Die wichtigsten Begriffe" />
        <dl className="grid gap-4 md:grid-cols-2">
          {glossary.map((g) => (
            <div key={g.t} className="rounded-2xl bg-white p-5 shadow-card">
              <dt className="font-display text-lg font-bold text-navy-900">{g.t}</dt>
              <dd className="mt-1 text-muted">{g.d}</dd>
            </div>
          ))}
        </dl>
      </Section>

      <Section>
        <SectionHeader eyebrow="FAQ" title="Häufige Fragen zur Finanzierung" />
        <div className="max-w-3xl"><Faq items={faq} /></div>
      </Section>
      <CtaBand variant="termin" />
    </>
  );
}
