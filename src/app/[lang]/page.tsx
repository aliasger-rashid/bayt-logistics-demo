import Image from "next/image";
import Link from "next/link";
import { CheckCircle2, Clock, Quote, Search } from "lucide-react";
import { getDict, href } from "@/lib/i18n";
import { Arrow, ButtonLink, Container, CtaBand, SectionHeading, serviceIcons } from "@/components/ui";
import { RouteMap } from "@/components/RouteMap";
import { ClientLogos } from "@/components/ClientLogos";

export default async function HomePage({ params }: { params: Promise<{ lang: string }> }) {
  const { lang } = await params;
  const t = getDict(lang);
  const h = t.home;

  return (
    <>
      {/* Hero */}
      <section className="relative isolate overflow-hidden bg-brand-strong">
        <Image src="/images/hero-port.jpg" alt="" fill priority sizes="100vw" className="-z-10 object-cover" />
        <div className="absolute inset-0 -z-10 bg-gradient-to-r from-brand-strong via-brand-strong/85 to-brand-strong/30 rtl:bg-gradient-to-l" />
        <Container className="py-20 md:py-32">
          <p className="inline-flex items-center gap-2 rounded-sm bg-accent px-3 py-1.5 text-sm font-semibold text-on-accent">{h.eyebrow}</p>
          <h1 className="mt-6 max-w-3xl text-[40px] font-bold leading-[1.12] text-white md:text-6xl lg:text-[64px]">{h.title}</h1>
          <p className="mt-6 max-w-2xl font-[family-name:var(--font-body)] text-lg leading-relaxed text-primary-100 md:text-xl">{h.lead}</p>
          <div className="mt-8 flex flex-wrap gap-3">
            <ButtonLink href={href(lang, "/quote")} variant="accent">{t.common.getQuote} <Arrow /></ButtonLink>
            <ButtonLink href={href(lang, "/services")} variant="light">{t.common.allServices}</ButtonLink>
          </div>

          <form action={href(lang, "/track")} method="get" className="mt-10 flex max-w-xl overflow-hidden rounded-md bg-white p-1.5 shadow-xl">
            <label htmlFor="hero-track" className="sr-only">{t.common.trackShipment}</label>
            <Search className="mx-3 my-auto h-5 w-5 shrink-0 text-gray-400" aria-hidden />
            <input id="hero-track" name="id" dir="ltr" placeholder={h.trackPlaceholder} className="min-w-0 flex-1 bg-transparent py-2.5 text-[15px] text-ink outline-none placeholder:text-gray-400 rtl:text-right" />
            <button className="rounded-sm bg-brand px-5 text-sm font-semibold text-white hover:bg-brand-hover">{h.trackButton}</button>
          </form>
        </Container>
      </section>

      {/* Stats */}
      <section className="border-b border-line bg-white">
        <Container className="grid grid-cols-2 gap-y-8 py-10 md:grid-cols-4">
          {h.stats.map((s) => (
            <div key={s.label} className="text-center">
              <div className="font-heading text-3xl font-bold text-brand md:text-4xl" dir="ltr">{s.value}</div>
              <div className="mt-1 text-sm text-ink-muted">{s.label}</div>
            </div>
          ))}
        </Container>
      </section>

      {/* Services */}
      <section className="bg-surface-raised py-20">
        <Container>
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <SectionHeading eyebrow={t.nav.services} title={h.servicesTitle} lead={h.servicesLead} />
            <Link href={href(lang, "/services")} className="inline-flex items-center gap-2 font-semibold text-brand hover:underline">
              {t.common.allServices} <Arrow />
            </Link>
          </div>
          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {t.services.items.map((s) => {
              const Icon = serviceIcons[s.slug];
              return (
                <Link key={s.slug} href={href(lang, `/services/${s.slug}`)} className="group overflow-hidden rounded-md border border-line bg-white transition-shadow hover:shadow-[0_12px_32px_rgba(14,9,75,0.10)]">
                  <div className="relative h-44 overflow-hidden">
                    <Image src={s.image} alt="" fill sizes="(min-width:1024px) 33vw, (min-width:640px) 50vw, 100vw" className="object-cover transition-transform duration-500 group-hover:scale-105" />
                  </div>
                  <div className="p-6">
                    <div className="-mt-12 mb-4 flex h-12 w-12 items-center justify-center rounded-md bg-brand text-white shadow-md relative">
                      <Icon className="h-6 w-6" aria-hidden />
                    </div>
                    <h3 className="text-xl font-bold text-primary-900">{s.title}</h3>
                    <p className="mt-2 text-[15px] leading-relaxed text-ink-muted">{s.short}</p>
                    <span className="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-brand">{t.common.learnMore} <Arrow /></span>
                  </div>
                </Link>
              );
            })}
          </div>
        </Container>
      </section>

      {/* Routes + map */}
      <section className="relative overflow-hidden bg-brand-strong py-20">
        <Container>
          <SectionHeading eyebrow={t.nav.network} title={h.routesTitle} lead={h.routesLead} invert />
          <div className="mt-10 grid items-center gap-10 lg:grid-cols-[1.5fr_1fr]">
            <RouteMap labels={t.network.mapPlaces} title={t.network.mapLabel} />
            <ul className="space-y-3">
              {h.routes.map((r) => (
                <li key={r.from + r.to} className="rounded-md border border-white/10 bg-white/5 p-4">
                  <div className="flex items-center justify-between gap-3">
                    <span className="rounded-sm bg-primary-600 px-2 py-0.5 text-xs font-semibold text-primary-50">{r.mode}</span>
                    <span className="flex items-center gap-1.5 text-sm text-primary-100"><Clock className="h-4 w-4" aria-hidden />{r.time}</span>
                  </div>
                  <div className="mt-2 flex items-center gap-2 font-semibold text-white">
                    <span>{r.from}</span><Arrow className="h-4 w-4 text-gold-300" /><span>{r.to}</span>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </Container>
      </section>

      {/* Why us */}
      <section className="py-20">
        <Container className="grid items-center gap-12 lg:grid-cols-2">
          <div className="relative h-80 overflow-hidden rounded-lg md:h-[460px]">
            <Image src="/images/warehouse.jpg" alt="" fill sizes="(min-width:1024px) 50vw, 100vw" className="object-cover" />
          </div>
          <div>
            <SectionHeading title={h.whyTitle} />
            <ul className="mt-8 space-y-6">
              {h.why.map((w) => (
                <li key={w.title} className="flex gap-4">
                  <CheckCircle2 className="mt-0.5 h-6 w-6 shrink-0 text-brand" aria-hidden />
                  <div>
                    <h3 className="text-lg font-bold text-primary-900">{w.title}</h3>
                    <p className="mt-1 text-ink-muted">{w.text}</p>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </Container>
      </section>

      {/* How it works */}
      <section className="bg-surface-raised py-20">
        <Container>
          <SectionHeading title={h.howTitle} center />
          <ol className="mt-12 grid gap-6 md:grid-cols-4">
            {h.how.map((step, i) => (
              <li key={step.title} className="relative rounded-md border border-line bg-white p-6">
                <span className="font-heading text-4xl font-bold text-primary-100">0{i + 1}</span>
                <h3 className="mt-3 text-lg font-bold text-primary-900">{step.title}</h3>
                <p className="mt-2 text-[15px] text-ink-muted">{step.text}</p>
              </li>
            ))}
          </ol>
        </Container>
      </section>

      {/* Clients + testimonials */}
      <section className="py-20">
        <Container>
          <p className="text-center text-sm font-semibold uppercase tracking-wider text-ink-muted">{h.clientsTitle}</p>
          <ClientLogos />
          <h2 className="mt-20 text-center text-[28px] font-bold text-primary-900 md:text-4xl">{h.testimonialsTitle}</h2>
          <div className="mt-10 grid gap-6 md:grid-cols-3">
            {h.testimonials.map((q) => (
              <figure key={q.name} className="flex flex-col rounded-md border border-line bg-white p-7">
                <Quote className="h-8 w-8 text-primary-200 rtl:-scale-x-100" aria-hidden />
                <blockquote className="mt-4 flex-1 text-[15px] leading-relaxed text-gray-700">{q.quote}</blockquote>
                <figcaption className="mt-6 flex items-center gap-3 border-t border-line pt-5">
                  <span className="flex h-10 w-10 items-center justify-center rounded-full bg-brand-soft font-bold text-brand">{q.name.charAt(0)}</span>
                  <span>
                    <span className="block font-semibold text-primary-900">{q.name}</span>
                    <span className="block text-sm text-ink-muted">{q.role}</span>
                  </span>
                </figcaption>
              </figure>
            ))}
          </div>
        </Container>
      </section>

      <CtaBand
        title={h.ctaTitle}
        text={h.ctaText}
        primary={{ href: href(lang, "/quote"), label: t.common.getQuote }}
        secondary={{ href: href(lang, "/contact"), label: t.common.contactUs }}
      />
    </>
  );
}
