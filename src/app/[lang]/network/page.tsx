import Image from "next/image";
import type { Metadata } from "next";
import { Building2, MapPin } from "lucide-react";
import { getDict, href } from "@/lib/i18n";
import { Container, CtaBand, PageHero } from "@/components/ui";
import { RouteMap } from "@/components/RouteMap";

export async function generateMetadata({ params }: { params: Promise<{ lang: string }> }): Promise<Metadata> {
  const { lang } = await params;
  return { title: getDict(lang).nav.network };
}

export default async function NetworkPage({ params }: { params: Promise<{ lang: string }> }) {
  const { lang } = await params;
  const t = getDict(lang);
  const n = t.network;
  const hubImages = ["/images/kuwait.jpg", "/images/dubai.jpg"];

  return (
    <>
      <PageHero title={n.title} lead={n.lead} />
      <section className="bg-brand-strong pb-16">
        <Container>
          <RouteMap labels={n.mapPlaces} title={n.mapLabel} />
        </Container>
      </section>

      <section className="py-16 md:py-20">
        <Container>
          <h2 className="text-3xl font-bold text-primary-900">{n.hubsTitle}</h2>
          <div className="mt-8 grid gap-6 md:grid-cols-2">
            {n.hubs.map((hub, i) => (
              <article key={hub.city} className="overflow-hidden rounded-lg border border-line bg-white">
                <div className="relative h-56">
                  <Image src={hubImages[i]} alt="" fill sizes="(min-width:768px) 50vw, 100vw" className="object-cover" />
                </div>
                <div className="p-6">
                  <p className="text-sm font-semibold text-accent-text">{hub.country}</p>
                  <h3 className="mt-1 text-2xl font-bold text-primary-900">{hub.city}</h3>
                  <p className="mt-3 flex gap-2 text-gray-700"><Building2 className="mt-0.5 h-5 w-5 shrink-0 text-brand" aria-hidden />{hub.role}</p>
                  <p className="mt-2 flex gap-2 text-ink-muted"><MapPin className="mt-0.5 h-5 w-5 shrink-0 text-brand" aria-hidden />{hub.address}</p>
                </div>
              </article>
            ))}
          </div>

          <div className="mt-16 grid gap-10 md:grid-cols-2">
            <div>
              <h2 className="text-2xl font-bold text-primary-900">{n.originsTitle}</h2>
              <ul className="mt-6 flex flex-wrap gap-2.5">
                {n.origins.map((o) => (
                  <li key={o} className="rounded-sm border border-line bg-surface-raised px-3.5 py-2 text-[15px] text-gray-700">{o}</li>
                ))}
              </ul>
            </div>
            <div>
              <h2 className="text-2xl font-bold text-primary-900">{n.countriesTitle}</h2>
              <ul className="mt-6 flex flex-wrap gap-2.5">
                {n.countries.map((c) => (
                  <li key={c} className="rounded-sm bg-brand-soft px-3.5 py-2 text-[15px] font-semibold text-brand">{c}</li>
                ))}
              </ul>
            </div>
          </div>
        </Container>
      </section>

      <CtaBand title={t.home.ctaTitle} text={t.home.ctaText} primary={{ href: href(lang, "/quote"), label: t.common.getQuote }} />
    </>
  );
}
