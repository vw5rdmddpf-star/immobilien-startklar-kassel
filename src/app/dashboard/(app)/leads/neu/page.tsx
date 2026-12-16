import { Suspense } from "react";
import { requireUser } from "@/lib/auth";
import { ManualLeadForm } from "./ManualLeadForm";

export default function NewLeadPage() {
  return (
    <Suspense fallback={<p>Lädt …</p>}>
      <NewLead />
    </Suspense>
  );
}

async function NewLead() {
  await requireUser();
  // nach requireUser (Cookies) ist die Seite dynamisch → aktuelles Datum ist erlaubt
  const today = new Date().toLocaleDateString("sv-SE", { timeZone: "Europe/Berlin" });
  return (
    <div className="max-w-3xl space-y-6">
      <h1 className="text-2xl font-bold">Lead manuell anlegen</h1>
      <p className="text-sm text-muted">
        Für Anfragen, die per WhatsApp, Instagram-/TikTok-Nachricht oder Telefon kommen. So landen alle Kontakte an einem Ort – mit Status,
        Wiedervorlagen, Auskunft und automatischen Löschfristen. Nur Personen erfassen, die <strong>selbst Kontakt aufgenommen</strong> haben.
        Keine sensiblen Finanzdaten aus Chats abschreiben, die für das Erstgespräch nicht nötig sind.
      </p>
      <ManualLeadForm today={today} />
    </div>
  );
}
