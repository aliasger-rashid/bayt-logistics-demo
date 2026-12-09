"use client";

import { useEffect, useState } from "react";
import { useSearchParams } from "next/navigation";
import { Anchor, CheckCircle2, Circle, Package, Plane, Search, Truck } from "lucide-react";
import type { Dict } from "@/lib/i18n";

type Shipment = Dict["track"]["shipments"][number];

const statusStyle: Record<string, string> = {
  transit: "bg-brand-soft text-brand",
  customs: "bg-gold-100 text-gold-800",
  delivered: "bg-[#E3F6EA] text-[#17683A]",
};

// Fake tracking: looks up the demo shipments bundled in the dictionary.
export function Tracker({ t }: { t: Dict }) {
  const tr = t.track;
  const params = useSearchParams();
  const [value, setValue] = useState("");
  const [result, setResult] = useState<Shipment | null | undefined>(undefined);

  const lookup = (raw: string) => {
    const id = raw.trim().toUpperCase();
    setValue(id);
    if (!id) return setResult(undefined);
    setResult(tr.shipments.find((s) => s.id === id) ?? null);
  };

  useEffect(() => {
    const id = params.get("id");
    if (id) lookup(id);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [params]);

  return (
    <div>
      <form
        onSubmit={(e) => {
          e.preventDefault();
          lookup(value);
        }}
        className="flex overflow-hidden rounded-md border border-line-strong bg-white p-1.5 shadow-sm"
      >
        <label htmlFor="track-id" className="sr-only">{tr.title}</label>
        <Search className="mx-3 my-auto h-5 w-5 shrink-0 text-gray-400" aria-hidden />
        <input id="track-id" dir="ltr" value={value} onChange={(e) => setValue(e.target.value)} placeholder={tr.placeholder} className="min-w-0 flex-1 bg-transparent py-3 text-base outline-none rtl:text-right" />
        <button className="rounded-sm bg-brand px-6 font-semibold text-white hover:bg-brand-hover">{tr.button}</button>
      </form>

      <div className="mt-4 flex flex-wrap items-center gap-2 text-sm">
        <span className="text-ink-muted">{tr.tryDemo}</span>
        {tr.shipments.map((s) => (
          <button key={s.id} type="button" onClick={() => lookup(s.id)} dir="ltr" className="rounded-sm border border-line bg-white px-2.5 py-1 font-mono text-[13px] text-brand hover:border-brand">
            {s.id}
          </button>
        ))}
      </div>

      {result === null && <p className="mt-8 rounded-md border border-line bg-white p-5 text-gray-700" role="status">{tr.notFound}</p>}
      {result && <ShipmentCard s={result} t={t} />}
    </div>
  );
}

function ShipmentCard({ s, t }: { s: Shipment; t: Dict }) {
  const tr = t.track;
  const ModeIcon = s.id === "BYT-240592" ? Plane : s.id === "BYT-240613" ? Truck : Anchor;
  const total = s.events.length - 1;
  const progress = Math.round((s.current / total) * 100);
  const last = s.events[s.current];

  return (
    <article className="mt-8 overflow-hidden rounded-lg border border-line bg-white" aria-live="polite">
      <header className="flex flex-wrap items-center justify-between gap-4 border-b border-line p-6">
        <div className="flex items-center gap-3">
          <span className="flex h-11 w-11 items-center justify-center rounded-md bg-brand text-white"><ModeIcon className="h-5 w-5" aria-hidden /></span>
          <div>
            <p className="font-mono text-lg font-bold text-primary-900" dir="ltr">{s.id}</p>
            <p className="text-sm text-ink-muted">{s.mode}</p>
          </div>
        </div>
        <span className={`rounded-sm px-3 py-1.5 text-sm font-bold ${statusStyle[s.status]}`}>
          {tr.statuses[s.status as keyof typeof tr.statuses]}
        </span>
      </header>

      {/* Route progress */}
      <div className="border-b border-line p-6">
        <div className="flex items-center justify-between gap-4 text-sm">
          <div><p className="text-ink-muted">{tr.labels.from}</p><p className="font-semibold text-primary-900">{s.from}</p></div>
          <div className="text-end"><p className="text-ink-muted">{tr.labels.to}</p><p className="font-semibold text-primary-900">{s.to}</p></div>
        </div>
        <div className="relative mt-4 h-2 rounded-full bg-gray-0">
          <div className="absolute inset-y-0 start-0 rounded-full bg-brand" style={{ width: `${progress}%` }} />
          <span className="absolute top-1/2 flex h-7 w-7 -translate-y-1/2 items-center justify-center rounded-full border-2 border-white bg-accent shadow rtl:translate-x-1/2 ltr:-translate-x-1/2" style={{ insetInlineStart: `${progress}%` }}>
            <Package className="h-3.5 w-3.5 text-on-accent" aria-hidden />
          </span>
        </div>
      </div>

      <dl className="grid grid-cols-2 gap-px bg-line md:grid-cols-4">
        {[
          [tr.labels.eta, s.eta],
          [tr.labels.container, s.ref],
          [tr.labels.weight, s.weight],
          [tr.labels.lastUpdate, last.date],
        ].map(([k, v]) => (
          <div key={k} className="bg-white p-5">
            <dt className="text-xs text-ink-muted">{k}</dt>
            <dd className="mt-1 font-semibold text-primary-900">{v}</dd>
          </div>
        ))}
      </dl>

      {/* Timeline */}
      <ol className="p-6">
        {s.events.map((e, i) => {
          const done = i <= s.current;
          const current = i === s.current && s.status !== "delivered";
          return (
            <li key={e.title + i} className="relative flex gap-4 pb-7 last:pb-0">
              {i < s.events.length - 1 && <span className={`absolute start-[11px] top-7 h-[calc(100%-20px)] w-0.5 ${i < s.current ? "bg-brand" : "bg-line"}`} />}
              {done ? (
                <CheckCircle2 className={`relative z-10 h-6 w-6 shrink-0 ${current ? "text-accent-text" : "text-brand"}`} aria-hidden />
              ) : (
                <Circle className="relative z-10 h-6 w-6 shrink-0 text-gray-200" aria-hidden />
              )}
              <div className="flex-1">
                <p className={`font-semibold ${done ? "text-primary-900" : "text-gray-400"}`}>{e.title}</p>
                <p className={`text-sm ${done ? "text-ink-muted" : "text-gray-300"}`}>{e.place}</p>
              </div>
              {e.date && <p className="shrink-0 text-sm text-ink-muted">{e.date}</p>}
            </li>
          );
        })}
      </ol>
    </article>
  );
}
