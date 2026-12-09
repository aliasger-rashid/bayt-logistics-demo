import type { Metadata } from "next";
import { Suspense } from "react";
import { getDict } from "@/lib/i18n";
import { Container, PageHero } from "@/components/ui";
import { Tracker } from "@/components/Tracker";

export async function generateMetadata({ params }: { params: Promise<{ lang: string }> }): Promise<Metadata> {
  const { lang } = await params;
  return { title: getDict(lang).track.title };
}

export default async function TrackPage({ params }: { params: Promise<{ lang: string }> }) {
  const { lang } = await params;
  const t = getDict(lang);

  return (
    <>
      <PageHero title={t.track.title} lead={t.track.lead} image="/images/network.jpg" />
      <section className="min-h-[50vh] bg-surface-raised py-14 md:py-20">
        <Container className="max-w-4xl">
          <Suspense>
            <Tracker t={t} />
          </Suspense>
        </Container>
      </section>
    </>
  );
}
