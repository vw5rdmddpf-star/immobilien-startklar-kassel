import Link from "next/link";
import { Suspense } from "react";
import { prisma } from "@/lib/db";
import { requireUser } from "@/lib/auth";
import { fmtDateTime } from "@/lib/labels";
import { markNotificationsRead } from "../../actions";

export default function NotificationsPage() {
  return <Suspense fallback={<p>Lädt …</p>}><Notifications /></Suspense>;
}

async function Notifications() {
  await requireUser();
  const items = await prisma.notification.findMany({ orderBy: { createdAt: "desc" }, take: 200 });
  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold">Benachrichtigungen</h1>
        <form action={markNotificationsRead}><button className="rounded-full border border-line bg-white px-4 py-2 text-sm">Alle als gelesen markieren</button></form>
      </div>
      <ul className="space-y-2">
        {items.length === 0 ? <li className="text-muted">Keine Benachrichtigungen.</li> : null}
        {items.map((n) => (
          <li key={n.id} className={`rounded-xl border p-4 text-sm ${n.readAt ? "border-line bg-white" : "border-sky-600/40 bg-sky-50"}`}>
            <p className="text-xs text-muted">{fmtDateTime(n.createdAt)} · {n.type}</p>
            <p className="font-semibold text-navy-900">{n.title}</p>
            <p>{n.body}</p>
            {n.leadId ? <Link href={`/dashboard/leads/${n.leadId}`} className="text-sky-700 underline">Zum Lead</Link> : null}
          </li>
        ))}
      </ul>
    </div>
  );
}
