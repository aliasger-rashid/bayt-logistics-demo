import Link from "next/link";
import { Mail, MapPin, Phone } from "lucide-react";
import { Logo } from "./Logo";
import { href, type Dict } from "@/lib/i18n";

export function Footer({ lang, t }: { lang: string; t: Dict }) {
  const year = new Date().getFullYear();
  return (
    <footer className="bg-brand-strong text-primary-100">
      <div className="mx-auto grid max-w-7xl gap-10 px-4 py-14 md:grid-cols-2 md:px-6 lg:grid-cols-[1.4fr_1fr_1fr_1.2fr]">
        <div>
          <Logo name={t.brand.name} tagline={t.brand.tagline} inverse />
          <p className="mt-4 max-w-sm text-sm leading-relaxed text-primary-100/85">{t.footer.about}</p>
        </div>

        <div>
          <h2 className="text-sm font-bold tracking-wide text-white">{t.footer.servicesTitle}</h2>
          <ul className="mt-4 space-y-2.5 text-sm">
            {t.services.items.map((s) => (
              <li key={s.slug}>
                <Link href={href(lang, `/services/${s.slug}`)} className="hover:text-white">{s.title}</Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h2 className="text-sm font-bold tracking-wide text-white">{t.footer.company}</h2>
          <ul className="mt-4 space-y-2.5 text-sm">
            {[
              ["/about", t.nav.about],
              ["/network", t.nav.network],
              ["/tools", t.nav.tools],
              ["/track", t.nav.track],
              ["/faq", t.nav.faq],
              ["/quote", t.nav.quote],
            ].map(([p, label]) => (
              <li key={p}>
                <Link href={href(lang, p)} className="hover:text-white">{label}</Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h2 className="text-sm font-bold tracking-wide text-white">{t.nav.contact}</h2>
          <ul className="mt-4 space-y-3 text-sm">
            {t.network.hubs.map((h) => (
              <li key={h.city} className="flex gap-2.5">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-gold-300" aria-hidden />
                <span>{h.address}</span>
              </li>
            ))}
            <li className="flex gap-2.5">
              <Phone className="mt-0.5 h-4 w-4 shrink-0 text-gold-300" aria-hidden />
              <span dir="ltr">{t.contact.phone}</span>
            </li>
            <li className="flex gap-2.5">
              <Mail className="mt-0.5 h-4 w-4 shrink-0 text-gold-300" aria-hidden />
              <span dir="ltr">{t.contact.email}</span>
            </li>
          </ul>
        </div>
      </div>
      <div className="border-t border-white/10">
        <div className="mx-auto flex max-w-7xl flex-col gap-2 px-4 py-5 text-xs text-primary-100/70 md:flex-row md:justify-between md:px-6">
          <span>© {year} {t.brand.name}. {t.footer.rights}</span>
          <span>{t.common.demoNote}</span>
        </div>
      </div>
    </footer>
  );
}
