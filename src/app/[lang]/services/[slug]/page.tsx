import Image from "next/image";
import Link from "next/link";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Check } from "lucide-react";
import { en } from "@/content/en";
import { getDict, href, locales } from "@/lib/i18n";
import { Arrow, ButtonLink, Container, CtaBand, PageHero, serviceIcons } from "@/components/ui";

export const dynamicParams = false;

export function generateStaticParams() {
  return locales.flatMap((lang) => en.services.items.map((s) => ({ lang, slug: s.slug })));
}

type Params = Promise<{ lang: string; slug: string }>;

export async function generateMetadata({ params }: { params: Params }): Promise<Metadata> {
  const { lang, slug } = await params;
  const s = getDict(lang).services.items.find((x) => x.slug === slug);
  return { title: s?.title, description: s?.short };
}

export default async function ServiceDetail({ params }: { params: Params }) {
  const { lang, slug } = await params;
  const t = getDict(lang);
  const s = t.services.items.find((x) => x.slug === slug);
  if (!s) notFound();
  const Icon = serviceIcons[s.slug];
  const others = t.services.items.filter((x) => x.slug !== slug);

  return (
    <>
      <PageHero title={s.title} lead={s.short} image={s.image}>
        <div className="mt-8 flex flex-wrap gap-3">
          <ButtonLink href={href(lang, "/quote")} variant="accent">{t.common.getQuote} <Arrow /></ButtonLink>
          <ButtonLink href={href(lang, "/contact")} variant="light">{t.common.contactUs}</ButtonLink>
        </div>
      </PageHero>

      <section className="py-16 md:py-20">
        <Container className="grid gap-12 lg:grid-cols-[1.4fr_1fr]">
          <div>
            <div className="flex h-14 w-14 items-center justify-center rounded-md bg-brand text-white">
              <Icon className="h-7 w-7" aria-hidden />
            </div>
            <p className="mt-6 font-[family-name:var(--font-body)] text-xl leading-relaxed text-gray-700">{s.body}</p>
            <div className="relative mt-10 h-72 overflow-hidden rounded-lg md:h-96">
              <Image src={s.image} alt="" fill sizes="(min-width:1024px) 60vw, 100vw" className="object-cover" />
            </div>
          </div>
          <aside className="h-fit rounded-lg border border-line bg-surface-raised p-7 lg:sticky lg:top-28">
            <h2 className="text-xl font-bold text-primary-900">{t.services.featuresLabel}</h2>
            <ul className="mt-5 space-y-4">
              {s.features.map((f) => (
                <li key={f} className="flex gap-3 text-gray-700">
                  <Check className="mt-0.5 h-5 w-5 shrink-0 text-brand" aria-hidden />{f}
                </li>
              ))}
            </ul>
            <ButtonLink href={href(lang, "/quote")} className="mt-7 w-full">{t.common.getQuote}</ButtonLink>
          </aside>
        </Container>
      </section>

      <section className="bg-surface-raised py-16">
        <Container>
          <h2 className="text-2xl font-bold text-primary-900">{t.services.relatedLabel}</h2>
          <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
            {others.map((o) => {
              const OIcon = serviceIcons[o.slug];
              return (
                <Link key={o.slug} href={href(lang, `/services/${o.slug}`)} className="flex items-center gap-3 rounded-md border border-line bg-white p-4 font-semibold text-primary-900 hover:border-brand">
                  <OIcon className="h-5 w-5 shrink-0 text-brand" aria-hidden />{o.title}
                </Link>
              );
            })}
          </div>
        </Container>
      </section>

      <CtaBand title={t.home.ctaTitle} text={t.home.ctaText} primary={{ href: href(lang, "/quote"), label: t.common.getQuote }} />
    </>
  );
}
