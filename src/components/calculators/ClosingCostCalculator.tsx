"use client";

import { useState } from "react";
import { defaultClosingCostConfig, financeAssumptions, type ClosingCostConfig } from "@/config/finance";
import { closingCosts, formatEUR, formatPct } from "@/lib/calc";
import { Disclaimer } from "@/components/ui";
import { NumberSlider } from "./fields";

export function ClosingCostCalculator() {
  const [price, setPrice] = useState(300000);
  const [cfg, setCfg] = useState<ClosingCostConfig>(defaultClosingCostConfig);
  const [showSettings, setShowSettings] = useState(false);
  const r = closingCosts(price, cfg);
  const set = (k: keyof ClosingCostConfig, v: number | boolean) => setCfg((c) => ({ ...c, [k]: v }));

  const rows = [
    { label: `Grunderwerbsteuer ${financeAssumptions.state}`, pct: cfg.landTransferTaxPct, v: r.landTransferTax },
    { label: "Notar (Erfahrungswert)", pct: cfg.notaryPct, v: r.notary },
    { label: "Grundbuch (Erfahrungswert)", pct: cfg.landRegistryPct, v: r.landRegistry },
    ...(cfg.includeBroker ? [{ label: "Makler – Käuferanteil (Modell)", pct: cfg.brokerPct, v: r.broker }] : []),
  ];

  return (
    <div className="grid gap-8 lg:grid-cols-[minmax(0,340px)_1fr]">
      <div className="space-y-6">
        <NumberSlider label="Kaufpreis der Immobilie" value={price} onChange={setPrice} min={50000} max={1000000} step={5000} />
        <label className="flex items-center gap-3 text-sm font-semibold text-navy-900">
          <input type="checkbox" checked={cfg.includeBroker} onChange={(e) => set("includeBroker", e.target.checked)} className="h-4 w-4 accent-sky-600" />
          Kauf mit Makler
        </label>
        <button type="button" onClick={() => setShowSettings((s) => !s)} className="text-sm font-semibold text-sky-700 underline" aria-expanded={showSettings}>
          {showSettings ? "Annahmen ausblenden" : "Annahmen anpassen"}
        </button>
        {showSettings ? (
          <div className="space-y-4 rounded-xl border border-line p-4">
            <NumberSlider label="Grunderwerbsteuer" value={cfg.landTransferTaxPct} onChange={(v) => set("landTransferTaxPct", v)} min={0} max={8} step={0.5} unit="%" />
            <NumberSlider label="Notar" value={cfg.notaryPct} onChange={(v) => set("notaryPct", v)} min={0} max={3} step={0.1} unit="%" />
            <NumberSlider label="Grundbuch" value={cfg.landRegistryPct} onChange={(v) => set("landRegistryPct", v)} min={0} max={2} step={0.1} unit="%" />
            <NumberSlider label="Makler (Käuferanteil inkl. USt.)" value={cfg.brokerPct} onChange={(v) => set("brokerPct", v)} min={0} max={7.14} step={0.005} unit="%" />
            <button type="button" className="text-xs font-semibold text-muted underline" onClick={() => setCfg(defaultClosingCostConfig)}>
              Auf Standardwerte zurücksetzen
            </button>
          </div>
        ) : null}
      </div>
      <div className="min-w-0 space-y-5">
        <div className="rounded-2xl bg-navy-900 p-6 text-white">
          <p className="text-sm text-sky-100">Kaufnebenkosten gesamt (Modell)</p>
          <p className="mt-1 font-display text-4xl font-extrabold">{formatEUR(r.total)}</p>
          <p className="mt-1 text-sm text-sky-100">{formatPct(r.totalPct, 2)} des Kaufpreises · Gesamtbedarf inkl. Kaufpreis: {formatEUR(r.price + r.total)}</p>
        </div>
        <table className="w-full text-sm">
          <caption className="sr-only">Aufschlüsselung der Kaufnebenkosten</caption>
          <tbody>
            {rows.map((row) => (
              <tr key={row.label} className="border-b border-line/70">
                <th scope="row" className="py-2.5 text-left font-medium text-ink">{row.label}</th>
                <td className="py-2.5 text-right text-muted">{formatPct(row.pct, Number.isInteger(Math.round(row.pct * 1000) / 100) ? 1 : 3)}</td>
                <td className="w-32 py-2.5 text-right font-semibold text-navy-900">{formatEUR(row.v)}</td>
              </tr>
            ))}
          </tbody>
        </table>
        <p className="text-xs text-muted">{financeAssumptions.asOfLabel}. Grunderwerbsteuer Hessen: 6,0 % (gesetzlich). Notar- und Grundbuchkosten richten sich nach dem GNotKG. Maklerprovision ist frei verhandelbar (seit 23.12.2020 Teilung nach §§ 656a ff. BGB bei Wohnungen/Einfamilienhäusern).</p>
        <Disclaimer>Tatsächliche Nebenkosten hängen vom konkreten Kaufvertrag, Finanzierung (Grundschuld) und Makler ab. Hinzu kommen ggf. Kosten für Gutachten, Umzug oder Renovierung.</Disclaimer>
      </div>
    </div>
  );
}
