"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import { financeAssumptions } from "@/config/finance";
import { balanceAfterYears, formatEUR, projectSavings } from "@/lib/calc";
import { Disclaimer } from "@/components/ui";
import { NumberSlider } from "./fields";
import { SavingsChart } from "./SavingsChart";

export function SavingsCalculator({ compact = false }: { compact?: boolean }) {
  const [start, setStart] = useState(5000);
  const [rate, setRate] = useState(300);
  const [years, setYears] = useState(10);
  const [useInterest, setUseInterest] = useState(false);
  const [interest, setInterest] = useState(1.5);

  const pct = useInterest ? interest : financeAssumptions.savings.defaultInterestPct;
  const base = { startCapital: start, monthlyRate: rate, interestPct: pct };

  const milestones = [3, 5, 10].map((y) => ({ y, v: balanceAfterYears(base, y) }));

  const compareRates = useMemo(() => {
    const set = new Set([Math.max(0, rate - 100), rate, rate + 100, rate + 250]);
    return [...set];
  }, [rate]);

  const series = useMemo(() => {
    const others = ["#9FB3C4", "#24936A", "#102B46"];
    let k = 0;
    return compareRates.map((r) => ({
      label: `${formatEUR(r)}/Monat`,
      color: r === rate ? "#1680BE" : others[k++ % others.length],
      dashed: r !== rate,
      values: projectSavings({ ...base, monthlyRate: r, years }).map((p) => p.balance),
    }));
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [compareRates, start, years, pct, rate]);

  return (
    <div className="grid gap-8 lg:grid-cols-[minmax(0,340px)_1fr]">
      <div className="space-y-6">
        <NumberSlider label="Aktuelles Eigenkapital" value={start} onChange={setStart} min={0} max={150000} step={500} />
        <NumberSlider label="Monatliche Sparrate" value={rate} onChange={setRate} min={0} max={3000} step={25} />
        <NumberSlider label="Sparzeitraum" value={years} onChange={(v) => setYears(Math.max(1, Math.round(v)))} min={1} max={financeAssumptions.savings.maxYears} step={1} unit="J." />
        <div className="rounded-xl border border-line p-4">
          <label className="flex items-start gap-3 text-sm">
            <input type="checkbox" checked={useInterest} onChange={(e) => setUseInterest(e.target.checked)} className="mt-0.5 h-4 w-4 accent-sky-600" />
            <span>
              <span className="font-semibold text-navy-900">Zins als Modellannahme berücksichtigen</span>
              <span className="block text-xs text-muted">Standard: 0 %. Ein Zins ist nicht garantiert und hängt vom gewählten Sparweg ab.</span>
            </span>
          </label>
          {useInterest ? (
            <div className="mt-4">
              <NumberSlider label="Angenommener Zins p. a." value={interest} onChange={setInterest} min={0} max={financeAssumptions.savings.maxInterestPct} step={0.1} unit="%" hint="Reine Modellannahme. Keine Renditezusage." />
            </div>
          ) : null}
        </div>
      </div>

      <div className="min-w-0 space-y-6">
        <div className="grid grid-cols-3 gap-3">
          {milestones.map((m) => (
            <div key={m.y} className="rounded-xl bg-sky-50 p-4 text-center">
              <p className="text-xs font-semibold uppercase tracking-wide text-sky-700">nach {m.y} Jahren</p>
              <p className="mt-1 font-display text-xl font-extrabold text-navy-900 sm:text-2xl">{formatEUR(m.v)}</p>
            </div>
          ))}
        </div>
        <SavingsChart series={series} years={years} />
        {!compact ? (
          <div className="overflow-x-auto" tabIndex={0} role="region" aria-label="Vergleich unterschiedlicher Sparraten (scrollbar)">
            <table className="w-full min-w-[420px] text-sm">
              <caption className="mb-2 text-left font-semibold text-navy-900">Vergleich unterschiedlicher Sparraten</caption>
              <thead>
                <tr className="border-b border-line text-left text-muted">
                  <th className="py-2 font-medium">Sparrate</th>
                  <th className="py-2 text-right font-medium">3 Jahre</th>
                  <th className="py-2 text-right font-medium">5 Jahre</th>
                  <th className="py-2 text-right font-medium">10 Jahre</th>
                </tr>
              </thead>
              <tbody>
                {compareRates.map((r) => (
                  <tr key={r} className={`border-b border-line/70 ${r === rate ? "font-semibold text-navy-900" : ""}`}>
                    <td className="py-2">{formatEUR(r)}/Monat {r === rate ? "(deine)" : ""}</td>
                    {[3, 5, 10].map((y) => (
                      <td key={y} className="py-2 text-right">{formatEUR(balanceAfterYears({ ...base, monthlyRate: r }, y))}</td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        ) : null}
        <Disclaimer>
          Modellrechnung mit gleichbleibender Sparrate, {useInterest ? `angenommenem Zins von ${interest.toLocaleString("de-DE")} % p. a. (monatliche Verzinsung)` : "ohne Zinsen"}, ohne Steuern, Kosten und Inflation. Keine Renditezusage.
        </Disclaimer>
        {compact ? (
          <Link href="/eigenkapitalrechner" className="inline-block text-sm font-semibold text-sky-700 underline">
            Zum ausführlichen Rechner mit Sparraten-Vergleich und Kaufnebenkosten →
          </Link>
        ) : null}
      </div>
    </div>
  );
}
