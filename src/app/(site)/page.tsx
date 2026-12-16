import type { Metadata } from "next";
import Link from "next/link";
import { HeroVisual } from "@/components/HeroVisual";
import { SavingsCalculator } from "@/components/calculators/SavingsCalculator";
import { Faq, FaqJsonLd } from "@/components/Faq";
import { ButtonLink, Container, Section, SectionHeader } from "@/components/ui";
import { CtaBand } from "@/components/CtaBand";
import { faqs } from "@/content/faq";
import { articles } from "@/content/articles";
import { site } from "@/config/site";

export const metadata: Metadata = {
  title: { absolute: "Erste Immobilie Kassel – Eigenkapital & Finanzierung verstehen | Immobilien-Startklar" },
  description:
    "Erste eigene Immobilie in Kassel planen: kostenloser Startklar-Check, Eigenkapitalrechner, Kaufnebenkosten Hessen und Finanzierungswissen – unverbindlich.",
  alternates: { canonical: "/" },
};

const benefits = [
  { t: "In 3 Minuten Klarheit", d: "11 Fragen, sofortige Auswertung: Ausgangslage, Sparpotenzial und Eigenkapital-Prognose für 3, 5 und 10 Jahre." },
  { t: "Nichts wird ungefragt gespeichert", d: "Die Auswertung entsteht in deinem Browser. Gespeichert wird nur, was du freiwillig mit einer Anfrage sendest." },
  { t: "Ehrlich statt Versprechen", d: "Keine Finanzierungszusagen, keine Lockangebote. Nur realistische Beispielrechnungen mit transparenten Annahmen." },
  { t: "Regional für Kassel", d: "Mit Blick auf Hessen (6 % Grunderwerbsteuer) und die Region Kassel, Baunatal, Vellmar, Lohfelden, Fuldatal und Kaufungen." },
];

const steps = [
  { n: "1", t: "Check machen", d: "Beantworte 11 kurze Fragen zu Einkommen, Ausgaben, Eigenkapital und Plänen." },
  { n: "2", t: "Auswertung erhalten", d: "Sieh sofort, wo du stehst, was offen ist und welche Schritte sinnvoll sind." },
  { n: "3", t: "Plan konkretisieren", d: "Auf Wunsch: unverbindliches Gespräch per Video, Telefon oder persönlich in Kassel." },
];

export default function HomePage() {
  const orgLd = {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: site.name,
    url: site.url,
    description: site.description,
    inLanguage: "de-DE",
  };
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(orgLd).replace(/</g, "\\u003c") }} />
      <FaqJsonLd items={faqs} />

      {/* HERO */}
      <section className="relative overflow-hidden bg-navy-900 text-white">
        <div aria-hidden className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,rgba(42,149,211,0.35),transparent_55%)]" />
        <Container className="relative grid items-center gap-12 py-16 sm:py-24 lg:grid-cols-[1.1fr_1fr]">
          <div className="animate-fade-up">
            <p className="mb-4 inline-flex items-center gap-2 rounded-full bg-white/10 px-3 py-1 text-xs font-semibold text-sky-100">
              <span className="h-1.5 w-1.5 rounded-full bg-success-600" /> Für Kassel &amp; Umgebung
            </p>
            <h1 className="text-4xl font-extrabold leading-[1.08] text-white sm:text-5xl lg:text-[3.4rem]">
              Dein Weg zur ersten eigenen Immobilie beginnt mit einem <span className="text-sky-500">guten Plan.</span>
            </h1>
            <p className="mt-6 max-w-xl text-lg text-sky-100">
              Finde in 3 Minuten heraus, wo du finanziell stehst, wie viel Eigenkapital du aufbauen kannst und welche nächsten Schritte für dich sinnvoll sind. Kostenlos und unverbindlich.
            </p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <ButtonLink href="/immobilien-check" className="text-base">Startklar-Check starten</ButtonLink>
              <ButtonLink href="/termin" variant="light">Gespräch vereinbaren</ButtonLink>
            </div>
            <p className="mt-5 text-xs text-sky-100/70">Unverbindliche Beispielrechnungen · keine Kreditprüfung · keine Finanzierungszusage</p>
          </div>
          <HeroVisual />
        </Container>
      </section>

      {/* SO FUNKTIONIERT'S */}
      <Section>
        <SectionHeader eyebrow="So funktioniert’s" title="In drei Schritten startklar" center />
        <ol className="grid gap-6 md:grid-cols-3">
          {steps.map((s) => (
            <li key={s.n} className="rounded-2xl border border-line bg-white p-6 shadow-card">
              <span className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-sky-600 font-display text-lg font-bold text-white">{s.n}</span>
              <h3 className="mt-4 text-xl font-bold">{s.t}</h3>
              <p className="mt-2 text-muted">{s.d}</p>
            </li>
          ))}
        </ol>
      </Section>

      {/* CHECK-TEASER + VORTEILE */}
      <Section tone="mist" id="check">
        <div className="grid gap-12 lg:grid-cols-2 lg:items-center">
          <div>
            <SectionHeader
              eyebrow="Immobilien-Startklar-Check"
              title="Wie startklar bist du für die erste Immobilie?"
              intro="Der Check ordnet deine Zahlen ein, zeigt Sparpotenzial und offene Fragen und gibt dir konkrete nächste Schritte – inklusive Hinweisen zu Kaufnebenkosten in Hessen."
            />
            <ButtonLink href="/immobilien-check">Jetzt Check starten</ButtonLink>
          </div>
          <ul className="grid gap-4 sm:grid-cols-2">
            {benefits.map((b) => (
              <li key={b.t} className="rounded-2xl bg-white p-5 shadow-card">
                <span aria-hidden className="inline-flex h-8 w-8 items-center justify-center rounded-lg bg-success-100 text-success-700">✓</span>
                <h3 className="mt-3 text-base font-bold">{b.t}</h3>
                <p className="mt-1 text-sm text-muted">{b.d}</p>
              </li>
            ))}
          </ul>
        </div>
      </Section>

      {/* SPARRECHNER */}
      <Section id="sparrechner">
        <SectionHeader eyebrow="Sparrechner" title="Wie viel Eigenkapital hast du in 3, 5 und 10 Jahren?" intro="Verschiebe die Regler und sieh sofort, wie sich deine Ersparnisse entwickeln können." />
        <div className="rounded-3xl border border-line bg-white p-5 shadow-card sm:p-8">
          <SavingsCalculator compact />
        </div>
      </Section>

      <CtaBand />

      {/* FINANZIERUNGSWISSEN */}
      <Section>
        <SectionHeader eyebrow="Immobilienfinanzierung" title="Finanzierung verstehen, bevor du unterschreibst" intro="Zinsbindung, Tilgung, Nebenkosten: Wir erklären die wichtigsten Begriffe verständlich und ohne Fachchinesisch." />
        <div className="grid gap-6 md:grid-cols-3">
          {[
            { t: "Kaufnebenkosten Hessen", d: "6 % Grunderwerbsteuer plus Notar, Grundbuch und ggf. Makler – rechne mit deinem Kaufpreis.", href: "/eigenkapitalrechner#nebenkosten" },
            { t: "Begriffe einfach erklärt", d: "Annuität, Sollzins, Zinsbindung, Tilgung, Grundschuld und mehr.", href: "/finanzierungswissen" },
            { t: "Ratgeber", d: "Fahrplan, Sparstrategien, Mieten oder Kaufen, typische Fehler.", href: "/ratgeber" },
          ].map((c) => (
            <Link key={c.t} href={c.href} className="group rounded-2xl border border-line bg-white p-6 shadow-card transition hover:-translate-y-0.5 hover:shadow-lift">
              <h3 className="text-xl font-bold group-hover:text-sky-700">{c.t}</h3>
              <p className="mt-2 text-muted">{c.d}</p>
              <span className="mt-4 inline-block text-sm font-semibold text-sky-700">Mehr erfahren →</span>
            </Link>
          ))}
        </div>
      </Section>

      {/* REGIONAL */}
      <Section tone="navy">
        <div className="grid gap-10 lg:grid-cols-2 lg:items-center">
          <div>
            <p className="mb-3 text-xs font-bold uppercase tracking-[0.18em] text-sky-100">Regional</p>
            <h2 className="text-3xl font-extrabold text-white sm:text-4xl">Zuhause in Kassel und Umgebung</h2>
            <p className="mt-4 text-lg text-sky-100">
              Ob Kassel, Baunatal, Vellmar, Lohfelden, Fuldatal, Kaufungen oder ein anderer Ort im Landkreis: Wir kennen die Region und unterstützen dich dabei, deine erste Immobilie finanziell gut vorzubereiten. Persönlich vor Ort oder digital.
            </p>
            <p className="mt-4 text-sm text-sky-100/70">Hinweis: Wir nennen bewusst keine Immobilienpreise. Verlässliche Marktinformationen bietet z. B. der Grundstücksmarktbericht des zuständigen Gutachterausschusses.</p>
          </div>
          <ul className="flex flex-wrap gap-2">
            {site.regions.map((r) => (
              <li key={r} className="rounded-full border border-white/20 bg-white/5 px-4 py-2 text-sm font-medium text-white">{r}</li>
            ))}
          </ul>
        </div>
      </Section>

      {/* RATGEBER-TEASER */}
      <Section tone="mist">
        <SectionHeader eyebrow="Ratgeber" title="Wissen für deinen Weg ins Eigentum" />
        <div className="grid gap-6 md:grid-cols-3">
          {articles.slice(0, 3).map((a) => (
            <Link key={a.slug} href={`/ratgeber/${a.slug}`} className="group rounded-2xl bg-white p-6 shadow-card transition hover:shadow-lift">
              <p className="text-xs font-semibold uppercase tracking-wide text-sky-700">{a.theme}</p>
              <h3 className="mt-2 text-lg font-bold group-hover:text-sky-700">{a.title}</h3>
              <p className="mt-2 line-clamp-3 text-sm text-muted">{a.description}</p>
            </Link>
          ))}
        </div>
        <div className="mt-8"><ButtonLink href="/ratgeber" variant="secondary">Alle Artikel</ButtonLink></div>
      </Section>

      {/* FAQ */}
      <Section id="faq">
        <SectionHeader eyebrow="FAQ" title="Häufige Fragen" center />
        <div className="mx-auto max-w-3xl"><Faq items={faqs} /></div>
      </Section>

      <CtaBand variant="termin" />
    </>
  );
}
