import { Suspense } from "react";
import { requireUser } from "@/lib/auth";
import { campaigns, landingVariants } from "@/content/campaigns";

export default function CampaignPage() {
  return <Suspense fallback={<p>Lädt …</p>}><Campaigns /></Suspense>;
}

async function Campaigns() {
  await requireUser();
  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-2xl font-bold">Kampagnen & Landingpages</h1>
        <p className="mt-1 rounded-xl bg-warn-100 p-3 text-sm text-warn-600">Entwürfe. Keine Kampagne läuft. Budgets legst du fest; Start nur nach deiner und der Compliance-Freigabe.</p>
      </div>
      <ul className="grid gap-5 lg:grid-cols-2">
        {campaigns.map((c) => (
          <li key={c.id} className="rounded-2xl border border-line bg-white p-5 text-sm">
            <h2 className="text-lg font-bold">{c.name}</h2>
            <p className="mt-1 text-muted">{c.goal}</p>
            <dl className="mt-3 space-y-1">
              <div><dt className="inline font-semibold">Kanäle: </dt><dd className="inline">{c.channels.join(", ")}</dd></div>
              <div><dt className="inline font-semibold">Zielgruppe: </dt><dd className="inline">{c.audience}</dd></div>
              <div><dt className="inline font-semibold">Landingpage: </dt><dd className="inline"><a className="text-sky-700 underline" href={c.landing} target="_blank" rel="noreferrer">{c.landing}</a></dd></div>
              <div><dt className="inline font-semibold">Laufzeit / Budget: </dt><dd className="inline">{c.duration} · {c.budget}</dd></div>
              <div><dt className="inline font-semibold">KPIs: </dt><dd className="inline">{c.kpis.join(", ")}</dd></div>
              <div><dt className="inline font-semibold">Creatives: </dt><dd className="inline">{c.creatives.join(", ")}</dd></div>
            </dl>
            <h3 className="mt-3 font-semibold">Anzeigentexte</h3>
            <ul className="mt-1 space-y-2">
              {c.adCopies.map((a) => <li key={a.headline} className="rounded-lg bg-mist p-2"><strong>{a.headline}</strong><br />{a.text}<br /><em>CTA: {a.cta}</em></li>)}
            </ul>
            <h3 className="mt-3 font-semibold">Compliance</h3>
            <ul className="list-disc pl-5">{c.compliance.map((x) => <li key={x}>{x}</li>)}</ul>
          </li>
        ))}
      </ul>
      <section>
        <h2 className="mb-3 text-xl font-bold">Landingpage-Varianten</h2>
        <ul className="grid gap-3 md:grid-cols-2">
          {landingVariants.map((l) => (
            <li key={l.slug} className="rounded-2xl border border-line bg-white p-4 text-sm">
              <a href={`/lp/${l.slug}`} target="_blank" rel="noreferrer" className="font-semibold text-sky-700 underline">/lp/{l.slug}</a>
              <p className="mt-1"><strong>{l.headline}</strong></p>
              <p className="text-muted">Zielgruppe: {l.audience}</p>
            </li>
          ))}
        </ul>
      </section>
    </div>
  );
}
