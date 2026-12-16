import type { Metadata } from "next";
import Link from "next/link";
import { articles } from "@/content/articles";
import { PageHero, Section } from "@/components/ui";
import { CtaBand } from "@/components/CtaBand";

export const metadata: Metadata = {
  title: "Ratgeber: Erste Immobilie, Eigenkapital & Baufinanzierung",
  description: "Ratgeber für die erste eigene Immobilie in Kassel: Eigenkapital aufbauen, Kaufnebenkosten in Hessen, Mieten oder Kaufen, häufige Finanzierungsfehler.",
  alternates: { canonical: "/ratgeber" },
};

export default function BlogIndex() {
  return (
    <>
      <PageHero eyebrow="Ratgeber & Blog" title="Wissen für deinen Weg ins Eigentum" intro="Verständliche Artikel rund um Eigenkapital, Finanzierung und den ersten Immobilienkauf in Kassel und Umgebung." />
      <Section>
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {articles.map((a) => (
            <article key={a.slug} className="group flex flex-col rounded-2xl border border-line bg-white p-6 shadow-card transition hover:-translate-y-0.5 hover:shadow-lift">
              <p className="text-xs font-semibold uppercase tracking-wide text-sky-700">{a.theme}</p>
              <h2 className="mt-2 text-xl font-bold group-hover:text-sky-700">
                <Link href={`/ratgeber/${a.slug}`} className="after:absolute after:inset-0 relative">{a.title}</Link>
              </h2>
              <p className="mt-2 flex-1 text-sm text-muted">{a.description}</p>
              <p className="mt-4 text-xs text-muted">{a.readingMinutes} Min. Lesezeit</p>
            </article>
          ))}
        </div>
      </Section>
      <CtaBand />
    </>
  );
}
