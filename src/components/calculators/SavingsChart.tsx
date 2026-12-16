"use client";

import { useMemo, useState } from "react";
import { formatEUR } from "@/lib/calc";

export type Series = { label: string; color: string; values: number[]; dashed?: boolean };

/**
 * Leichtgewichtiges SVG-Liniendiagramm (keine Chart-Bibliothek → schnelle Ladezeit).
 * values[i] = Kontostand nach i Monaten. Tastatur- und Hover-Tooltip, Datentabelle für Screenreader.
 */
export function SavingsChart({ series, years }: { series: Series[]; years: number }) {
  const [hover, setHover] = useState<number | null>(null);
  const W = 640;
  const H = 280;
  const pad = { l: 64, r: 16, t: 16, b: 34 };
  const months = years * 12;

  const max = useMemo(() => {
    const m = Math.max(1, ...series.flatMap((s) => s.values));
    const mag = 10 ** Math.floor(Math.log10(m));
    return Math.ceil(m / mag) * mag;
  }, [series]);

  const x = (m: number) => pad.l + (m / Math.max(1, months)) * (W - pad.l - pad.r);
  const y = (v: number) => H - pad.b - (v / max) * (H - pad.t - pad.b);
  const ticks = [0, 0.25, 0.5, 0.75, 1].map((f) => f * max);
  const yearTicks = Array.from({ length: years + 1 }, (_, i) => i).filter((i) => years <= 10 || i % 2 === 0);

  const path = (vals: number[]) => vals.map((v, i) => `${i ? "L" : "M"}${x(i).toFixed(1)},${y(v).toFixed(1)}`).join("");
  const hm = hover ?? months;

  return (
    <figure>
      <div className="relative">
        <svg
          viewBox={`0 0 ${W} ${H}`}
          className="h-auto w-full touch-none select-none"
          role="img"
          aria-label={`Entwicklung des Eigenkapitals über ${years} Jahre`}
          onMouseLeave={() => setHover(null)}
          onPointerMove={(e) => {
            const r = (e.currentTarget as SVGSVGElement).getBoundingClientRect();
            const px = ((e.clientX - r.left) / r.width) * W;
            const m = Math.round(((px - pad.l) / (W - pad.l - pad.r)) * months);
            setHover(Math.min(months, Math.max(0, m)));
          }}
        >
          {ticks.map((t) => (
            <g key={t}>
              <line x1={pad.l} x2={W - pad.r} y1={y(t)} y2={y(t)} stroke="#DDE3E8" strokeDasharray={t === 0 ? undefined : "3 4"} />
              <text x={pad.l - 8} y={y(t) + 4} textAnchor="end" fontSize="11" fill="#5A6977">
                {t >= 1000 ? `${Math.round(t / 1000).toLocaleString("de-DE")} T€` : `${t} €`}
              </text>
            </g>
          ))}
          {yearTicks.map((yr) => (
            <text key={yr} x={x(yr * 12)} y={H - 12} textAnchor="middle" fontSize="11" fill="#5A6977">
              {yr === 0 ? "heute" : `${yr} J.`}
            </text>
          ))}
          {series.map((s) => (
            <path key={s.label} d={path(s.values)} fill="none" stroke={s.color} strokeWidth={2.5} strokeDasharray={s.dashed ? "6 5" : undefined} strokeLinejoin="round" />
          ))}
          <line x1={x(hm)} x2={x(hm)} y1={pad.t} y2={H - pad.b} stroke="#102B46" strokeOpacity={hover === null ? 0 : 0.3} />
          {series.map((s) => (
            <circle key={s.label} cx={x(hm)} cy={y(s.values[hm] ?? 0)} r={hover === null ? 0 : 4.5} fill="#fff" stroke={s.color} strokeWidth={2.5} />
          ))}
        </svg>
      </div>
      <figcaption className="mt-3 flex flex-wrap items-center gap-x-5 gap-y-2 text-sm">
        <span className="font-semibold text-navy-900">
          {hm === 0 ? "Heute" : `Nach ${Math.floor(hm / 12)} J. ${hm % 12 ? `${hm % 12} Mon.` : ""}`}:
        </span>
        {series.map((s) => (
          <span key={s.label} className="inline-flex items-center gap-2 text-muted">
            <span aria-hidden className="inline-block h-2.5 w-5 rounded-full" style={{ background: s.color }} />
            {s.label}: <strong className="text-navy-900">{formatEUR(s.values[hm] ?? 0)}</strong>
          </span>
        ))}
      </figcaption>
      <table className="sr-only">
        <caption>Eigenkapital je Jahr</caption>
        <thead>
          <tr><th>Jahr</th>{series.map((s) => <th key={s.label}>{s.label}</th>)}</tr>
        </thead>
        <tbody>
          {Array.from({ length: years + 1 }, (_, yr) => (
            <tr key={yr}><td>{yr}</td>{series.map((s) => <td key={s.label}>{formatEUR(s.values[yr * 12] ?? 0)}</td>)}</tr>
          ))}
        </tbody>
      </table>
    </figure>
  );
}
