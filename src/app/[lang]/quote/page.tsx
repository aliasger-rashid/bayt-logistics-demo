import type { Metadata } from "next";
import { Clock, ShieldCheck, Users } from "lucide-react";
import { getDict } from "@/lib/i18n";
import { Container, PageHero } from "@/components/ui";
import { QuoteForm } from "@/components/QuoteForm";

export async function generateMetadata({ params }: { params: Promise<{ lang: string }> }): Promise<Metadata> {
  const { lang } = await params;
  return { title: getDict(lang).quote.title };
}

export default async function QuotePage({ params }: { params: Promise<{ lang: string }> }) {
  const { lang } = await params;
  const t = getDict(lang);
  const perks = [
    { Icon: Clock, text: t.home.why[2].title },
    { Icon: Users, text: t.home.why[3].title },
    { Icon: ShieldCheck, text: t.services.items[3].title },
  ];

  return (
    <>
      <PageHero title={t.quote.title} lead={t.quote.lead} image="/images/sea.jpg" />
      <section className="bg-surface-raised py-14 md:py-20">
        <Container className="grid gap-10 lg:grid-cols-[1fr_300px]">
          <QuoteForm t={t} />
          <aside className="space-y-4">
            {perks.map(({ Icon, text }) => (
              <div key={text} className="flex items-center gap-3 rounded-md border border-line bg-white p-4 font-semibold text-primary-900">
                <Icon className="h-6 w-6 shrink-0 text-brand" aria-hidden /> {text}
              </div>
            ))}
          </aside>
        </Container>
      </section>
    </>
  );
}
