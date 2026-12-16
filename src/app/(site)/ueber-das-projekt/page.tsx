import type { Metadata } from "next";
import { CtaBand } from "@/components/CtaBand";
import { PageHero, Section, SectionHeader } from "@/components/ui";
import { operator } from "@/config/site";

export const metadata: Metadata = {
  title: "Über das Projekt",
  description: "Immobilien-Startklar Kassel: Warum es das Projekt gibt, wofür es steht und wer dahintersteht.",
  alternates: { canonical: "/ueber-das-projekt" },
};

const values = [
  { t: "Ehrlich", d: "Keine Finanzierungsversprechen, keine Lockangebote, keine erfundenen Zahlen. Wir zeigen Beispielrechnungen mit transparenten Annahmen." },
  { t: "Verständlich", d: "Finanzthemen ohne Fachchinesisch – damit du gute Entscheidungen treffen kannst." },
  { t: "Datensparsam", d: "Der Check rechnet in deinem Browser. Gespeichert wird nur, was du freiwillig sendest. Löschen geht jederzeit." },
  { t: "Regional", d: "Für junge Menschen aus Kassel, Baunatal, Vellmar, Lohfelden, Fuldatal, Kaufungen und Umgebung." },
];

export default function AboutPage() {
  return (
    <>
      <PageHero eyebrow="Über das Projekt" title="Damit der Traum vom Eigentum mit einem Plan beginnt" intro="Immobilien-Startklar Kassel ist eine regionale Informationsplattform für junge Menschen, die ihre erste eigene Immobilie planen." />
      <Section>
        <div className="grid gap-12 lg:grid-cols-2">
          <div className="prose-isk">
            <h2>Warum es Immobilien-Startklar gibt</h2>
            <p>Viele junge Menschen wünschen sich eine eigene Wohnung oder ein eigenes Haus, wissen aber nicht, wo sie anfangen sollen. Wie viel Eigenkapital ist nötig? Was kostet der Kauf wirklich? Und wann ist der richtige Zeitpunkt?</p>
            <p>Immobilien-Startklar Kassel gibt darauf verständliche Antworten: mit einem kostenlosen Check, Rechnern, Ratgeberartikeln und, wenn du möchtest, einem persönlichen Gespräch.</p>
            <h2>Wer dahintersteht</h2>
            <p>Das Projekt wird von einem selbstständigen Finanzberater und Versicherungsmakler aus der Region betrieben. Immobilien-Startklar Kassel ist eine eigenständige Themenmarke. Alle Pflichtangaben zu Person, Erlaubnissen und Registrierung findest du im <a href="/impressum">Impressum</a>.</p>
            <p className="placeholder-mark">{operator.affiliationNotice}</p>
          </div>
          <ul className="grid gap-4 sm:grid-cols-2">
            {values.map((v) => (
              <li key={v.t} className="rounded-2xl border border-line bg-white p-5 shadow-card">
                <h3 className="text-lg font-bold">{v.t}</h3>
                <p className="mt-1 text-sm text-muted">{v.d}</p>
              </li>
            ))}
          </ul>
        </div>
      </Section>
      <Section tone="mist">
        <SectionHeader title="Was wir nicht tun" />
        <ul className="grid gap-3 md:grid-cols-2">
          {[
            "Keine Kreditentscheidungen oder Finanzierungszusagen über die Website",
            "Keine erfundenen Bewertungen, Referenzen oder Personen",
            "Keine Weitergabe deiner Daten zu Werbezwecken",
            "Keine Kontaktaufnahme ohne deine Anfrage bzw. Einwilligung",
          ].map((t) => (
            <li key={t} className="flex gap-3 rounded-xl bg-white p-4"><span aria-hidden className="text-danger-600">✕</span>{t}</li>
          ))}
        </ul>
      </Section>
      <CtaBand />
    </>
  );
}
