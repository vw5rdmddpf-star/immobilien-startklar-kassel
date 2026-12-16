import type { Metadata } from "next";
import { BookingWidget } from "@/components/BookingWidget";
import { Container, PageHero } from "@/components/ui";
import { WhatsAppContact } from "@/components/WhatsAppContact";

export const metadata: Metadata = {
  title: "Termin buchen – unverbindliches Erstgespräch in Kassel",
  description: "Buche dein unverbindliches Erstgespräch zur ersten Immobilie: per Video, Telefon oder persönlich in Kassel.",
  alternates: { canonical: "/termin" },
};

export default function BookingPage() {
  return (
    <>
      <PageHero eyebrow="Terminbuchung" title="Dein unverbindliches Erstgespräch" intro="Wir schauen gemeinsam auf deine Ausgangslage, klären offene Fragen und besprechen mögliche nächste Schritte." />
      <div className="bg-mist py-12 sm:py-16">
        <Container className="max-w-4xl">
          <BookingWidget />
          <div className="mt-6">
            <WhatsAppContact context="termin" />
          </div>
        </Container>
      </div>
    </>
  );
}
