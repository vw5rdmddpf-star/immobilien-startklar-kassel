"use client";

import type { CheckEvaluation, CheckInput, Light } from "@/lib/check";
import { formatEUR } from "@/lib/calc";
import { LeadForm } from "@/components/LeadForm";
import { openChat } from "@/components/ChatWidget";
import { Disclaimer } from "@/components/ui";

const lightStyle: Record<Light, { dot: string; label: string }> = {
  gruen: { dot: "bg-success-600", label: "gute Ausgangslage" },
  gelb: { dot: "bg-warn-600", label: "ausbaufähig" },
  rot: { dot: "bg-danger-600", label: "Handlungsbedarf" },
  neutral: { dot: "bg-muted", label: "Hinweis" },
};

function List({ items, icon }: { items: string[]; icon: string }) {
  return (
    <ul className="space-y-2.5">
      {items.map((t) => (
        <li key={t} className="flex gap-3 text-[0.95rem]">
          <span aria-hidden className="mt-0.5 inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-sky-100 text-xs font-bold text-sky-700">{icon}</span>
          <span>{t}</span>
        </li>
      ))}
    </ul>
  );
}

export function CheckResult({ input, evaluation: e, source, onRestart }: { input: CheckInput; evaluation: CheckEvaluation; source: string; onRestart: () => void }) {
  return (
    <div className="space-y-8 animate-fade-up">
      <div className="rounded-3xl bg-navy-900 p-6 text-white sm:p-10">
        <p className="text-xs font-bold uppercase tracking-[0.18em] text-sky-100">Deine erste Auswertung</p>
        <h2 className="mt-2 text-3xl font-extrabold text-white sm:text-4xl">Dein Immobilien-Startklar-Ergebnis</h2>
        <p className="mt-3 max-w-2xl text-sky-100">{e.disclaimer}</p>
        <div className="mt-8 grid gap-3 sm:grid-cols-3">
          {e.projections.map((p) => (
            <div key={p.years} className="rounded-2xl bg-white/10 p-5">
              <p className="text-sm text-sky-100">Mögliches Eigenkapital in {p.years} Jahren</p>
              <p className="mt-1 font-display text-3xl font-extrabold">{formatEUR(p.amount)}</p>
            </div>
          ))}
        </div>
        <p className="mt-3 text-xs text-sky-100/80">{e.projectionsNote}</p>
      </div>

      <section aria-labelledby="lage" className="rounded-3xl border border-line bg-white p-6 shadow-card sm:p-8">
        <h3 id="lage" className="text-xl font-bold">Aktuelle finanzielle Ausgangslage</h3>
        <ul className="mt-5 divide-y divide-line">
          {e.situation.map((s) => (
            <li key={s.label} className="grid gap-2 py-4 sm:grid-cols-[1fr_auto] sm:items-center">
              <div>
                <p className="font-semibold text-navy-900">{s.label}</p>
                <p className="mt-1 text-sm text-muted">{s.hint}</p>
              </div>
              <div className="flex items-center gap-2 sm:justify-end">
                <span className={`h-3 w-3 rounded-full ${lightStyle[s.light].dot}`} aria-hidden />
                <span className="font-display text-lg font-bold text-navy-900">{s.value}</span>
                <span className="sr-only">({lightStyle[s.light].label})</span>
              </div>
            </li>
          ))}
        </ul>
      </section>

      <div className="grid gap-6 md:grid-cols-2">
        <section className="rounded-3xl border border-line bg-white p-6 shadow-card">
          <h3 className="text-lg font-bold">Sparpotenzial</h3>
          <p className="mt-3 text-[0.95rem]">{e.savingsPotential.text}</p>
          <h3 className="mt-6 text-lg font-bold">Eigenkapital &amp; Kaufnebenkosten</h3>
          <p className="mt-3 text-[0.95rem]">{e.coverage.text}</p>
        </section>
        <section className="rounded-3xl border border-line bg-white p-6 shadow-card">
          <h3 className="text-lg font-bold">Kaufnebenkosten in Hessen</h3>
          <ul className="mt-3 space-y-1.5 text-[0.95rem]">
            {e.closingCostInfo.map((t) => <li key={t}>• {t}</li>)}
          </ul>
        </section>
        <section className="rounded-3xl border border-line bg-white p-6 shadow-card">
          <h3 className="mb-4 text-lg font-bold">Offene Fragen</h3>
          <List items={e.openQuestions} icon="?" />
        </section>
        <section className="rounded-3xl border border-line bg-white p-6 shadow-card">
          <h3 className="mb-4 text-lg font-bold">Sinnvolle nächste Schritte</h3>
          <List items={e.nextSteps} icon="→" />
        </section>
      </div>

      <section className="rounded-3xl bg-mist p-6 sm:p-8">
        <h3 className="text-lg font-bold">Allgemeines zur Immobilienfinanzierung</h3>
        <ul className="mt-3 space-y-1.5 text-[0.95rem]">
          {e.generalInfo.map((t) => <li key={t}>• {t}</li>)}
        </ul>
        <div className="mt-5 flex flex-wrap gap-3">
          <button
            type="button"
            onClick={() =>
              openChat({
                context: e.summaryForAdvisor,
                prompt: "Kannst du mir mein Ergebnis erklären und sagen, worauf ich als Nächstes achten sollte?",
              })
            }
            className="rounded-full border border-navy-900/15 bg-white px-5 py-2.5 text-sm font-semibold text-navy-900 hover:border-sky-600"
          >
            Ergebnis mit dem KI-Assistenten besprechen
          </button>
          <button type="button" onClick={() => window.print()} className="rounded-full px-5 py-2.5 text-sm font-semibold text-sky-700 hover:bg-white">
            Ergebnis drucken / als PDF sichern
          </button>
          <button type="button" onClick={onRestart} className="rounded-full px-5 py-2.5 text-sm font-semibold text-muted hover:bg-white">
            Check neu starten
          </button>
        </div>
      </section>

      <Disclaimer />

      <section id="anfrage" aria-labelledby="anfrage-h" className="rounded-3xl border-2 border-sky-600/30 bg-white p-6 shadow-lift sm:p-10">
        <h3 id="anfrage-h" className="text-2xl font-extrabold">Lass uns deinen Plan gemeinsam konkretisieren</h3>
        <p className="mt-2 max-w-2xl text-muted">
          Freiwillig und unverbindlich: In einem persönlichen Gespräch ordnen wir dein Ergebnis ein und klären die offenen Fragen. Du entscheidest, ob deine Check-Angaben übermittelt werden.
        </p>
        <div className="mt-6">
          <LeadForm source={source} check={input} submitLabel="Unverbindliches Erstgespräch anfragen" />
        </div>
      </section>
    </div>
  );
}
