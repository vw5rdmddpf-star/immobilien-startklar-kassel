import { whatsappEnabled } from "@/lib/whatsapp";
import { Suspense } from "react";
import { prisma } from "@/lib/db";
import { requireUser } from "@/lib/auth";
import { aiConfigured, aiModel } from "@/lib/ai";
import { mailConfigured } from "@/lib/mail";
import { fmtDateTime } from "@/lib/labels";
import { retention } from "@/config/retention";
import { financeAssumptions } from "@/config/finance";

export default function SystemPage() {
  return <Suspense fallback={<p>Lädt …</p>}><System /></Suspense>;
}

function Row({ label, ok, detail }: { label: string; ok: boolean; detail: string }) {
  return (
    <li className="flex items-start justify-between gap-4 border-t border-line py-3 first:border-0">
      <div><p className="font-semibold text-navy-900">{label}</p><p className="text-sm text-muted">{detail}</p></div>
      <span className={`shrink-0 rounded-full px-3 py-1 text-xs font-semibold ${ok ? "bg-success-100 text-success-700" : "bg-warn-100 text-warn-600"}`}>{ok ? "konfiguriert" : "nicht eingerichtet"}</span>
    </li>
  );
}

async function System() {
  await requireUser(["ADMIN"]);
  const [mails, lastJob] = await Promise.all([
    prisma.emailLog.findMany({ orderBy: { createdAt: "desc" }, take: 20 }),
    prisma.auditLog.findFirst({ where: { action: "wartung.ausgefuehrt" }, orderBy: { createdAt: "desc" } }),
  ]);
  const cal = Boolean(process.env.NEXT_PUBLIC_CALCOM_LINK_VIDEO || process.env.NEXT_PUBLIC_CALCOM_LINK_TELEFON || process.env.NEXT_PUBLIC_CALCOM_LINK_PERSOENLICH);
  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-bold">Systemstatus & Integrationen</h1>
      <p className="text-sm text-muted">„Konfiguriert“ heißt: Zugangsdaten sind hinterlegt. Ob die Integration funktioniert, zeigt erst ein echter Test (z. B. Testanfrage, Test-Buchung, Webhook-Ping).</p>
      <ul className="rounded-2xl border border-line bg-white px-5">
        <Row label="KI-Assistent (Claude API)" ok={aiConfigured()} detail={`Modell: ${aiModel()} · Schlüssel nur serverseitig`} />
        <Row label="E-Mail-Versand (SMTP)" ok={mailConfigured()} detail="Bestätigungen, Double-Opt-in, interne Benachrichtigungen" />
        <Row label="Interne E-Mail-Benachrichtigung" ok={Boolean(process.env.NOTIFY_EMAIL)} detail="NOTIFY_EMAIL" />
        <Row label="Terminbuchung (Cal.com)" ok={cal} detail="Ohne Links läuft die Terminseite im Demo-Modus (nur Anfragen)" />
        <Row label="WhatsApp-Kontakt" ok={whatsappEnabled} detail="NEXT_PUBLIC_WHATSAPP_NUMBER – erst nach Registrierung als Vermittler aktivieren; zeigt WhatsApp-Button auf Kontakt- und Terminseite" />
        <Row label="Cal.com-Webhook" ok={Boolean(process.env.CALCOM_WEBHOOK_SECRET)} detail="/api/webhooks/calcom – Signaturprüfung HMAC-SHA256" />
        <Row label="Wartungsjob (Cron)" ok={Boolean(process.env.CRON_SECRET)} detail={`Letzte Ausführung: ${fmtDateTime(lastJob?.createdAt)}`} />
        <Row label="Suchmaschinen-Indexierung" ok={process.env.NEXT_PUBLIC_ALLOW_INDEXING === "true"} detail="Erst nach rechtlicher Freigabe aktivieren (NEXT_PUBLIC_ALLOW_INDEXING=true)" />
        <Row label="Reichweitenmessung" ok={Boolean(process.env.NEXT_PUBLIC_ANALYTICS_SCRIPT)} detail="Optional, cookielos" />
      </ul>
      <section className="rounded-2xl border border-line bg-white p-5 text-sm">
        <h2 className="text-lg font-bold">Annahmen & Löschfristen</h2>
        <p className="mt-2">{financeAssumptions.asOfLabel} · Grunderwerbsteuer {financeAssumptions.closingCosts.landTransferTaxPct} % · Notar {financeAssumptions.closingCosts.notaryPct} % · Grundbuch {financeAssumptions.closingCosts.landRegistryPct} % · Makler {financeAssumptions.closingCosts.brokerPct} %</p>
        <p className="mt-1">Löschfristen: Leads {retention.leadInactiveDays} Tage Inaktivität · Chat {retention.chatDays} Tage · DOI {retention.pendingDoiDays} Tage · Audit {retention.auditDays} Tage</p>
      </section>
      <section className="rounded-2xl border border-line bg-white p-5 text-sm">
        <h2 className="text-lg font-bold">E-Mail-Protokoll (letzte 20)</h2>
        <ul className="mt-2 space-y-1">
          {mails.length === 0 ? <li className="text-muted">Noch keine E-Mail-Vorgänge.</li> : null}
          {mails.map((m) => <li key={m.id}>{fmtDateTime(m.createdAt)} · {m.template} · @{m.toDomain} · <strong>{m.status}</strong>{m.error ? ` – ${m.error}` : ""}</li>)}
        </ul>
      </section>
    </div>
  );
}
