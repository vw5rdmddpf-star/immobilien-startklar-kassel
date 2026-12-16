"use client";

import { useId } from "react";

/** Kombiniertes Zahl- + Schiebereglerfeld (barrierearm: ein Label, beide Controls verknüpft). */
export function NumberSlider({
  label,
  value,
  onChange,
  min,
  max,
  step,
  unit = "€",
  hint,
}: {
  label: string;
  value: number;
  onChange: (v: number) => void;
  min: number;
  max: number;
  step: number;
  unit?: string;
  hint?: string;
}) {
  const id = useId();
  return (
    <div>
      <div className="flex items-baseline justify-between gap-3">
        <label htmlFor={id} className="text-sm font-semibold text-navy-900">{label}</label>
        <div className="flex items-center gap-1.5">
          <input
            id={id}
            type="number"
            inputMode="decimal"
            min={min}
            max={max}
            step={step}
            value={Number.isFinite(value) ? value : 0}
            onChange={(e) => onChange(Math.min(max, Math.max(min, Number(e.target.value) || 0)))}
            className="w-28 rounded-lg border border-line px-2.5 py-1.5 text-right text-sm font-semibold text-navy-900 focus:border-sky-600 focus:outline-none"
            aria-describedby={hint ? `${id}-hint` : undefined}
          />
          <span className="w-6 text-sm text-muted">{unit}</span>
        </div>
      </div>
      <input
        type="range"
        aria-label={`${label} (Schieberegler)`}
        min={min}
        max={max}
        step={step}
        value={Math.min(max, value)}
        onChange={(e) => onChange(Number(e.target.value))}
        className="mt-2 w-full"
      />
      {hint ? <p id={`${id}-hint`} className="mt-1 text-xs text-muted">{hint}</p> : null}
    </div>
  );
}
