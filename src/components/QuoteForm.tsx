"use client";

import { useRef, useState } from "react";
import { Anchor, CheckCircle2, HelpCircle, Plane, Truck } from "lucide-react";
import type { Dict } from "@/lib/i18n";
import { Arrow, inputClass, labelClass } from "./ui";

const modeIcons = { sea: Anchor, air: Plane, land: Truck, any: HelpCircle } as const;
const incoterms = ["EXW", "FOB", "CIF", "DAP", "DDP"];

// Three-step quote request. Demo only: nothing leaves the browser on submit.
export function QuoteForm({ t }: { t: Dict }) {
  const q = t.quote;
  const f = q.fields;
  const [step, setStep] = useState(0);
  const [mode, setMode] = useState("sea");
  const [error, setError] = useState(false);
  const [ref, setRef] = useState<string | null>(null);
  const formRef = useRef<HTMLFormElement>(null);

  const validStep = () => {
    const panel = formRef.current?.querySelector<HTMLElement>(`[data-step="${step}"]`);
    const fields = panel ? Array.from(panel.querySelectorAll<HTMLInputElement>("input,select,textarea")) : [];
    const ok = fields.every((el) => el.checkValidity());
    if (!ok) fields.find((el) => !el.checkValidity())?.reportValidity();
    setError(!ok);
    return ok;
  };

  const next = () => validStep() && setStep((s) => s + 1);

  if (ref) {
    return (
      <div className="rounded-lg border border-line bg-white p-8 text-center md:p-12">
        <CheckCircle2 className="mx-auto h-14 w-14 text-brand" aria-hidden />
        <h2 className="mt-4 text-3xl font-bold text-primary-900">{q.successTitle}</h2>
        <p className="mx-auto mt-3 max-w-md text-ink-muted">{q.successText}</p>
        <p className="mt-6 text-sm text-ink-muted">{q.successRef}</p>
        <p className="font-heading text-2xl font-bold tracking-wide text-brand" dir="ltr">{ref}</p>
        <button
          type="button"
          onClick={() => {
            setRef(null);
            setStep(0);
          }}
          className="mt-8 rounded-md border border-brand px-5 py-3 font-semibold text-brand hover:bg-brand-soft"
        >
          {q.another}
        </button>
      </div>
    );
  }

  return (
    <form
      ref={formRef}
      noValidate
      onSubmit={(e) => {
        e.preventDefault();
        if (!validStep()) return;
        setRef(`BYT-Q-${Math.floor(10000 + Math.random() * 89999)}`);
      }}
      className="rounded-lg border border-line bg-white p-6 md:p-10"
    >
      {/* Stepper */}
      <ol className="mb-8 flex items-center gap-3">
        {q.steps.map((label, i) => (
          <li key={label} className="flex flex-1 items-center gap-3">
            <span className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-full text-sm font-bold ${i <= step ? "bg-brand text-white" : "bg-gray-0 text-gray-400"}`}>{i + 1}</span>
            <span className={`hidden text-sm font-semibold sm:block ${i <= step ? "text-primary-900" : "text-gray-400"}`}>{label}</span>
            {i < q.steps.length - 1 && <span className={`h-0.5 flex-1 ${i < step ? "bg-brand" : "bg-line"}`} />}
          </li>
        ))}
      </ol>

      {/* Step 1: route */}
      <div data-step="0" hidden={step !== 0} className="grid gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor="q-oc" className={labelClass}>{f.originCountry} *</label>
          <select id="q-oc" required defaultValue={q.countries[0]} className={inputClass}>
            {q.countries.map((c) => <option key={c}>{c}</option>)}
          </select>
        </div>
        <div>
          <label htmlFor="q-ocity" className={labelClass}>{f.originCity} *</label>
          <input id="q-ocity" required placeholder="Guangzhou / Yiwu" className={inputClass} />
        </div>
        <div>
          <label htmlFor="q-dc" className={labelClass}>{f.destCountry} *</label>
          <select id="q-dc" required defaultValue={q.countries[3]} className={inputClass}>
            {q.countries.map((c) => <option key={c}>{c}</option>)}
          </select>
        </div>
        <div>
          <label htmlFor="q-dcity" className={labelClass}>{f.destCity} *</label>
          <input id="q-dcity" required className={inputClass} />
        </div>
        <fieldset className="sm:col-span-2">
          <legend className={labelClass}>{f.mode}</legend>
          <div className="grid grid-cols-2 gap-3 md:grid-cols-4">
            {q.modes.map((m) => {
              const Icon = modeIcons[m.value as keyof typeof modeIcons];
              const active = mode === m.value;
              return (
                <label key={m.value} className={`cursor-pointer rounded-md border p-4 transition-colors ${active ? "border-brand bg-brand-soft" : "border-line hover:border-primary-300"}`}>
                  <input type="radio" name="mode" value={m.value} checked={active} onChange={() => setMode(m.value)} className="sr-only" />
                  <Icon className={`h-6 w-6 ${active ? "text-brand" : "text-gray-500"}`} aria-hidden />
                  <span className="mt-2 block font-semibold text-primary-900">{m.label}</span>
                  <span className="block text-xs text-ink-muted">{m.hint}</span>
                </label>
              );
            })}
          </div>
        </fieldset>
      </div>

      {/* Step 2: cargo */}
      <div data-step="1" hidden={step !== 1} className="grid gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor="q-type" className={labelClass}>{f.cargoType} *</label>
          <select id="q-type" required className={inputClass}>
            {q.cargoTypes.map((c) => <option key={c}>{c}</option>)}
          </select>
        </div>
        <div>
          <label htmlFor="q-pk" className={labelClass}>{f.packages} *</label>
          <input id="q-pk" type="number" min={1} required className={inputClass} />
        </div>
        <div>
          <label htmlFor="q-wt" className={labelClass}>{f.weight} *</label>
          <input id="q-wt" type="number" min={1} required className={inputClass} />
        </div>
        <div>
          <label htmlFor="q-vol" className={labelClass}>{f.volume}</label>
          <input id="q-vol" type="number" min={0} step="0.01" className={inputClass} />
        </div>
        <div>
          <label htmlFor="q-inc" className={labelClass}>{f.incoterm}</label>
          <select id="q-inc" className={inputClass} defaultValue="">
            <option value="">{f.notSure}</option>
            {incoterms.map((c) => <option key={c}>{c}</option>)}
          </select>
        </div>
        <div>
          <label htmlFor="q-date" className={labelClass}>{f.readyDate}</label>
          <input id="q-date" type="date" className={inputClass} />
        </div>
      </div>

      {/* Step 3: contact */}
      <div data-step="2" hidden={step !== 2} className="grid gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor="q-name" className={labelClass}>{f.name} *</label>
          <input id="q-name" required autoComplete="name" className={inputClass} />
        </div>
        <div>
          <label htmlFor="q-co" className={labelClass}>{f.company}</label>
          <input id="q-co" autoComplete="organization" className={inputClass} />
        </div>
        <div>
          <label htmlFor="q-email" className={labelClass}>{f.email} *</label>
          <input id="q-email" type="email" required autoComplete="email" dir="ltr" className={inputClass} />
        </div>
        <div>
          <label htmlFor="q-phone" className={labelClass}>{f.phone} *</label>
          <input id="q-phone" type="tel" required autoComplete="tel" dir="ltr" className={inputClass} />
        </div>
        <div className="sm:col-span-2">
          <label htmlFor="q-notes" className={labelClass}>{f.notes}</label>
          <textarea id="q-notes" rows={4} className={inputClass} />
        </div>
      </div>

      {error && <p className="mt-5 text-sm font-semibold text-[#B42318]" role="alert">{q.required}</p>}

      <div className="mt-8 flex justify-between gap-3 border-t border-line pt-6">
        {step > 0 ? (
          <button type="button" onClick={() => setStep((s) => s - 1)} className="rounded-md border border-line-strong px-5 py-3 font-semibold text-gray-700 hover:bg-gray-0">
            {q.back}
          </button>
        ) : <span />}
        {step < q.steps.length - 1 ? (
          <button type="button" onClick={next} className="inline-flex items-center gap-2 rounded-md bg-brand px-6 py-3 font-semibold text-white hover:bg-brand-hover">
            {q.next} <Arrow />
          </button>
        ) : (
          <button type="submit" className="rounded-md bg-accent px-6 py-3 font-semibold text-on-accent hover:bg-gold-400">{q.submit}</button>
        )}
      </div>
    </form>
  );
}
