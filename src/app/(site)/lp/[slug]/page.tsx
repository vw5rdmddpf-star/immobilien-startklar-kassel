import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getLanding, landingVariants } from "@/content/campaigns";
import { CheckWizard } from "@/components/check/CheckWizard";
import { ClosingCostCalculator } from "@/components/calculators/ClosingCostCalculator";
import { SavingsCalculator } from "@/components/calculators/SavingsCalculator";
import { Faq } from "@/components/Faq";
import { Container, Section } from "@/components/ui";

export function generateStaticParams() {
  return landingVariants.map((l) => ({ slug: l.slug }));
}

export async function generateMetadata({ params }: PageProps<"/lp/[slug]">): Promise<Metadata> {
  const l = getLanding((await params).slug);
  if (!l) return {};
  // Kampagnen-Landingpages: nicht indexieren (Duplicate Content vermeiden)
  return { title: l.title, description: l.metaDescription, robots: { index: false, follow: true } };
}

export default async function LandingPage({ params }: PageProps<"/lp/[slug]">) {
  const l = getLanding((await params).slug);
  if (!l) notFound();
  const tool = l.slug === "eigenkapital" ? "savings" : l.slug === "kaufnebenkosten-hessen" ? "closing" : "check";
  return (
    <>
      <section className="bg-navy-900 text-white">
        <Container className="py-14 sm:py-20">
          <h1 className="max-w-3xl text-4xl font-extrabold text-white sm:text-5xl">{l.headline}</h1>
          <p className="mt-5 max-w-2xl text-lg text-sky-100">{l.subline}</p>
          <ul className="mt-6 grid gap-2 sm:grid-cols-3">
            {l.bullets.map((b) => (
              <li key={b} className="flex items-start gap-2 text-sky-100"><span aria-hidden className="text-success-600">✓</span>{b}</li>
            ))}
          </ul>
          <a href="#tool" className="mt-8 inline-flex rounded-full bg-sky-600 px-7 py-3.5 font-semibold text-white hover:bg-sky-700">{l.ctaLabel}</a>
        </Container>
      </section>
      <Section tone="mist" id="tool">
        {tool === "check" ? (
          <div className="mx-auto max-w-4xl"><CheckWizard source={`lp:${l.slug}`} /></div>
        ) : (
          <div className="rounded-3xl bg-white p-5 shadow-card sm:p-8">{tool === "savings" ? <SavingsCalculator /> : <ClosingCostCalculator />}</div>
        )}
        {tool !== "check" ? (
          <div className="mx-auto mt-10 max-w-4xl">
            <h2 className="mb-4 text-2xl font-bold">Und jetzt: Wie startklar bist du insgesamt?</h2>
            <CheckWizard source={`lp:${l.slug}`} />
          </div>
        ) : null}
      </Section>
      <Section>
        <div className="mx-auto max-w-3xl">
          <h2 className="mb-5 text-2xl font-bold">Häufige Fragen</h2>
          <Faq items={l.faq} />
        </div>
      </Section>
    </>
  );
}
