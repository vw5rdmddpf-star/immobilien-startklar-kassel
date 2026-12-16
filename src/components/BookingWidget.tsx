"use client";

import { useState } from "react";
import { LeadForm } from "@/components/LeadForm";
import { Badge } from "@/components/ui";

type Kind = "VIDEO" | "TELEFON" | "PERSOENLICH";

const kinds: { value: Kind; title: string; text: string; env: string | undefined }[] = [
  { value: "VIDEO", title: "Videogespräch", text: "Bequem von zu Hause, ca. 45 Minuten.", env: process.env.NEXT_PUBLIC_CALCOM_LINK_VIDEO },
  { value: "TELEFON", title: "Telefonat", text: "Unkompliziert und schnell, ca. 30 Minuten.", env: process.env.NEXT_PUBLIC_CALCOM_LINK_TELEFON },
  { value: "PERSOENLICH", title: "Persönliches Gespräch", text: "In Kassel – Ort wird nach Buchung abgestimmt.", env: process.env.NEXT_PUBLIC_CALCOM_LINK_PERSOENLICH },
];

function safeCalUrl(raw: string | undefined): string | null {
  if (!raw) return null;
  try {
    const u = new URL(raw);
    if (u.protocol !== "https:" || !/(^|\.)cal\.com$/.test(u.hostname)) return null;
    u.searchParams.set("embed", "true");
    u.searchParams.set("theme", "light");
    return u.toString();
  } catch {
    return null;
  }
}

/**
 * Terminbuchung:
 * - Echt (Cal.com): Nur wenn NEXT_PUBLIC_CALCOM_LINK_* gesetzt ist. Kalender zeigt ausschließlich
 *   tatsächlich freie Slots; Bestätigung, Erinnerung, Umbuchung und Stornierung übernimmt Cal.com.
 *   Laden erst nach Klick (Zwei-Klick-Lösung), da Daten an Cal.com übertragen werden.
 * - Demo: Ohne Konfiguration wird klar gekennzeichnet nur eine Terminanfrage gesendet.
 */
export function BookingWidget() {
  const [kind, setKind] = useState<Kind>("VIDEO");
  const [loadCal, setLoadCal] = useState(false);
  const [wish, setWish] = useState("");
  const selected = kinds.find((k) => k.value === kind)!;
  const calUrl = safeCalUrl(selected.env);

  return (
    <div className="space-y-8">
      <fieldset>
        <legend className="mb-3 text-lg font-bold text-navy-900">1. Gesprächsart wählen</legend>
        <div className="grid gap-3 sm:grid-cols-3">
          {kinds.map((k) => (
            <label key={k.value} className={`cursor-pointer rounded-2xl border p-5 transition ${kind === k.value ? "border-sky-600 bg-sky-50 ring-1 ring-sky-600" : "border-line bg-white hover:border-sky-500"}`}>
              <input type="radio" name="kind" value={k.value} checked={kind === k.value} onChange={() => { setKind(k.value); setLoadCal(false); }} className="sr-only" />
              <span className="block font-display text-lg font-bold text-navy-900">{k.title}</span>
              <span className="mt-1 block text-sm text-muted">{k.text}</span>
            </label>
          ))}
        </div>
      </fieldset>

      <div>
        <h2 className="mb-3 text-lg font-bold text-navy-900">2. {calUrl ? "Freien Termin auswählen" : "Wunschtermin anfragen"}</h2>
        {calUrl ? (
          loadCal ? (
            <iframe src={calUrl} title={`Terminbuchung ${selected.title}`} className="h-[720px] w-full rounded-2xl border border-line bg-white" loading="lazy" />
          ) : (
            <div className="rounded-2xl border border-line bg-mist p-6">
              <p className="text-sm text-ink">
                Die Terminbuchung erfolgt über <strong>Cal.com</strong>. Beim Laden des Kalenders werden Daten (u. a. deine IP-Adresse) an Cal.com übertragen.
                Es werden nur tatsächlich freie Termine angezeigt; Bestätigung, Erinnerung, Umbuchung und Stornierung erhältst du per E-Mail von Cal.com.
                Mehr dazu in der <a className="underline" href="/datenschutz#terminbuchung">Datenschutzerklärung</a>.
              </p>
              <button type="button" onClick={() => setLoadCal(true)} className="mt-4 rounded-full bg-sky-600 px-6 py-3 font-semibold text-white hover:bg-sky-700">
                Kalender laden
              </button>
            </div>
          )
        ) : (
          <div className="rounded-2xl border border-warn-600/30 bg-white p-6">
            <div className="mb-4 flex flex-wrap items-center gap-2">
              <Badge tone="warn">DEMO-MODUS</Badge>
              <p className="text-sm text-muted">Die Kalenderanbindung ist noch nicht eingerichtet. Es wird kein Termin gebucht – du sendest eine <strong className="text-navy-900">Terminanfrage</strong>, die persönlich bestätigt wird.</p>
            </div>
            <label htmlFor="wish" className="text-sm font-semibold text-navy-900">Wunschzeitraum *</label>
            <input id="wish" value={wish} onChange={(e) => setWish(e.target.value)} maxLength={200} placeholder="z. B. nächste Woche Di oder Do ab 17 Uhr" className="mt-1 mb-6 w-full rounded-xl border border-line px-3.5 py-2.5 focus:border-sky-600 focus:outline-none" />
            <LeadForm
              key={kind}
              source="termin"
              appointment={{ type: kind, wish }}
              defaultChannel={kind === "TELEFON" ? "TELEFON" : kind === "VIDEO" ? "VIDEO" : "EMAIL"}
              submitLabel="Terminanfrage senden"
            />
          </div>
        )}
      </div>
    </div>
  );
}
