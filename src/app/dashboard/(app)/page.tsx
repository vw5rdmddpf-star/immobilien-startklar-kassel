import Link from "next/link";
import { Suspense } from "react";
import type { Prisma } from "@prisma/client";
import { prisma } from "@/lib/db";
import { requireUser } from "@/lib/auth";
import { fmtDateTime, leadStatusLabel, leadStatuses } from "@/lib/labels";

export default function LeadsPage(props: PageProps<"/dashboard">) {
  return (
    <Suspense fallback={<p>Lädt Leads …</p>}>
      <Leads searchParams={props.searchParams} />
    </Suspense>
  );
}

async function Leads({ searchParams }: { searchParams: PageProps<"/dashboard">["searchParams"] }) {
  await requireUser();
  const sp = await searchParams;
  const status = typeof sp.status === "string" && leadStatuses.includes(sp.status) ? sp.status : undefined;
  const q = typeof sp.q === "string" ? sp.q.trim().slice(0, 80) : "";
  const offen = sp.offen === "1";

  const where: Prisma.LeadWhereInput = {
    ...(status ? { status: status as Prisma.EnumLeadStatusFilter["equals"] } : {}),
    ...(offen ? { lastContactAt: null, status: { in: ["NEU", "CHECK_ABGESCHLOSSEN", "TERMIN_ANGEFRAGT"] } } : {}),
    ...(q
      ? { OR: [{ firstName: { contains: q, mode: "insensitive" } }, { email: { contains: q, mode: "insensitive" } }, { region: { contains: q, mode: "insensitive" } }, { source: { contains: q, mode: "insensitive" } }] }
      : {}),
  };

  const [leads, counts, dueFollowUps] = await Promise.all([
    prisma.lead.findMany({
      where,
      orderBy: { createdAt: "desc" },
      take: 200,
      include: {
        consents: { select: { purpose: true, state: true } },
        assignedTo: { select: { name: true } },
        _count: { select: { followUps: { where: { doneAt: null } } } },
      },
    }),
    prisma.lead.groupBy({ by: ["status"], _count: true }),
    prisma.followUp.count({ where: { doneAt: null, dueAt: { lte: new Date() } } }),
  ]);
  const countOf = (s: string) => counts.find((c) => c.status === s)?._count ?? 0;
  const total = counts.reduce((a, c) => a + c._count, 0);

  return (
    <div className="space-y-6">
      {sp.geloescht ? <p className="rounded-xl bg-success-100 p-3 text-success-700">Lead wurde gelöscht.</p> : null}
      {sp.fehler === "keine-berechtigung" ? <p className="rounded-xl bg-danger-100 p-3 text-danger-600">Keine Berechtigung für diese Aktion.</p> : null}
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold">Leads</h1>
          <p className="text-sm text-muted">{total} gesamt · {dueFollowUps} fällige Wiedervorlage(n)</p>
        </div>
        <Link href="/dashboard/leads/neu" className="rounded-full bg-sky-600 px-4 py-2 text-sm font-semibold text-white hover:bg-sky-700">
          + Lead manuell anlegen
        </Link>
        <form className="flex gap-2" action="/dashboard">
          <label htmlFor="q" className="sr-only">Suche</label>
          <input id="q" name="q" defaultValue={q} placeholder="Name, E-Mail, Region, Quelle" className="w-64 rounded-xl border border-line bg-white px-3 py-2 text-sm" />
          <button className="rounded-full bg-navy-900 px-4 py-2 text-sm font-semibold text-white">Suchen</button>
        </form>
      </div>

      <div className="flex flex-wrap gap-2">
        <Link href="/dashboard" className={`rounded-full px-3 py-1.5 text-sm ${!status && !offen ? "bg-navy-900 text-white" : "bg-white"}`}>Alle ({total})</Link>
        <Link href="/dashboard?offen=1" className={`rounded-full px-3 py-1.5 text-sm ${offen ? "bg-navy-900 text-white" : "bg-white"}`}>Ohne Kontakt</Link>
        {leadStatuses.map((s) => (
          <Link key={s} href={`/dashboard?status=${s}`} className={`rounded-full px-3 py-1.5 text-sm ${status === s ? "bg-navy-900 text-white" : "bg-white"}`}>
            {leadStatusLabel[s]} ({countOf(s)})
          </Link>
        ))}
      </div>

      <div className="overflow-x-auto rounded-2xl border border-line bg-white">
        <table className="w-full min-w-[960px] text-sm">
          <thead className="bg-mist text-left text-xs uppercase tracking-wide text-muted">
            <tr>
              <th className="px-4 py-3">Eingang</th>
              <th className="px-4 py-3">Name</th>
              <th className="px-4 py-3">Status</th>
              <th className="px-4 py-3">Quelle</th>
              <th className="px-4 py-3">Region</th>
              <th className="px-4 py-3">Kaufzeitraum</th>
              <th className="px-4 py-3">Einwilligungen</th>
              <th className="px-4 py-3">Kontakt</th>
              <th className="px-4 py-3">Zuständig</th>
            </tr>
          </thead>
          <tbody>
            {leads.length === 0 ? (
              <tr><td colSpan={9} className="px-4 py-10 text-center text-muted">Keine Leads gefunden.</td></tr>
            ) : null}
            {leads.map((l) => (
              <tr key={l.id} className="border-t border-line hover:bg-sky-50/50">
                <td className="px-4 py-3 whitespace-nowrap">{fmtDateTime(l.createdAt)}</td>
                <td className="px-4 py-3"><Link href={`/dashboard/leads/${l.id}`} className="font-semibold text-sky-700 underline">{l.firstName}</Link>{l._count.followUps ? <span className="ml-2 rounded bg-warn-100 px-1.5 text-xs text-warn-600">{l._count.followUps} WV</span> : null}</td>
                <td className="px-4 py-3">{leadStatusLabel[l.status]}</td>
                <td className="px-4 py-3">{l.source}{l.utmCampaign ? <span className="block text-xs text-muted">{l.utmCampaign}</span> : null}</td>
                <td className="px-4 py-3">{l.region ?? "–"}</td>
                <td className="px-4 py-3">{l.purchaseTimeframe ?? "–"}</td>
                <td className="px-4 py-3 text-xs">
                  {l.consents.map((c) => (
                    <span key={c.purpose} className={`mr-1 inline-block rounded px-1.5 py-0.5 ${c.state === "ERTEILT" ? "bg-success-100 text-success-700" : c.state === "WIDERRUFEN" ? "bg-danger-100 text-danger-600" : "bg-warn-100 text-warn-600"}`}>
                      {c.purpose === "KONTAKTAUFNAHME" ? "Kontakt" : c.purpose === "CHECK_DATEN" ? "Check" : "News"}
                    </span>
                  ))}
                </td>
                <td className="px-4 py-3">{l.lastContactAt ? fmtDateTime(l.lastContactAt) : <span className="text-danger-600">offen</span>}</td>
                <td className="px-4 py-3">{l.assignedTo?.name ?? "–"}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
