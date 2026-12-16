import type { Metadata } from "next";
import { LeadForm } from "@/components/LeadForm";
import { Container, PageHero } from "@/components/ui";
import { operator } from "@/config/site";
import { WhatsAppContact } from "@/components/WhatsAppContact";

export const metadata: Metadata = {
  title: "Kontakt",
  description: "Kontakt zu Immobilien-Startklar Kassel – Fragen zur ersten Immobilie, Eigenkapital und Finanzierung.",
  alternates: { canonical: "/kontakt" },
};

export default function ContactPage() {
  return (
    <>
      <PageHero eyebrow="Kontakt" title="Schreib uns" intro="Du hast eine Frage oder möchtest ein Gespräch vereinbaren? Wir melden uns über deinen Wunschkanal." />
      <div className="bg-mist py-12 sm:py-16">
        <Container className="grid max-w-5xl gap-10 lg:grid-cols-[1.6fr_1fr]">
          <div className="rounded-3xl bg-white p-6 shadow-card sm:p-8">
            <LeadForm source="kontakt" showMessage submitLabel="Nachricht senden" />
          </div>
          <aside className="space-y-4 text-sm">
            <div className="rounded-2xl bg-white p-6 shadow-card">
              <h2 className="text-lg font-bold">Direkter Kontakt</h2>
              <p className="mt-2 text-muted">{operator.name}<br />{operator.street}<br />{operator.zipCity}</p>
              <p className="mt-2 text-muted">E-Mail: {operator.email}<br />Telefon: {operator.phone}</p>
            </div>
            <WhatsAppContact />
            <div className="rounded-2xl bg-white p-6 shadow-card">
              <h2 className="text-lg font-bold">Lieber direkt einen Termin?</h2>
              <a href="/termin" className="mt-2 inline-block font-semibold text-sky-700 underline">Zur Terminbuchung →</a>
            </div>
          </aside>
        </Container>
      </div>
    </>
  );
}
