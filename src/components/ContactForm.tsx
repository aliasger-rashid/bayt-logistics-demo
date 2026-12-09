"use client";

import { useState } from "react";
import { CheckCircle2 } from "lucide-react";
import type { Dict } from "@/lib/i18n";
import { inputClass, labelClass } from "./ui";

// Demo only: submitting shows a confirmation and sends nothing.
export function ContactForm({ t }: { t: Dict }) {
  const c = t.contact;
  const [sent, setSent] = useState(false);

  if (sent) {
    return (
      <div className="flex items-start gap-3 rounded-lg border border-line bg-brand-soft p-6 text-primary-900">
        <CheckCircle2 className="h-6 w-6 shrink-0 text-brand" aria-hidden />
        <p>{c.sent}</p>
      </div>
    );
  }

  return (
    <form
      onSubmit={(e) => {
        e.preventDefault();
        setSent(true);
      }}
      className="rounded-lg border border-line p-6 md:p-8"
    >
      <h2 className="text-2xl font-bold text-primary-900">{c.formTitle}</h2>
      <div className="mt-6 grid gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor="c-name" className={labelClass}>{c.name}</label>
          <input id="c-name" required className={inputClass} />
        </div>
        <div>
          <label htmlFor="c-email" className={labelClass}>{c.email_label}</label>
          <input id="c-email" type="email" required className={inputClass} dir="ltr" />
        </div>
        <div className="sm:col-span-2">
          <label htmlFor="c-msg" className={labelClass}>{c.message}</label>
          <textarea id="c-msg" rows={5} required className={inputClass} />
        </div>
      </div>
      <button className="mt-6 rounded-md bg-brand px-6 py-3 font-semibold text-white hover:bg-brand-hover">{c.send}</button>
    </form>
  );
}
