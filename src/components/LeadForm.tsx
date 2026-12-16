"use client";

import Link from "next/link";
import { useEffect, useId, useRef, useState } from "react";
import { consentTexts } from "@/lib/consent-texts-client";
import type { CheckInput } from "@/lib/check";
import { readUtm } from "@/components/UtmCapture";

type Props = {
  source: string;
  check?: CheckInput;
  appointment?: { type: "VIDEO" | "TELEFON" | "PERSOENLICH"; wish: string } | null;
  defaultChannel?: "EMAIL" | "TELEFON" | "VIDEO";
  showMessage?: boolean;
  submitLabel?: string;
  onSuccess?: () => void;
};

const timeOptions = [
  "Werktags vormittags (9–12 Uhr)",
  "Werktags mittags (12–15 Uhr)",
  "Werktags nachmittags (15–18 Uhr)",
  "Werktags abends (18–20 Uhr)",
  "Samstags",
  "Flexibel",
];

export function LeadForm({ source, check, appointment, defaultChannel = "EMAIL", showMessage = false, submitLabel = "Unverbindlich anfragen", onSuccess }: Props) {
  const id = useId();
  const startedAt = useRef(0);
  useEffect(() => {
    startedAt.current = Date.now(); // Spam-Schutz: Zeit bis zum Absenden
  }, []);
  const [state, setState] = useState<"idle" | "sending" | "done" | "error">("idle");
  const [message, setMessage] = useState<string | null>(null);
  const [fieldErrors, setFieldErrors] = useState<Record<string, string[] | undefined>>({});
  const [manageUrl, setManageUrl] = useState<string | null>(null);
  const [mailSent, setMailSent] = useState(false);

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const fd = new FormData(e.currentTarget);
    if (appointment && !appointment.wish.trim()) {
      setState("error");
      setMessage("Bitte gib einen Wunschzeitraum an.");
      return;
    }
    setState("sending");
    setMessage(null);
    setFieldErrors({});
    const body = {
      firstName: fd.get("firstName"),
      email: fd.get("email"),
      phone: fd.get("phone") || undefined,
      preferredChannel: fd.get("preferredChannel"),
      preferredTime: fd.get("preferredTime"),
      message: fd.get("message") || undefined,
      consents: {
        KONTAKTAUFNAHME: fd.get("consent_contact") === "on",
        CHECK_DATEN: fd.get("consent_check") === "on",
        NEWSLETTER: fd.get("consent_newsletter") === "on",
      },
      check: check && fd.get("consent_check") === "on" ? check : undefined,
      appointment: appointment ?? undefined,
      source,
      utm: readUtm(),
      website: fd.get("website") || undefined,
      startedAt: startedAt.current,
    };
    try {
      const res = await fetch("/api/leads", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(body) });
      const d = (await res.json()) as { ok: boolean; message?: string; fieldErrors?: Record<string, string[]>; manageUrl?: string | null; mailSent?: boolean };
      if (!res.ok || !d.ok) {
        setState("error");
        setMessage(d.message ?? "Senden fehlgeschlagen.");
        setFieldErrors(d.fieldErrors ?? {});
        return;
      }
      setManageUrl(d.manageUrl ?? null);
      setMailSent(Boolean(d.mailSent));
      setState("done");
      onSuccess?.();
    } catch {
      setState("error");
      setMessage("Verbindungsproblem. Bitte versuche es erneut.");
    }
  }

  if (state === "done") {
    return (
      <div className="rounded-2xl border border-success-600/30 bg-success-100 p-6" role="status">
        <p className="font-display text-xl font-bold text-success-700">Danke! Deine Anfrage ist angekommen.</p>
        <p className="mt-2 text-ink">Wir melden uns über den von dir gewählten Kontaktweg, in der Regel innerhalb von zwei Werktagen.</p>
        {mailSent ? <p className="mt-2 text-sm text-muted">Eine Eingangsbestätigung haben wir dir per E-Mail geschickt.</p> : null}
        {manageUrl ? (
          <p className="mt-3 text-sm text-muted">
            Deine Anfrage zurückziehen oder Daten löschen kannst du jederzeit über diesen persönlichen Link (bitte speichern):{" "}
            <a href={manageUrl} className="break-all font-medium text-sky-700 underline">{manageUrl}</a>
          </p>
        ) : null}
      </div>
    );
  }

  const err = (k: string) => fieldErrors[k]?.[0];
  const inputCls = "mt-1 w-full rounded-xl border border-line bg-white px-3.5 py-2.5 text-ink focus:border-sky-600 focus:outline-none aria-[invalid=true]:border-danger-600";

  return (
    <form onSubmit={onSubmit} noValidate className="space-y-5">
      {/* Honeypot – für Menschen unsichtbar */}
      <div aria-hidden className="absolute -left-[9999px] h-px w-px overflow-hidden">
        <label>Website<input name="website" tabIndex={-1} autoComplete="off" /></label>
      </div>

      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor={`${id}-fn`} className="text-sm font-semibold text-navy-900">Vorname *</label>
          <input id={`${id}-fn`} name="firstName" required maxLength={60} autoComplete="given-name" className={inputCls} aria-invalid={Boolean(err("firstName"))} />
          {err("firstName") ? <p className="mt-1 text-xs text-danger-600">{err("firstName")}</p> : null}
        </div>
        <div>
          <label htmlFor={`${id}-em`} className="text-sm font-semibold text-navy-900">E-Mail-Adresse *</label>
          <input id={`${id}-em`} name="email" type="email" required maxLength={160} autoComplete="email" className={inputCls} aria-invalid={Boolean(err("email"))} />
          {err("email") ? <p className="mt-1 text-xs text-danger-600">{err("email")}</p> : null}
        </div>
        <div>
          <label htmlFor={`${id}-ph`} className="text-sm font-semibold text-navy-900">Telefonnummer <span className="font-normal text-muted">(optional)</span></label>
          <input id={`${id}-ph`} name="phone" type="tel" maxLength={40} autoComplete="tel" className={inputCls} aria-invalid={Boolean(err("phone"))} />
          {err("phone") ? <p className="mt-1 text-xs text-danger-600">{err("phone")}</p> : null}
        </div>
        <div>
          <label htmlFor={`${id}-ch`} className="text-sm font-semibold text-navy-900">Gewünschter Kontaktweg *</label>
          <select id={`${id}-ch`} name="preferredChannel" defaultValue={defaultChannel} className={inputCls}>
            <option value="EMAIL">E-Mail</option>
            <option value="TELEFON">Telefon</option>
            <option value="VIDEO">Videogespräch</option>
          </select>
        </div>
        <div className="sm:col-span-2">
          <label htmlFor={`${id}-tm`} className="text-sm font-semibold text-navy-900">Bevorzugte Gesprächszeit *</label>
          <select id={`${id}-tm`} name="preferredTime" defaultValue="Flexibel" className={inputCls}>
            {timeOptions.map((t) => <option key={t}>{t}</option>)}
          </select>
        </div>
        {showMessage ? (
          <div className="sm:col-span-2">
            <label htmlFor={`${id}-msg`} className="text-sm font-semibold text-navy-900">Deine Nachricht <span className="font-normal text-muted">(optional)</span></label>
            <textarea id={`${id}-msg`} name="message" rows={4} maxLength={1500} className={inputCls} placeholder="Bitte keine sensiblen Daten wie Kontonummern oder Gesundheitsangaben." />
          </div>
        ) : null}
      </div>

      <fieldset className="space-y-3 rounded-xl border border-line bg-mist/60 p-4">
        <legend className="px-1 text-sm font-semibold text-navy-900">Einwilligung &amp; Datenschutz</legend>
        <label className="flex items-start gap-3 text-sm">
          <input type="checkbox" name="consent_contact" required className="mt-0.5 h-4 w-4 shrink-0 accent-sky-600" />
          <span><strong className="text-navy-900">Erforderlich:</strong> {consentTexts.KONTAKTAUFNAHME.text}</span>
        </label>
        {check ? (
          <label className="flex items-start gap-3 text-sm">
            <input type="checkbox" name="consent_check" className="mt-0.5 h-4 w-4 shrink-0 accent-sky-600" />
            <span>{consentTexts.CHECK_DATEN.text}</span>
          </label>
        ) : null}
        <label className="flex items-start gap-3 text-sm">
          <input type="checkbox" name="consent_newsletter" className="mt-0.5 h-4 w-4 shrink-0 accent-sky-600" />
          <span>{consentTexts.NEWSLETTER.text}</span>
        </label>
        <p className="text-xs text-muted">
          Verantwortlich und weitere Informationen (Zwecke, Speicherdauer, deine Rechte): <Link href="/datenschutz" className="underline">Datenschutzerklärung</Link>. Widerruf jederzeit über den Link in der Bestätigung oder unter <Link href="/widerruf" className="underline">/widerruf</Link>.
        </p>
        {err("consents") ? <p className="text-xs text-danger-600">Bitte bestätige die erforderliche Einwilligung.</p> : null}
      </fieldset>

      {message ? <p className="rounded-lg bg-danger-100 px-3 py-2 text-sm text-danger-600" role="alert">{message}</p> : null}

      <button type="submit" disabled={state === "sending"} className="w-full rounded-full bg-sky-600 px-6 py-3.5 font-semibold text-white shadow-card transition hover:bg-sky-700 disabled:opacity-60 sm:w-auto">
        {state === "sending" ? "Wird gesendet …" : submitLabel}
      </button>
    </form>
  );
}
