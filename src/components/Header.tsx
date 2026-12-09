"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { Globe, Menu, X } from "lucide-react";
import { Logo } from "./Logo";
import { href, type Dict } from "@/lib/i18n";

export function Header({ lang, t }: { lang: string; t: Dict }) {
  const pathname = usePathname() || `/${lang}/`;
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => setOpen(false), [pathname]);
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const otherLang = lang === "ar" ? "en" : "ar";
  const switchHref = pathname.replace(/^\/(en|ar)(?=\/|$)/, `/${otherLang}`);

  const links = [
    { path: "/services", label: t.nav.services },
    { path: "/network", label: t.nav.network },
    { path: "/tools", label: t.nav.tools },
    { path: "/track", label: t.nav.track },
    { path: "/about", label: t.nav.about },
    { path: "/contact", label: t.nav.contact },
  ];
  const isActive = (path: string) => pathname.startsWith(href(lang, path));

  return (
    <header
      className={`sticky top-0 z-40 border-b bg-white/95 backdrop-blur transition-shadow ${
        scrolled ? "border-line shadow-[0_2px_16px_rgba(14,9,75,0.08)]" : "border-transparent"
      }`}
    >
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-4 px-4 md:h-20 md:px-6">
        <Link href={href(lang)} aria-label={t.brand.name}>
          <Logo name={t.brand.name} tagline={t.brand.tagline} />
        </Link>

        <nav className="hidden items-center gap-1 lg:flex" aria-label="Main">
          {links.map((l) => (
            <Link
              key={l.path}
              href={href(lang, l.path)}
              className={`rounded-md px-3 py-2 text-[15px] transition-colors ${
                isActive(l.path) ? "bg-brand-soft text-brand font-semibold" : "text-gray-700 hover:text-brand"
              }`}
            >
              {l.label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <Link
            href={switchHref}
            hrefLang={otherLang}
            className="hidden items-center gap-1.5 rounded-md px-3 py-2 text-sm text-gray-700 hover:text-brand sm:flex"
          >
            <Globe className="h-4 w-4" aria-hidden />
            <span className={otherLang === "ar" ? "font-[family-name:var(--font-arabic)]" : ""}>{t.nav.language}</span>
          </Link>
          <Link
            href={href(lang, "/quote")}
            className="hidden rounded-md bg-brand px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-brand-hover sm:inline-flex"
          >
            {t.nav.quote}
          </Link>
          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            className="rounded-md p-2 text-primary-900 lg:hidden"
            aria-expanded={open}
            aria-label={open ? t.nav.close : t.nav.menu}
          >
            {open ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>
      </div>

      {open && (
        <div className="border-t border-line bg-white lg:hidden">
          <nav className="mx-auto flex max-w-7xl flex-col px-4 py-3" aria-label="Mobile">
            {links.map((l) => (
              <Link
                key={l.path}
                href={href(lang, l.path)}
                className={`rounded-md px-3 py-3 text-base ${isActive(l.path) ? "bg-brand-soft text-brand font-semibold" : "text-gray-800"}`}
              >
                {l.label}
              </Link>
            ))}
            <div className="mt-3 flex gap-2 border-t border-line pt-3">
              <Link href={switchHref} className="flex flex-1 items-center justify-center gap-1.5 rounded-md border border-line-strong px-3 py-3 text-sm">
                <Globe className="h-4 w-4" aria-hidden /> {t.nav.language}
              </Link>
              <Link href={href(lang, "/quote")} className="flex flex-1 items-center justify-center rounded-md bg-brand px-3 py-3 text-sm font-semibold text-white">
                {t.nav.quote}
              </Link>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
}
