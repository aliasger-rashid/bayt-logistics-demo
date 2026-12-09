import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Anchor, Plane, Truck, ShieldCheck, Warehouse, PackageCheck, type LucideIcon } from "lucide-react";
import type { ReactNode } from "react";

export const serviceIcons: Record<string, LucideIcon> = {
  "sea-freight": Anchor,
  "air-freight": Plane,
  "land-freight": Truck,
  "customs-clearance": ShieldCheck,
  warehousing: Warehouse,
  "door-to-door": PackageCheck,
};

export function Container({ children, className = "" }: { children: ReactNode; className?: string }) {
  return <div className={`mx-auto max-w-7xl px-4 md:px-6 ${className}`}>{children}</div>;
}

export function SectionHeading({ eyebrow, title, lead, center = false, invert = false }: { eyebrow?: string; title: string; lead?: string; center?: boolean; invert?: boolean }) {
  return (
    <div className={`max-w-2xl ${center ? "mx-auto text-center" : ""}`}>
      {eyebrow && <p className={`mb-3 text-sm font-semibold uppercase tracking-wider ${invert ? "text-gold-200" : "text-accent-text"}`}>{eyebrow}</p>}
      <h2 className={`text-[28px] font-bold leading-tight md:text-4xl ${invert ? "text-white" : "text-primary-900"}`}>{title}</h2>
      {lead && <p className={`mt-4 font-[family-name:var(--font-body)] text-lg leading-relaxed ${invert ? "text-primary-100" : "text-ink-muted"}`}>{lead}</p>}
    </div>
  );
}

export function ButtonLink({ href, children, variant = "primary", className = "" }: { href: string; children: ReactNode; variant?: "primary" | "secondary" | "light" | "accent"; className?: string }) {
  const styles = {
    primary: "bg-brand text-white hover:bg-brand-hover",
    secondary: "border border-brand text-brand hover:bg-brand-soft",
    light: "border border-white/40 text-white hover:bg-white/10",
    accent: "bg-accent text-on-accent hover:bg-gold-400",
  }[variant];
  return (
    <Link href={href} className={`inline-flex items-center justify-center gap-2 rounded-md px-5 py-3 text-[15px] font-semibold transition-colors ${styles} ${className}`}>
      {children}
    </Link>
  );
}

export function Arrow({ className = "h-4 w-4" }: { className?: string }) {
  return <ArrowRight className={`${className} rtl:rotate-180`} aria-hidden />;
}

/** Inner-page hero band: indigo with an optional photo behind it */
export function PageHero({ title, lead, image, children }: { title: string; lead?: string; image?: string; children?: ReactNode }) {
  return (
    <section className="relative overflow-hidden bg-brand-strong">
      {image && (
        <>
          <Image src={image} alt="" fill priority sizes="100vw" className="object-cover opacity-30" />
          <div className="absolute inset-0 bg-gradient-to-r from-brand-strong via-brand-strong/85 to-brand-strong/40 rtl:bg-gradient-to-l" />
        </>
      )}
      <Container className="relative py-16 md:py-24">
        <h1 className="max-w-3xl text-4xl font-bold leading-tight text-white md:text-5xl">{title}</h1>
        {lead && <p className="mt-5 max-w-2xl font-[family-name:var(--font-body)] text-lg leading-relaxed text-primary-100 md:text-xl">{lead}</p>}
        {children}
      </Container>
    </section>
  );
}

export function CtaBand({ title, text, primary, secondary }: { title: string; text: string; primary: { href: string; label: string }; secondary?: { href: string; label: string } }) {
  return (
    <section className="py-16 md:py-20">
      <Container>
        <div className="relative overflow-hidden rounded-lg bg-brand px-6 py-12 md:px-14 md:py-16">
          <div className="bg-dots absolute inset-0 opacity-60" aria-hidden />
          <div className="relative flex flex-col items-start justify-between gap-8 md:flex-row md:items-center">
            <div className="max-w-xl">
              <h2 className="text-3xl font-bold text-white md:text-4xl">{title}</h2>
              <p className="mt-3 text-lg text-primary-100">{text}</p>
            </div>
            <div className="flex flex-wrap gap-3">
              <ButtonLink href={primary.href} variant="accent">{primary.label} <Arrow /></ButtonLink>
              {secondary && <ButtonLink href={secondary.href} variant="light">{secondary.label}</ButtonLink>}
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}

export const inputClass =
  "w-full rounded-sm border border-line-strong bg-white px-3.5 py-2.5 text-[15px] text-ink placeholder:text-gray-400 focus:border-brand focus:outline-2 focus:outline-offset-0 focus:outline-focus";
export const labelClass = "mb-1.5 block text-sm font-semibold text-gray-700";
