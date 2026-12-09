import type { Metadata } from "next";
import { Clock, Mail, MapPin, MessageCircle, Phone } from "lucide-react";
import { getDict } from "@/lib/i18n";
import { Container, PageHero } from "@/components/ui";
import { ContactForm } from "@/components/ContactForm";

export async function generateMetadata({ params }: { params: Promise<{ lang: string }> }): Promise<Metadata> {
  const { lang } = await params;
  return { title: getDict(lang).nav.contact };
}

export default async function ContactPage({ params }: { params: Promise<{ lang: string }> }) {
  const { lang } = await params;
  const t = getDict(lang);
  const c = t.contact;

  return (
    <>
      <PageHero title={c.title} lead={c.lead} />
      <section className="py-16 md:py-20">
        <Container className="grid gap-10 lg:grid-cols-[1fr_1.2fr]">
          <div className="space-y-6">
            {t.network.hubs.map((hub, i) => (
              <div key={hub.city} className="rounded-lg border border-line p-6">
                <h2 className="text-xl font-bold text-primary-900">{hub.city}, {hub.country}</h2>
                <p className="mt-1 text-sm text-ink-muted">{hub.role}</p>
                <ul className="mt-4 space-y-2.5 text-gray-700">
                  <li className="flex gap-2.5"><MapPin className="mt-0.5 h-5 w-5 shrink-0 text-brand" aria-hidden />{hub.address}</li>
                  <li className="flex gap-2.5"><Phone className="mt-0.5 h-5 w-5 shrink-0 text-brand" aria-hidden /><span dir="ltr">{i === 0 ? c.phone : c.phoneDubai}</span></li>
                </ul>
              </div>
            ))}
            <div className="rounded-lg bg-surface-raised p-6">
              <ul className="space-y-3 text-gray-700">
                <li className="flex gap-2.5"><Mail className="mt-0.5 h-5 w-5 shrink-0 text-brand" aria-hidden /><span dir="ltr">{c.email}</span></li>
                <li className="flex gap-2.5"><Clock className="mt-0.5 h-5 w-5 shrink-0 text-brand" aria-hidden /><span><strong className="text-primary-900">{c.hoursTitle}:</strong> {c.hours}</span></li>
              </ul>
              <a href="https://wa.me/96500000000" target="_blank" rel="noopener noreferrer" className="mt-5 inline-flex items-center gap-2 rounded-md bg-[#25D366] px-5 py-3 font-semibold text-white hover:brightness-95">
                <MessageCircle className="h-5 w-5" aria-hidden /> {t.common.whatsapp}
              </a>
            </div>
          </div>

          <div className="space-y-6">
            <ContactForm t={t} />
            <div className="overflow-hidden rounded-lg border border-line">
              <iframe
                title="Map"
                src="https://www.google.com/maps?q=Shuwaikh+Industrial+Area,+Kuwait&output=embed"
                className="h-72 w-full"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
          </div>
        </Container>
      </section>
    </>
  );
}
