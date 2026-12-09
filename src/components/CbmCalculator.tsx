"use client";

import { useState } from "react";
import { Plus, Trash2 } from "lucide-react";
import type { Dict } from "@/lib/i18n";
import { inputClass } from "./ui";

type Row = { l: string; w: string; h: string; qty: string; kg: string };
const empty: Row = { l: "", w: "", h: "", qty: "1", kg: "" };
const num = (v: string) => Math.max(0, parseFloat(v) || 0);
const fmt = (n: number, d = 2) => n.toLocaleString("en-US", { maximumFractionDigits: d, minimumFractionDigits: d });

export function CbmCalculator({ t }: { t: Dict }) {
  const c = t.tools.cbm;
  const [rows, setRows] = useState<Row[]>([{ l: "60", w: "40", h: "40", qty: "50", kg: "18" }]);

  const update = (i: number, key: keyof Row, v: string) => setRows((r) => r.map((row, j) => (j === i ? { ...row, [key]: v } : row)));

  const totals = rows.reduce(
    (acc, r) => {
      const q = num(r.qty);
      const cm3 = num(r.l) * num(r.w) * num(r.h);
      acc.cbm += (cm3 / 1_000_000) * q;
      acc.vol += (cm3 / 6000) * q;
      acc.kg += num(r.kg) * q;
      return acc;
    },
    { cbm: 0, vol: 0, kg: 0 },
  );
  const chargeable = Math.max(totals.vol, totals.kg);
  // Practical loadable volume, a little under the inside volume
  const suggestion =
    totals.cbm === 0 ? "—" : totals.cbm < 15 ? c.lcl : totals.cbm <= 28 ? c.c20 : totals.cbm <= 58 ? c.c40 : totals.cbm <= 68 ? c.c40hc : c.multiple;

  const fields: { key: keyof Row; label: string }[] = [
    { key: "l", label: c.length },
    { key: "w", label: c.width },
    { key: "h", label: c.height },
    { key: "qty", label: c.qty },
    { key: "kg", label: c.weight },
  ];

  return (
    <div className="grid gap-8 lg:grid-cols-[1.5fr_1fr]">
      <div className="space-y-4">
        {rows.map((r, i) => (
          <div key={i} className="grid grid-cols-2 items-end gap-3 rounded-md border border-line bg-white p-4 sm:grid-cols-[repeat(5,1fr)_auto]">
            {fields.map((f) => (
              <div key={f.key}>
                <label htmlFor={`cbm-${i}-${f.key}`} className="mb-1 block text-xs font-semibold text-gray-600">{f.label}</label>
                <input id={`cbm-${i}-${f.key}`} type="number" min={0} inputMode="decimal" value={r[f.key]} onChange={(e) => update(i, f.key, e.target.value)} className={inputClass} />
              </div>
            ))}
            <button
              type="button"
              onClick={() => setRows((rs) => rs.filter((_, j) => j !== i))}
              disabled={rows.length === 1}
              aria-label={c.remove}
              className="flex h-[46px] items-center justify-center rounded-sm border border-line px-3 text-gray-500 hover:text-[#B42318] disabled:opacity-30"
            >
              <Trash2 className="h-4 w-4" aria-hidden />
            </button>
          </div>
        ))}
        <button type="button" onClick={() => setRows((rs) => [...rs, { ...empty }])} className="inline-flex items-center gap-2 rounded-md border border-brand px-4 py-2.5 text-sm font-semibold text-brand hover:bg-brand-soft">
          <Plus className="h-4 w-4" aria-hidden /> {c.addRow}
        </button>
      </div>

      <div className="h-fit rounded-lg bg-brand-strong p-6 text-white" aria-live="polite">
        <dl className="space-y-4">
          <Stat label={c.totalCbm} value={`${fmt(totals.cbm, 3)} m³`} big />
          <Stat label={c.totalWeight} value={`${fmt(totals.kg, 1)} kg`} />
          <Stat label={c.volWeight} value={`${fmt(totals.vol, 1)} kg`} />
          <Stat label={c.chargeable} value={`${fmt(chargeable, 1)} kg`} />
          <div className="rounded-md bg-accent p-4 text-on-accent">
            <dt className="text-xs font-semibold uppercase tracking-wide">{c.suggestion}</dt>
            <dd className="mt-1 text-lg font-bold">{suggestion}</dd>
          </div>
        </dl>
        <p className="mt-5 text-xs leading-relaxed text-primary-100">{c.note}</p>
      </div>
    </div>
  );
}

function Stat({ label, value, big = false }: { label: string; value: string; big?: boolean }) {
  return (
    <div className="flex items-baseline justify-between gap-4 border-b border-white/10 pb-3">
      <dt className="text-sm text-primary-100">{label}</dt>
      <dd className={`font-heading font-bold ${big ? "text-3xl" : "text-lg"}`} dir="ltr">{value}</dd>
    </div>
  );
}
