import type { Metadata } from "next";
import { getDict, href } from "@/lib/i18n";
import { Container, CtaBand, PageHero } from "@/components/ui";
import { CbmCalculator } from "@/components/CbmCalculator";

export async function generateMetadata({ params }: { params: Promise<{ lang: string }> }): Promise<Metadata> {
  const { lang } = await params;
  return { title: getDict(lang).tools.title };
}

export default async function ToolsPage({ params }: { params: Promise<{ lang: string }> }) {
  const { lang } = await params;
  const t = getDict(lang);
  const tools = t.tools;

  return (
    <>
      <PageHero title={tools.title} lead={tools.lead} image="/images/door.jpg" />

      <section id="cbm" className="bg-surface-raised py-14 md:py-20">
        <Container>
          <h2 className="text-3xl font-bold text-primary-900">{tools.cbm.title}</h2>
          <p className="mt-3 max-w-2xl text-lg text-ink-muted">{tools.cbm.lead}</p>
          <div className="mt-8">
            <CbmCalculator t={t} />
          </div>
        </Container>
      </section>

      <section id="containers" className="py-14 md:py-20">
        <Container>
          <h2 className="text-3xl font-bold text-primary-900">{tools.containers.title}</h2>
          <div className="mt-8 overflow-x-auto rounded-lg border border-line">
            <table className="w-full min-w-[560px] text-start text-[15px]">
              <thead className="bg-surface-raised">
                <tr>
                  {tools.containers.headers.map((h) => (
                    <th key={h} scope="col" className="px-5 py-3.5 text-start font-semibold text-primary-900">{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody className="divide-y divide-line">
                {tools.containers.rows.map((row) => (
                  <tr key={row[0]}>
                    {row.map((cell, i) => (
                      <td key={i} className={`px-5 py-4 ${i === 0 ? "font-semibold text-primary-900" : "text-gray-700"}`}>{cell}</td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </Container>
      </section>

      <section id="incoterms" className="bg-surface-raised py-14 md:py-20">
        <Container>
          <h2 className="text-3xl font-bold text-primary-900">{tools.incoterms.title}</h2>
          <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
            {tools.incoterms.items.map((i) => (
              <div key={i.code} className={`rounded-md border p-5 ${i.code === "DDP" ? "border-brand bg-brand-soft" : "border-line bg-white"}`}>
                <p className="font-heading text-2xl font-bold text-brand">{i.code}</p>
                <p className="mt-1 text-sm font-semibold text-primary-900">{i.name}</p>
                <p className="mt-3 text-sm leading-relaxed text-ink-muted">{i.text}</p>
              </div>
            ))}
          </div>
        </Container>
      </section>

      <CtaBand title={t.home.ctaTitle} text={t.home.ctaText} primary={{ href: href(lang, "/quote"), label: t.common.getQuote }} />
    </>
  );
}
