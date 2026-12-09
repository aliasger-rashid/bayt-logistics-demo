import type { Metadata } from "next";
import { ChevronDown } from "lucide-react";
import { getDict, href } from "@/lib/i18n";
import { Container, CtaBand, PageHero } from "@/components/ui";

export async function generateMetadata({ params }: { params: Promise<{ lang: string }> }): Promise<Metadata> {
  const { lang } = await params;
  return { title: getDict(lang).nav.faq };
}

export default async function FaqPage({ params }: { params: Promise<{ lang: string }> }) {
  const { lang } = await params;
  const t = getDict(lang);

  return (
    <>
      <PageHero title={t.faq.title} lead={t.faq.lead} />
      <section className="py-16 md:py-20">
        <Container className="max-w-3xl">
          <div className="divide-y divide-line rounded-lg border border-line">
            {t.faq.items.map((item, i) => (
              <details key={item.q} className="group p-6" open={i === 0}>
                <summary className="flex cursor-pointer list-none items-center justify-between gap-4 text-lg font-semibold text-primary-900 [&::-webkit-details-marker]:hidden">
                  {item.q}
                  <ChevronDown className="h-5 w-5 shrink-0 text-brand transition-transform group-open:rotate-180" aria-hidden />
                </summary>
                <p className="mt-3 leading-relaxed text-ink-muted">{item.a}</p>
              </details>
            ))}
          </div>
        </Container>
      </section>
      <CtaBand title={t.home.ctaTitle} text={t.home.ctaText} primary={{ href: href(lang, "/quote"), label: t.common.getQuote }} secondary={{ href: href(lang, "/contact"), label: t.common.contactUs }} />
    </>
  );
}
