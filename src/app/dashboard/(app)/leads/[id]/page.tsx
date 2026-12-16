import Link from "next/link";
import { normalizePhone, waLink } from "@/lib/whatsapp";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { prisma } from "@/lib/db";
import { requireUser } from "@/lib/auth";
import {
  apptStatusLabel,
  apptTypeLabel,
  channelLabel,
  consentPurposeLabel,
  consentStateLabel,
  fmtDateTime,
  leadStatusLabel,
  leadStatuses,
} from "@/lib/labels";
import { formatEUR } from "@/lib/calc";
import {
  addFollowUp,
  addNote,
  assignLead,
  completeFollowUp,
  deleteLead,
  markContacted,
  updateAppointment,
  updateLeadStatus,
} from "../../../actions";

export default function LeadPage(props: PageProps<"/dashboard/leads/[id]">) {
  return (
    <Suspense fallback={<p>Lädt …</p>}>
      <LeadDetail params={props.params} />
    </Suspense>
  );
}

const box = "rounded-2xl border border-line bg-white p-5";
const btn = "rounded-full bg-sky-600 px-4 py-2 text-sm font-semibold text-white hover:bg-sky-700";
const inp = "rounded-xl border border-line px-3 py-2 text-sm";

async function LeadDetail({ params }: { params: PageProps<"/dashboard/leads/[id]">["params"] }) {
  const user = await requireUser();
  const { id } = await params;
  const lead = await prisma.lead.findUnique({
    where: { id },
    include: {
      consents: { orderBy: { grantedAt: "asc" } },
      notes: { orderBy: { createdAt: "desc" }, include: { author: { select: { name: true } } } },
      followUps: { orderBy: { dueAt: "asc" } },
      appointments: { orderBy: { createdAt: "desc" } },
    },
  });
  if (!lead) notFound();
  const users = await prisma.user.findMany({ where: { active: true }, select: { id: true, name: true } });
  const check = lead.checkResult as { summary?: string; projections?: { years: number; amount: number }[] } | null;
  const contactConsent = lead.consents.find((c) => c.purpose === "KONTAKTAUFNAHME" && c.state === "ERTEILT");

  return (
    <div className="space-y-6">
      <Link href="/dashboard" className="text-sm text-sky-700 underline">← Alle Leads</Link>
      <div className="flex flex-wrap items-start justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold">{lead.firstName}</h1>
          <p className="text-sm text-muted">Eingang {fmtDateTime(lead.createdAt)} · Quelle: {lead.source}{lead.utmSource ? ` · utm: ${lead.utmSource}/${lead.utmMedium ?? "-"}/${lead.utmCampaign ?? "-"}` : ""}</p>
        </div>
        <form action={updateLeadStatus} className="flex items-center gap-2">
          <input type="hidden" name="leadId" value={lead.id} />
          <label htmlFor="status" className="text-sm font-semibold">Status</label>
          <select id="status" name="status" defaultValue={lead.status} className={inp}>
            {leadStatuses.map((s) => <option key={s} value={s}>{leadStatusLabel[s]}</option>)}
          </select>
          <button className={btn}>Speichern</button>
        </form>
      </div>

      {!contactConsent && lead.source !== "termin:calcom" ? (
        <p className="rounded-xl bg-danger-100 p-3 text-sm text-danger-600">Keine gültige Einwilligung zur Kontaktaufnahme vorhanden – bitte nicht kontaktieren.</p>
      ) : null}

      <div className="grid gap-6 lg:grid-cols-3">
        <section className={`${box} space-y-2 text-sm`}>
          <h2 className="text-lg font-bold">Kontakt</h2>
          <p><strong>E-Mail:</strong> {lead.email ? <a className="text-sky-700 underline" href={`mailto:${lead.email}`}>{lead.email}</a> : "–"}</p>
          <p>
            <strong>Telefon:</strong> {lead.phone ? <a className="text-sky-700 underline" href={`tel:${lead.phone}`}>{lead.phone}</a> : "–"}
            {lead.phone && normalizePhone(lead.phone) ? (
              <> · <a className="text-sky-700 underline" href={waLink(normalizePhone(lead.phone)!)} target="_blank" rel="noopener noreferrer">WhatsApp öffnen</a></>
            ) : null}
          </p>
          <p><strong>Wunschkanal:</strong> {channelLabel[lead.preferredChannel]}</p>
          <p><strong>Gesprächszeit:</strong> {lead.preferredTime}</p>
          <p><strong>Region:</strong> {lead.region ?? "–"} · <strong>Kaufzeitraum:</strong> {lead.purchaseTimeframe ?? "–"}</p>
          {lead.message ? <p className="rounded-lg bg-mist p-3 whitespace-pre-wrap">{lead.message}</p> : null}
          <p><strong>Letzter Kontakt:</strong> {fmtDateTime(lead.lastContactAt)}</p>
          <form action={markContacted}><input type="hidden" name="leadId" value={lead.id} /><button className={btn}>Als kontaktiert markieren</button></form>
          <form action={assignLead} className="flex items-center gap-2 pt-2">
            <input type="hidden" name="leadId" value={lead.id} />
            <select name="assignedToId" defaultValue={lead.assignedToId ?? ""} className={inp} aria-label="Zuständig">
              <option value="">– niemand –</option>
              {users.map((u) => <option key={u.id} value={u.id}>{u.name}</option>)}
            </select>
            <button className="rounded-full border border-line px-3 py-2 text-sm">Zuweisen</button>
          </form>
        </section>

        <section className={`${box} text-sm lg:col-span-2`}>
          <h2 className="text-lg font-bold">Immobiliencheck-Ergebnis</h2>
          {check?.summary ? (
            <>
              <pre className="mt-3 whitespace-pre-wrap rounded-lg bg-mist p-3 font-sans">{check.summary}</pre>
              {check.projections ? (
                <p className="mt-3">Eigenkapital-Prognose (ohne Zins): {check.projections.map((p) => `${p.years} J.: ${formatEUR(p.amount)}`).join(" · ")}</p>
              ) : null}
            </>
          ) : (
            <p className="mt-2 text-muted">Keine Check-Daten (nicht durchgeführt oder keine Einwilligung zur Übermittlung).</p>
          )}
        </section>
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        <section className={box}>
          <h2 className="mb-3 text-lg font-bold">Termine</h2>
          {lead.appointments.length === 0 ? <p className="text-sm text-muted">Keine Termine.</p> : null}
          <ul className="space-y-3">
            {lead.appointments.map((a) => (
              <li key={a.id} className="rounded-xl bg-mist p-3 text-sm">
                <p><strong>{apptTypeLabel[a.type]}</strong> · {apptStatusLabel[a.status]} · {a.provider === "demo" ? "Demo-Anfrage" : "Cal.com"}</p>
                <p>Zeit: {fmtDateTime(a.startAt)}{a.wishText ? ` · Wunsch: ${a.wishText}` : ""}</p>
                <form action={updateAppointment} className="mt-2 flex flex-wrap gap-2">
                  <input type="hidden" name="appointmentId" value={a.id} />
                  <select name="status" defaultValue={a.status} className={inp} aria-label="Terminstatus">
                    {Object.entries(apptStatusLabel).map(([k, v]) => <option key={k} value={k}>{v}</option>)}
                  </select>
                  <input type="datetime-local" name="startAt" className={inp} aria-label="Terminzeit" />
                  <button className="rounded-full border border-line bg-white px-3 py-2 text-sm">Aktualisieren</button>
                </form>
              </li>
            ))}
          </ul>
          <p className="mt-3 text-xs text-muted">Hinweis: Bei Demo-Anfragen versendet das System keine Terminbestätigung automatisch – bitte den Termin persönlich bestätigen.</p>
        </section>

        <section className={box}>
          <h2 className="mb-3 text-lg font-bold">Wiedervorlagen</h2>
          <ul className="space-y-2 text-sm">
            {lead.followUps.map((f) => (
              <li key={f.id} className="flex items-center justify-between gap-2 rounded-xl bg-mist p-3">
                <span className={f.doneAt ? "text-muted line-through" : f.dueAt < new Date() ? "text-danger-600" : ""}>{fmtDateTime(f.dueAt)} – {f.title}</span>
                {!f.doneAt ? (
                  <form action={completeFollowUp}><input type="hidden" name="followUpId" value={f.id} /><button className="rounded-full border border-line bg-white px-3 py-1 text-xs">Erledigt</button></form>
                ) : null}
              </li>
            ))}
          </ul>
          <form action={addFollowUp} className="mt-3 flex flex-wrap gap-2">
            <input type="hidden" name="leadId" value={lead.id} />
            <input name="title" required maxLength={200} placeholder="z. B. Unterlagen nachfragen" className={`${inp} flex-1`} aria-label="Titel" />
            <input name="dueAt" type="datetime-local" required className={inp} aria-label="Fällig am" />
            <button className={btn}>Hinzufügen</button>
          </form>
        </section>
      </div>

      <section className={box}>
        <h2 className="mb-3 text-lg font-bold">Gesprächsnotizen</h2>
        <form action={addNote} className="space-y-2">
          <input type="hidden" name="leadId" value={lead.id} />
          <textarea name="body" required maxLength={5000} rows={3} className={`${inp} w-full`} placeholder="Notiz (keine Gesundheits- oder sonstigen sensiblen Daten ohne Rechtsgrundlage)" aria-label="Notiz" />
          <button className={btn}>Notiz speichern</button>
        </form>
        <ul className="mt-4 space-y-3 text-sm">
          {lead.notes.map((n) => (
            <li key={n.id} className="rounded-xl bg-mist p-3">
              <p className="text-xs text-muted">{fmtDateTime(n.createdAt)} · {n.author?.name ?? "gelöschter Benutzer"}</p>
              <p className="mt-1 whitespace-pre-wrap">{n.body}</p>
            </li>
          ))}
        </ul>
      </section>

      <section className={box}>
        <h2 className="mb-3 text-lg font-bold">Einwilligungen (Nachweis)</h2>
        <div className="overflow-x-auto">
          <table className="w-full min-w-[640px] text-sm">
            <thead className="text-left text-xs uppercase text-muted">
              <tr><th className="py-2">Zweck</th><th>Status</th><th>Erteilt</th><th>Bestätigt</th><th>Widerrufen</th><th>Textversion</th><th>Text-Hash</th></tr>
            </thead>
            <tbody>
              {lead.consents.map((c) => (
                <tr key={c.id} className="border-t border-line">
                  <td className="py-2">{consentPurposeLabel[c.purpose]}</td>
                  <td>{consentStateLabel[c.state]}</td>
                  <td>{fmtDateTime(c.grantedAt)}</td>
                  <td>{fmtDateTime(c.confirmedAt)}</td>
                  <td>{fmtDateTime(c.revokedAt)}</td>
                  <td className="font-mono text-xs">{c.textVersion}</td>
                  <td className="font-mono text-xs" title={c.textHash}>{c.textHash.slice(0, 12)}…</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <section className="rounded-2xl border border-line bg-white p-5">
        <h2 className="text-lg font-bold">Auskunft (Art. 15 DSGVO)</h2>
        <p className="mt-1 text-sm text-muted">
          Alle zu dieser Person gespeicherten Daten als JSON-Datei, z. B. für eine Auskunftsanfrage per E-Mail. Frist: in der Regel ein Monat. Der Export wird protokolliert.
          Die Person kann die Datei auch selbst über ihren Verwaltungslink herunterladen.
        </p>
        <a href={`/api/export/lead/${lead.id}`} className="mt-3 inline-flex rounded-full border border-line px-4 py-2 text-sm font-semibold text-navy-900 hover:border-sky-600">
          Datenauskunft herunterladen
        </a>
      </section>

      {user.role === "ADMIN" ? (
        <section className="rounded-2xl border border-danger-600/30 bg-white p-5">
          <h2 className="text-lg font-bold text-danger-600">Löschen</h2>
          <p className="mt-1 text-sm text-muted">Endgültige Löschung inkl. Notizen, Terminen und Einwilligungen (z. B. auf Löschersuchen). Wird protokolliert.</p>
          <form action={deleteLead} className="mt-3"><input type="hidden" name="leadId" value={lead.id} /><button className="rounded-full bg-danger-600 px-4 py-2 text-sm font-semibold text-white">Lead endgültig löschen</button></form>
        </section>
      ) : null}
    </div>
  );
}
