import Image from "next/image";
import type { Metadata } from "next";
import { BadgeCheck } from "lucide-react";
import { getDict, href } from "@/lib/i18n";
import { Container, CtaBand, PageHero } from "@/components/ui";

export async function generateMetadata({ params }: { params: Promise<{ lang: string }> }): Promise<Metadata> {
  const { lang } = await params;
  return { title: getDict(lang).nav.about };
}

export default async function AboutPage({ params }: { params: Promise<{ lang: string }> }) {
  const { lang } = await params;
  const t = getDict(lang);
  const a = t.about;

  return (
    <>
      <PageHero title={a.title} lead={a.lead} image="/images/about.jpg" />

      <section className="py-16 md:py-20">
        <Container className="grid items-center gap-12 lg:grid-cols-2">
          <div>
            <h2 className="text-3xl font-bold text-primary-900">{a.storyTitle}</h2>
            {a.story.map((p) => (
              <p key={p.slice(0, 20)} className="mt-5 text-lg leading-relaxed text-gray-700">{p}</p>
            ))}
            <dl className="mt-8 grid grid-cols-2 gap-6">
              {t.home.stats.map((s) => (
                <div key={s.label} className="border-s-4 border-accent ps-4">
                  <dt className="text-sm text-ink-muted">{s.label}</dt>
                  <dd className="font-heading text-3xl font-bold text-brand" dir="ltr">{s.value}</dd>
                </div>
              ))}
            </dl>
          </div>
          <div className="relative h-80 overflow-hidden rounded-lg md:h-[480px]">
            <Image src="/images/team.jpg" alt="" fill sizes="(min-width:1024px) 50vw, 100vw" className="object-cover" />
          </div>
        </Container>
      </section>

      <section className="bg-surface-raised py-16 md:py-20">
        <Container>
          <h2 className="text-3xl font-bold text-primary-900">{a.valuesTitle}</h2>
          <div className="mt-8 grid gap-6 md:grid-cols-3">
            {a.values.map((v, i) => (
              <div key={v.title} className="rounded-md border border-line bg-white p-7">
                <span className="font-heading text-4xl font-bold text-primary-100">0{i + 1}</span>
                <h3 className="mt-2 text-xl font-bold text-primary-900">{v.title}</h3>
                <p className="mt-2 text-ink-muted">{v.text}</p>
              </div>
            ))}
          </div>
        </Container>
      </section>

      <section className="py-16 md:py-20">
        <Container className="grid gap-14 lg:grid-cols-2">
          <div>
            <h2 className="text-3xl font-bold text-primary-900">{a.certsTitle}</h2>
            <ul className="mt-8 grid gap-4 sm:grid-cols-2">
              {a.certs.map((c) => (
                <li key={c} className="flex items-center gap-3 rounded-md border border-line p-4 font-semibold text-primary-900">
                  <BadgeCheck className="h-6 w-6 shrink-0 text-brand" aria-hidden />{c}
                </li>
              ))}
            </ul>
            <p className="mt-3 text-sm text-ink-muted">{a.certsNote}</p>
          </div>
          <div>
            <h2 className="text-3xl font-bold text-primary-900">{a.teamTitle}</h2>
            <ul className="mt-8 grid gap-4 sm:grid-cols-2">
              {a.team.map((m) => (
                <li key={m.name} className="flex items-center gap-4 rounded-md border border-line p-4">
                  <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-brand text-lg font-bold text-white">
                    {m.name.split(" ").map((w) => w[0]).slice(0, 2).join("")}
                  </span>
                  <span>
                    <span className="block font-semibold text-primary-900">{m.name}</span>
                    <span className="block text-sm text-ink-muted">{m.role}</span>
                  </span>
                </li>
              ))}
            </ul>
          </div>
        </Container>
      </section>

      <CtaBand title={t.home.ctaTitle} text={t.home.ctaText} primary={{ href: href(lang, "/quote"), label: t.common.getQuote }} secondary={{ href: href(lang, "/contact"), label: t.common.contactUs }} />
    </>
  );
}
