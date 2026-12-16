"use client";

import { useMemo, useRef, useState } from "react";
import {
  ageGroups,
  buyerOptions,
  checkSchema,
  employmentOptions,
  evaluateCheck,
  propertyOptions,
  regionOptions,
  timeframeOptions,
  type CheckInput,
} from "@/lib/check";
import { NumberSlider } from "@/components/calculators/fields";
import { CheckResult } from "./CheckResult";

type Draft = Partial<CheckInput>;

function Choice({
  legend,
  name,
  options,
  value,
  onChange,
  cols = 2,
}: {
  legend: string;
  name: string;
  options: readonly { value: string; label: string }[];
  value?: string;
  onChange: (v: string) => void;
  cols?: 1 | 2 | 3;
}) {
  const grid = { 1: "", 2: "sm:grid-cols-2", 3: "sm:grid-cols-3" }[cols];
  return (
    <fieldset>
      <legend className="mb-3 text-base font-semibold text-navy-900">{legend}</legend>
      <div className={`grid gap-2.5 ${grid}`}>
        {options.map((o) => (
          <label
            key={o.value}
            className={`flex cursor-pointer items-center gap-3 rounded-xl border px-4 py-3 text-sm transition ${
              value === o.value ? "border-sky-600 bg-sky-50 font-semibold text-navy-900 ring-1 ring-sky-600" : "border-line bg-white hover:border-sky-500"
            }`}
          >
            <input type="radio" name={name} value={o.value} checked={value === o.value} onChange={() => onChange(o.value)} className="h-4 w-4 accent-sky-600" />
            {o.label}
          </label>
        ))}
      </div>
    </fieldset>
  );
}

const steps = ["Über dich", "Einkommen & Ausgaben", "Eigenkapital & Sparen", "Deine Pläne"] as const;

export function CheckWizard({ source = "check" }: { source?: string }) {
  const [step, setStep] = useState(0);
  const [d, setD] = useState<Draft>({ netIncome: 2500, fixedCosts: 1200, loanPayments: 0, equity: 5000, savingsRate: 250 });
  const [error, setError] = useState<string | null>(null);
  const [result, setResult] = useState<CheckInput | null>(null);
  const topRef = useRef<HTMLDivElement>(null);

  const set = <K extends keyof CheckInput>(k: K, v: CheckInput[K]) => setD((x) => ({ ...x, [k]: v }));

  const required: (keyof CheckInput)[][] = [
    ["ageGroup", "employment", "buyers"],
    ["netIncome", "fixedCosts", "loanPayments"],
    ["equity", "savingsRate"],
    ["timeframe", "propertyType", "region"],
  ];

  const scrollTop = () => topRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });

  const next = () => {
    const missing = required[step].filter((k) => d[k] === undefined);
    if (missing.length) {
      setError("Bitte beantworte alle Fragen dieses Schritts.");
      return;
    }
    setError(null);
    if (step < steps.length - 1) {
      setStep(step + 1);
      scrollTop();
      return;
    }
    const parsed = checkSchema.safeParse(d);
    if (!parsed.success) {
      setError("Einige Angaben sind ungültig. Bitte prüfe deine Eingaben.");
      return;
    }
    setResult(parsed.data);
    scrollTop();
  };

  const evaluation = useMemo(() => (result ? evaluateCheck(result) : null), [result]);

  if (result && evaluation) {
    return (
      <div ref={topRef} className="scroll-mt-24">
        <CheckResult input={result} evaluation={evaluation} source={source} onRestart={() => { setResult(null); setStep(0); }} />
      </div>
    );
  }

  const isGemeinsam = d.buyers === "gemeinsam";

  return (
    <div ref={topRef} className="scroll-mt-24 rounded-3xl border border-line bg-white p-5 shadow-card sm:p-8">
      <ol className="mb-8 grid grid-cols-4 gap-2" aria-label="Fortschritt">
        {steps.map((s, i) => (
          <li key={s} className="text-center">
            <div className={`h-1.5 rounded-full ${i <= step ? "bg-sky-600" : "bg-line"}`} />
            <p className={`mt-2 hidden text-xs sm:block ${i === step ? "font-semibold text-navy-900" : "text-muted"}`} aria-current={i === step ? "step" : undefined}>
              {i + 1}. {s}
            </p>
          </li>
        ))}
      </ol>
      <p className="mb-6 text-sm text-muted sm:hidden">Schritt {step + 1} von {steps.length}: <strong className="text-navy-900">{steps[step]}</strong></p>

      <div className="space-y-8">
        {step === 0 ? (
          <>
            <Choice legend="Wie alt bist du?" name="ageGroup" options={ageGroups} value={d.ageGroup} onChange={(v) => set("ageGroup", v as CheckInput["ageGroup"])} cols={2} />
            <Choice legend="Wie ist deine berufliche Situation?" name="employment" options={employmentOptions} value={d.employment} onChange={(v) => set("employment", v as CheckInput["employment"])} />
            <Choice legend="Planst du den Kauf alleine oder gemeinsam?" name="buyers" options={buyerOptions} value={d.buyers} onChange={(v) => set("buyers", v as CheckInput["buyers"])} />
          </>
        ) : null}
        {step === 1 ? (
          <>
            <NumberSlider label={isGemeinsam ? "Monatliches Nettoeinkommen (Haushalt gesamt)" : "Monatliches Nettoeinkommen"} value={d.netIncome ?? 0} onChange={(v) => set("netIncome", v)} min={0} max={12000} step={50} hint="Inklusive regelmäßiger Zahlungen wie Kindergeld; ohne Einmalzahlungen." />
            <NumberSlider label="Monatliche Fixkosten" value={d.fixedCosts ?? 0} onChange={(v) => set("fixedCosts", v)} min={0} max={8000} step={50} hint="Miete inkl. Nebenkosten, Versicherungen, Handy, Mobilität, Abos, Lebensmittel (Schätzung genügt)." />
            <NumberSlider label="Monatliche Raten für bestehende Kredite" value={d.loanPayments ?? 0} onChange={(v) => set("loanPayments", v)} min={0} max={3000} step={25} hint="z. B. Auto-, Ratenkredit, Dispo-Rückführung, BAföG-Rückzahlung. 0, wenn keine." />
          </>
        ) : null}
        {step === 2 ? (
          <>
            <NumberSlider label="Vorhandenes Eigenkapital" value={d.equity ?? 0} onChange={(v) => set("equity", v)} min={0} max={200000} step={500} hint="Ersparnisse, die du für den Kauf einsetzen könntest – ohne Notgroschen." />
            <NumberSlider label="Monatliche Sparrate" value={d.savingsRate ?? 0} onChange={(v) => set("savingsRate", v)} min={0} max={4000} step={25} />
          </>
        ) : null}
        {step === 3 ? (
          <>
            <Choice legend="Wann möchtest du kaufen?" name="timeframe" options={timeframeOptions} value={d.timeframe} onChange={(v) => set("timeframe", v as CheckInput["timeframe"])} />
            <Choice legend="Welche Immobilie stellst du dir vor?" name="propertyType" options={propertyOptions} value={d.propertyType} onChange={(v) => set("propertyType", v as CheckInput["propertyType"])} />
            <Choice legend="Wo möchtest du kaufen?" name="region" options={regionOptions} value={d.region} onChange={(v) => set("region", v as CheckInput["region"])} cols={3} />
          </>
        ) : null}
      </div>

      {error ? <p className="mt-6 rounded-lg bg-danger-100 px-3 py-2 text-sm text-danger-600" role="alert">{error}</p> : null}

      <div className="mt-8 flex items-center justify-between gap-3 border-t border-line pt-6">
        <button type="button" onClick={() => { setError(null); setStep((s) => Math.max(0, s - 1)); }} disabled={step === 0} className="rounded-full px-5 py-2.5 text-sm font-semibold text-navy-900 hover:bg-mist disabled:invisible">
          ← Zurück
        </button>
        <button type="button" onClick={next} className="rounded-full bg-sky-600 px-7 py-3 font-semibold text-white shadow-card hover:bg-sky-700">
          {step < steps.length - 1 ? "Weiter →" : "Auswertung anzeigen"}
        </button>
      </div>
      <p className="mt-4 text-xs text-muted">Deine Angaben werden nur in deinem Browser berechnet und nicht gespeichert, solange du nicht freiwillig eine Anfrage sendest.</p>
    </div>
  );
}
