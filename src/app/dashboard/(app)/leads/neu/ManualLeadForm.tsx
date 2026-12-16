"use client";

import Link from "next/link";
import { useActionState } from "react";
import { createManualLead, type ManualLeadState } from "../../../actions";
import { manualSources } from "@/lib/manual-lead";

const inp = "mt-1 w-full rounded-xl border border-line px-3.5 py-2.5 focus:border-sky-600 focus:outline-none";
const lbl = "text-sm font-semibold";

export function ManualLeadForm({ today }: { today: string }) {
  const [state, action, pending] = useActionState<ManualLeadState, FormData>(createManualLead, null);

  if (state?.ok) {
    return (
      <div className="space-y-4 rounded-2xl border border-line bg-white p-5" role="status">
        <p className="rounded-lg bg-success-100 px-3 py-2 text-sm font-semibold text-success-700">Lead angelegt.</p>
        <p className="text-sm">
          Sende der Person ihren persönlichen Datenschutz-Link (Auskunft, Widerruf, Löschung). Er wird nur jetzt angezeigt:
        </p>
        <p className="break-all rounded-lg bg-mist p-3 font-mono text-xs">{state.manageUrl}</p>
        <div className="flex flex-wrap gap-3">
          {state.whatsappUrl ? (
            <a href={state.whatsappUrl} target="_blank" rel="noopener noreferrer" className="rounded-full bg-sky-600 px-4 py-2 text-sm font-semibold text-white hover:bg-sky-700">
              Antwort mit Datenschutz-Link in WhatsApp öffnen
            </a>
          ) : null}
          <Link href={`/dashboard/leads/${state.leadId}`} className="rounded-full border border-line px-4 py-2 text-sm font-semibold">
            Zum Lead
          </Link>
          <a href="/dashboard/leads/neu" className="rounded-full border border-line px-4 py-2 text-sm font-semibold">
            Weiteren Lead anlegen
          </a>
        </div>
      </div>
    );
  }

  return (
    <form action={action} className="grid gap-4 rounded-2xl border border-line bg-white p-5 sm:grid-cols-2">
      <div>
        <label htmlFor="ml-first" className={lbl}>Vorname *</label>
        <input id="ml-first" name="firstName" required maxLength={60} className={inp} />
      </div>
      <div>
        <label htmlFor="ml-source" className={lbl}>Woher kam die Anfrage? *</label>
        <select id="ml-source" name="source" className={inp} defaultValue="whatsapp">
          {Object.entries(manualSources).map(([k, v]) => <option key={k} value={k}>{v}</option>)}
        </select>
      </div>
      <div>
        <label htmlFor="ml-phone" className={lbl}>Telefon / WhatsApp-Nummer</label>
        <input id="ml-phone" name="phone" type="tel" maxLength={40} placeholder="0176 …" className={inp} />
      </div>
      <div>
        <label htmlFor="ml-email" className={lbl}>E-Mail (optional)</label>
        <input id="ml-email" name="email" type="email" maxLength={160} className={inp} />
      </div>
      <div>
        <label htmlFor="ml-channel" className={lbl}>Gewünschter Kontaktweg *</label>
        <select id="ml-channel" name="preferredChannel" className={inp} defaultValue="WHATSAPP">
          <option value="WHATSAPP">WhatsApp</option>
          <option value="TELEFON">Telefon</option>
          <option value="VIDEO">Videogespräch</option>
          <option value="EMAIL">E-Mail</option>
        </select>
      </div>
      <div>
        <label htmlFor="ml-time" className={lbl}>Bevorzugte Zeit</label>
        <input id="ml-time" name="preferredTime" maxLength={60} placeholder="z. B. abends" className={inp} />
      </div>
      <div>
        <label htmlFor="ml-region" className={lbl}>Region</label>
        <input id="ml-region" name="region" maxLength={60} placeholder="z. B. Baunatal" className={inp} />
      </div>
      <div>
        <label htmlFor="ml-timeframe" className={lbl}>Geplanter Kaufzeitraum</label>
        <input id="ml-timeframe" name="purchaseTimeframe" maxLength={60} placeholder="z. B. 2–3 Jahre" className={inp} />
      </div>
      <div className="sm:col-span-2">
        <label htmlFor="ml-message" className={lbl}>Anliegen (kurz)</label>
        <textarea id="ml-message" name="message" rows={3} maxLength={2000} className={inp} />
      </div>
      <div>
        <label htmlFor="ml-date" className={lbl}>Datum der Kontaktaufnahme *</label>
        <input id="ml-date" name="contactDate" type="date" required defaultValue={today} className={inp} />
      </div>
      <label className="flex items-start gap-3 rounded-xl bg-mist p-4 text-sm sm:col-span-2">
        <input type="checkbox" name="selfInitiated" required className="mt-1 h-4 w-4" />
        <span>Die Person hat <strong>selbst</strong> Kontakt aufgenommen und um Rückmeldung gebeten. (Wird mit Datum als Nachweis gespeichert.)</span>
      </label>
      {state && !state.ok ? (
        <p role="alert" className="rounded-lg bg-danger-100 px-3 py-2 text-sm text-danger-600 sm:col-span-2">{state.message}</p>
      ) : null}
      <div className="sm:col-span-2">
        <button disabled={pending} className="rounded-full bg-sky-600 px-5 py-2.5 text-sm font-semibold text-white hover:bg-sky-700 disabled:opacity-60">
          {pending ? "Speichern …" : "Lead anlegen"}
        </button>
      </div>
    </form>
  );
}
