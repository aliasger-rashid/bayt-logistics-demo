import Image from "next/image";
import Link from "next/link";
import type { Metadata } from "next";
import { Check } from "lucide-react";
import { getDict, href } from "@/lib/i18n";
import { Arrow, Container, CtaBand, PageHero, serviceIcons } from "@/components/ui";

export async function generateMetadata({ params }: { params: Promise<{ lang: string }> }): Promise<Metadata> {
  const { lang } = await params;
  return { title: getDict(lang).nav.services };
}

export default async function ServicesPage({ params }: { params: Promise<{ lang: string }> }) {
  const { lang } = await params;
  const t = getDict(lang);

  return (
    <>
      <PageHero title={t.services.title} lead={t.services.lead} image="/images/network.jpg" />
      <section className="py-16 md:py-20">
        <Container className="space-y-16 md:space-y-24">
          {t.services.items.map((s, i) => {
            const Icon = serviceIcons[s.slug];
            return (
              <article key={s.slug} id={s.slug} className="grid scroll-mt-28 items-center gap-8 lg:grid-cols-2 lg:gap-14">
                <div className={`relative h-72 overflow-hidden rounded-lg md:h-96 ${i % 2 ? "lg:order-2" : ""}`}>
                  <Image src={s.image} alt="" fill sizes="(min-width:1024px) 50vw, 100vw" className="object-cover" />
                </div>
                <div>
                  <div className="flex h-12 w-12 items-center justify-center rounded-md bg-brand-soft text-brand">
                    <Icon className="h-6 w-6" aria-hidden />
                  </div>
                  <h2 className="mt-5 text-3xl font-bold text-primary-900">{s.title}</h2>
                  <p className="mt-4 text-lg leading-relaxed text-ink-muted">{s.body}</p>
                  <ul className="mt-6 grid gap-3 sm:grid-cols-2">
                    {s.features.map((f) => (
                      <li key={f} className="flex gap-2 text-[15px] text-gray-700">
                        <Check className="mt-0.5 h-5 w-5 shrink-0 text-brand" aria-hidden />{f}
                      </li>
                    ))}
                  </ul>
                  <Link href={href(lang, `/services/${s.slug}`)} className="mt-7 inline-flex items-center gap-2 font-semibold text-brand hover:underline">
                    {t.common.learnMore} <Arrow />
                  </Link>
                </div>
              </article>
            );
          })}
        </Container>
      </section>
      <CtaBand title={t.home.ctaTitle} text={t.home.ctaText} primary={{ href: href(lang, "/quote"), label: t.common.getQuote }} />
    </>
  );
}
