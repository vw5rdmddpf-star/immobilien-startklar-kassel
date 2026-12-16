import type { Metadata } from "next";
import { CheckWizard } from "@/components/check/CheckWizard";
import { Container, PageHero } from "@/components/ui";

export const metadata: Metadata = {
  title: "Immobilien-Startklar-Check – bist du bereit für die erste Immobilie?",
  description:
    "Kostenloser Online-Check für Kassel und Umgebung: Ausgangslage, Sparpotenzial, Eigenkapital in 3, 5 und 10 Jahren und nächste Schritte – unverbindlich.",
  alternates: { canonical: "/immobilien-check" },
};

export default function CheckPage() {
  return (
    <>
      <PageHero
        eyebrow="Immobilien-Startklar-Check"
        title="Wie startklar bist du für deine erste Immobilie?"
        intro="11 Fragen, rund 3 Minuten, sofortige Auswertung. Deine Angaben bleiben in deinem Browser, bis du dich freiwillig für eine Anfrage entscheidest."
      />
      <div className="bg-mist py-10 sm:py-16">
        <Container className="max-w-4xl">
          <CheckWizard />
        </Container>
      </div>
    </>
  );
}
