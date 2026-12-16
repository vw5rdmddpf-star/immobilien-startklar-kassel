import type { Metadata } from "next";
import { Suspense } from "react";
import { Container, PageHero } from "@/components/ui";
import { ManageData } from "@/components/ManageData";

export const metadata: Metadata = {
  title: "Deine Daten: Auskunft, Widerruf & Löschung",
  description: "Lade deine gespeicherten Daten herunter, widerrufe Einwilligungen oder lösche deine Anfrage bei Immobilien-Startklar Kassel.",
  robots: { index: false, follow: true },
};

export default function RevokePage() {
  return (
    <>
      <PageHero eyebrow="Deine Daten" title="Einwilligung widerrufen & Daten löschen" intro="Du hast jederzeit die Kontrolle über deine Daten: einsehen, herunterladen, widerrufen oder löschen. Ein Widerruf wirkt für die Zukunft." />
      <div className="bg-mist py-12">
        <Container className="max-w-3xl">
          <Suspense fallback={<p>Lädt …</p>}>
            <ManageData />
          </Suspense>
        </Container>
      </div>
    </>
  );
}
