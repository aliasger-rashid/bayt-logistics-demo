import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { WhatsAppButton } from "@/components/WhatsAppButton";
import { dirOf, getDict, isLocale, locales } from "@/lib/i18n";

export const dynamicParams = false;

export function generateStaticParams() {
  return locales.map((lang) => ({ lang }));
}

export async function generateMetadata({ params }: { params: Promise<{ lang: string }> }): Promise<Metadata> {
  const { lang } = await params;
  const t = getDict(lang);
  return {
    title: { default: t.meta.title, template: `%s · ${t.brand.name}` },
    description: t.meta.description,
    alternates: { languages: { en: "/en/", ar: "/ar/" } },
  };
}

export default async function LangLayout({ children, params }: { children: React.ReactNode; params: Promise<{ lang: string }> }) {
  const { lang } = await params;
  if (!isLocale(lang)) notFound();
  const t = getDict(lang);
  const dir = dirOf(lang);

  return (
    <div lang={lang} dir={dir} className={lang === "ar" ? "font-[family-name:var(--font-arabic)]" : ""}>
      {/* Keep <html lang/dir> in sync for screen readers and browser UI */}
      <script dangerouslySetInnerHTML={{ __html: `document.documentElement.lang='${lang}';document.documentElement.dir='${dir}';` }} />
      <Header lang={lang} t={t} />
      <main>{children}</main>
      <Footer lang={lang} t={t} />
      <WhatsAppButton label={t.common.whatsapp} />
    </div>
  );
}
