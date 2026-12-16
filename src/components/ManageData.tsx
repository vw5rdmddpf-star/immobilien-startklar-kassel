"use client";

import { useSearchParams } from "next/navigation";
import { useState } from "react";

type Action = "newsletter" | "checkdaten" | "alles";

export function ManageData() {
  const sp = useSearchParams();
  const token = sp.get("token");
  const status = sp.get("status");
  const [done, setDone] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);
  const [email, setEmail] = useState("");
  const [requested, setRequested] = useState(false);

  async function run(action: Action) {
    if (action === "alles" && !window.confirm("Wirklich die Anfrage zurückziehen und alle Daten endgültig löschen?")) return;
    setBusy(true);
    setError(null);
    const res = await fetch("/api/consent/manage", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ token, action }) });
    const d = (await res.json().catch(() => ({}))) as { ok?: boolean; message?: string; deleted?: boolean };
    setBusy(false);
    if (!res.ok || !d.ok) return setError(d.message ?? "Das hat nicht geklappt.");
    setDone(
      d.deleted
        ? "Deine Anfrage wurde zurückgezogen und alle zugehörigen Daten wurden gelöscht."
        : action === "newsletter"
          ? "Du erhältst keine Informations-E-Mails mehr."
          : "Deine Check-Angaben wurden gelöscht und die Einwilligung widerrufen.",
    );
  }

  async function downloadData() {
    setBusy(true);
    setError(null);
    const res = await fetch("/api/consent/export", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ token }) });
    setBusy(false);
    if (!res.ok) {
      const d = (await res.json().catch(() => ({}))) as { message?: string };
      return setError(d.message ?? "Das hat nicht geklappt.");
    }
    const name = /filename="([^"]+)"/.exec(res.headers.get("Content-Disposition") ?? "")?.[1] ?? "meine-daten.json";
    const url = URL.createObjectURL(await res.blob());
    const a = document.createElement("a");
    a.href = url;
    a.download = name;
    a.click();
    URL.revokeObjectURL(url);
  }

  async function requestLink(e: React.FormEvent) {
    e.preventDefault();
    setBusy(true);
    await fetch("/api/data-request", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ email }) });
    setBusy(false);
    setRequested(true);
  }

  return (
    <div className="space-y-6">
      {status === "doi-bestaetigt" ? <p className="rounded-xl bg-success-100 p-4 text-success-700" role="status">Danke! Deine Anmeldung ist bestätigt. Abmelden kannst du dich jederzeit über den Link in jeder E-Mail.</p> : null}
      {status === "doi-ungueltig" ? <p className="rounded-xl bg-warn-100 p-4 text-warn-600" role="status">Der Bestätigungslink ist ungültig oder wurde bereits verwendet.</p> : null}

      {token ? (
        <div className="rounded-3xl bg-white p-6 shadow-card sm:p-8">
          <h2 className="text-xl font-bold">Was möchtest du tun?</h2>
          {done ? (
            <p className="mt-4 rounded-xl bg-success-100 p-4 text-success-700" role="status">{done}</p>
          ) : (
            <div className="mt-5 space-y-3">
              <button disabled={busy} onClick={downloadData} className="block w-full rounded-xl border border-line px-5 py-4 text-left hover:border-sky-600">
                <strong className="text-navy-900">Meine gespeicherten Daten herunterladen</strong>
                <span className="block text-sm text-muted">Auskunft und Datenkopie (Art. 15 und 20 DSGVO) als JSON-Datei</span>
              </button>
              <button disabled={busy} onClick={() => run("newsletter")} className="block w-full rounded-xl border border-line px-5 py-4 text-left hover:border-sky-600">
                <strong className="text-navy-900">Informations-E-Mails abbestellen</strong>
                <span className="block text-sm text-muted">Widerruf der optionalen Newsletter-Einwilligung</span>
              </button>
              <button disabled={busy} onClick={() => run("checkdaten")} className="block w-full rounded-xl border border-line px-5 py-4 text-left hover:border-sky-600">
                <strong className="text-navy-900">Check-Angaben löschen</strong>
                <span className="block text-sm text-muted">Deine Kontaktanfrage bleibt bestehen, die Check-Daten werden gelöscht</span>
              </button>
              <button disabled={busy} onClick={() => run("alles")} className="block w-full rounded-xl border border-danger-600/40 px-5 py-4 text-left hover:bg-danger-100">
                <strong className="text-danger-600">Anfrage zurückziehen & alle Daten löschen</strong>
                <span className="block text-sm text-muted">Endgültig – wir werden dich nicht mehr kontaktieren</span>
              </button>
            </div>
          )}
          {error ? <p className="mt-4 rounded-xl bg-danger-100 p-3 text-danger-600" role="alert">{error}</p> : null}
        </div>
      ) : null}

      <div className="rounded-3xl bg-white p-6 shadow-card sm:p-8">
        <h2 className="text-xl font-bold">{token ? "Anderen Link anfordern" : "Du hast keinen Link zur Hand?"}</h2>
        <p className="mt-2 text-muted">Gib die E-Mail-Adresse an, mit der du angefragt hast. Falls Daten vorhanden sind, senden wir dir einen persönlichen Verwaltungslink. Aus Datenschutzgründen bestätigen wir hier nicht, ob Daten existieren.</p>
        {requested ? (
          <p className="mt-4 rounded-xl bg-sky-50 p-4 text-sky-700" role="status">Danke. Falls Daten zu dieser Adresse vorhanden sind, erhältst du in Kürze eine E-Mail. Alternativ kannst du dich jederzeit direkt an die im Impressum genannte Adresse wenden.</p>
        ) : (
          <form onSubmit={requestLink} className="mt-4 flex flex-col gap-3 sm:flex-row">
            <label htmlFor="dr-email" className="sr-only">E-Mail-Adresse</label>
            <input id="dr-email" type="email" required value={email} onChange={(e) => setEmail(e.target.value)} placeholder="deine@email.de" className="flex-1 rounded-xl border border-line px-4 py-3 focus:border-sky-600 focus:outline-none" />
            <button disabled={busy} className="rounded-full bg-sky-600 px-6 py-3 font-semibold text-white hover:bg-sky-700">Link anfordern</button>
          </form>
        )}
      </div>
    </div>
  );
}
