import { Suspense } from "react";
import { prisma } from "@/lib/db";
import { requireUser } from "@/lib/auth";
import { allSocial, channelLabel, editorialCalendar, themes, type Channel } from "@/content/social";
import { setContentStatus } from "../../actions";

export default function ContentPage(props: PageProps<"/dashboard/content">) {
  return (
    <Suspense fallback={<p>Lädt …</p>}>
      <Content searchParams={props.searchParams} />
    </Suspense>
  );
}

const statusStyle: Record<string, string> = {
  ENTWURF: "bg-mist text-muted",
  FREIGEGEBEN: "bg-success-100 text-success-700",
  ABGELEHNT: "bg-danger-100 text-danger-600",
  VEROEFFENTLICHT: "bg-sky-100 text-sky-700",
};

function nextMonday(d = new Date()) {
  const x = new Date(d);
  x.setHours(12, 0, 0, 0);
  x.setDate(x.getDate() + ((8 - x.getDay()) % 7 || 7));
  return x;
}

async function Content({ searchParams }: { searchParams: PageProps<"/dashboard/content">["searchParams"] }) {
  const user = await requireUser();
  const sp = await searchParams;
  const channel = (typeof sp.kanal === "string" ? sp.kanal : "") as Channel | "";
  const view = sp.ansicht === "kalender" ? "kalender" : "liste";
  const approvals = await prisma.contentApproval.findMany();
  const st = (id: string) => approvals.find((a) => a.contentId === id);
  const items = allSocial.filter((s) => !channel || s.channel === channel);
  const start = typeof sp.start === "string" && /^\d{4}-\d{2}-\d{2}$/.test(sp.start) ? new Date(`${sp.start}T12:00:00`) : nextMonday();
  const calendar = editorialCalendar(start);
  const counts = { FREIGEGEBEN: approvals.filter((a) => a.status === "FREIGEGEBEN").length, VEROEFFENTLICHT: approvals.filter((a) => a.status === "VEROEFFENTLICHT").length };

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold">Content & Freigaben</h1>
          <p className="text-sm text-muted">{allSocial.length} Beiträge · {counts.FREIGEGEBEN} freigegeben · {counts.VEROEFFENTLICHT} als veröffentlicht markiert</p>
        </div>
        <a href="/api/export/content" className="rounded-full border border-line bg-white px-4 py-2 text-sm font-semibold">CSV-Export (Redaktionskalender)</a>
      </div>
      <p className="rounded-xl bg-warn-100 p-3 text-sm text-warn-600">
        Es wird nichts automatisch veröffentlicht. „Freigegeben“ dokumentiert deine Entscheidung; das Posten erfolgt manuell oder über ein später angebundenes Tool. Vor Veröffentlichung tecis-Werbemittelfreigabe einholen.
      </p>
      <div className="flex flex-wrap gap-2 text-sm">
        <a href="/dashboard/content" className={`rounded-full px-3 py-1.5 ${!channel && view === "liste" ? "bg-navy-900 text-white" : "bg-white"}`}>Alle</a>
        {(Object.keys(channelLabel) as Channel[]).map((c) => (
          <a key={c} href={`/dashboard/content?kanal=${c}`} className={`rounded-full px-3 py-1.5 ${channel === c ? "bg-navy-900 text-white" : "bg-white"}`}>{channelLabel[c]}</a>
        ))}
        <a href="/dashboard/content?ansicht=kalender" className={`rounded-full px-3 py-1.5 ${view === "kalender" ? "bg-navy-900 text-white" : "bg-white"}`}>Redaktionskalender</a>
      </div>

      {view === "kalender" ? (
        <div className="space-y-3">
          <form className="flex items-center gap-2 text-sm" action="/dashboard/content">
            <input type="hidden" name="ansicht" value="kalender" />
            <label htmlFor="start">Start (Montag):</label>
            <input id="start" type="date" name="start" defaultValue={start.toISOString().slice(0, 10)} className="rounded-xl border border-line px-3 py-1.5" />
            <button className="rounded-full bg-navy-900 px-3 py-1.5 text-white">Anzeigen</button>
          </form>
          <div className="overflow-x-auto rounded-2xl border border-line bg-white">
            <table className="w-full min-w-[800px] text-sm">
              <thead className="bg-mist text-left text-xs uppercase text-muted"><tr><th className="px-3 py-2">Datum</th><th>Kanal</th><th>Thema</th><th>Hook</th><th>Status</th></tr></thead>
              <tbody>
                {calendar.map((c) => (
                  <tr key={c.item.id} className="border-t border-line">
                    <td className="px-3 py-2 whitespace-nowrap">{c.weekday}, {new Date(c.date).toLocaleDateString("de-DE")}</td>
                    <td>{channelLabel[c.item.channel]}</td>
                    <td>{themes[c.item.theme].label}</td>
                    <td className="max-w-md">{c.item.hook}</td>
                    <td><span className={`rounded px-2 py-0.5 text-xs ${statusStyle[st(c.item.id)?.status ?? "ENTWURF"]}`}>{st(c.item.id)?.status ?? "ENTWURF"}</span></td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      ) : (
        <ul className="grid gap-4 lg:grid-cols-2">
          {items.map((s) => {
            const a = st(s.id);
            return (
              <li key={s.id} className="rounded-2xl border border-line bg-white p-5 text-sm">
                <div className="flex items-center justify-between gap-2">
                  <p className="text-xs text-muted">{s.id} · {channelLabel[s.channel]} · {themes[s.theme].label}</p>
                  <span className={`rounded px-2 py-0.5 text-xs ${statusStyle[a?.status ?? "ENTWURF"]}`}>{a?.status ?? "ENTWURF"}</span>
                </div>
                <p className="mt-2 font-semibold text-navy-900">Hook: {s.hook}</p>
                <p className="mt-1"><strong>Inhalt:</strong> {s.content}</p>
                {s.slides ? <ol className="mt-1 list-decimal pl-5">{s.slides.map((x) => <li key={x}>{x}</li>)}</ol> : null}
                <p className="mt-1"><strong>CTA:</strong> {s.cta}</p>
                <p className="mt-1"><strong>Bildidee:</strong> {s.imageIdea}</p>
                <p className="mt-1 text-sky-700">{s.hashtags.join(" ")}</p>
                {a?.decidedBy ? <p className="mt-2 text-xs text-muted">Entscheidung: {a.decidedBy}{a.note ? ` – ${a.note}` : ""}</p> : null}
                {user.role === "ADMIN" ? (
                  <form action={setContentStatus} className="mt-3 flex flex-wrap gap-2">
                    <input type="hidden" name="contentId" value={s.id} />
                    <input name="note" maxLength={500} placeholder="Notiz (optional)" className="flex-1 rounded-xl border border-line px-3 py-1.5" aria-label="Notiz" />
                    <button name="status" value="FREIGEGEBEN" className="rounded-full bg-success-600 px-3 py-1.5 text-xs font-semibold text-white">Freigeben</button>
                    <button name="status" value="ABGELEHNT" className="rounded-full bg-danger-600 px-3 py-1.5 text-xs font-semibold text-white">Ablehnen</button>
                    <button name="status" value="VEROEFFENTLICHT" className="rounded-full border border-line px-3 py-1.5 text-xs">Als veröffentlicht markieren</button>
                    <button name="status" value="ENTWURF" className="rounded-full border border-line px-3 py-1.5 text-xs">Zurück auf Entwurf</button>
                  </form>
                ) : null}
              </li>
            );
          })}
        </ul>
      )}
    </div>
  );
}
