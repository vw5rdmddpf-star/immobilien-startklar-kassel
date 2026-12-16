import Link from "next/link";
import type { ComponentProps, ReactNode } from "react";

type Variant = "primary" | "secondary" | "ghost" | "light";

const base =
  "inline-flex items-center justify-center gap-2 rounded-full px-6 py-3 text-[0.95rem] font-semibold transition-all duration-200 disabled:cursor-not-allowed disabled:opacity-60";
const variants: Record<Variant, string> = {
  primary: "bg-sky-600 text-white shadow-card hover:bg-sky-700 hover:shadow-lift active:translate-y-px",
  secondary: "border border-navy-900/15 bg-white text-navy-900 hover:border-sky-600 hover:text-sky-700",
  ghost: "text-sky-700 hover:bg-sky-50",
  light: "bg-white text-navy-900 hover:bg-sky-50 shadow-card",
};

export function ButtonLink({
  variant = "primary",
  className = "",
  ...props
}: ComponentProps<typeof Link> & { variant?: Variant }) {
  return <Link {...props} className={`${base} ${variants[variant]} ${className}`} />;
}

export function Button({
  variant = "primary",
  className = "",
  ...props
}: ComponentProps<"button"> & { variant?: Variant }) {
  return <button {...props} className={`${base} ${variants[variant]} ${className}`} />;
}

export function Container({ children, className = "" }: { children: ReactNode; className?: string }) {
  return <div className={`mx-auto w-full max-w-6xl px-5 sm:px-8 ${className}`}>{children}</div>;
}

export function Section({
  children,
  className = "",
  id,
  tone = "white",
}: {
  children: ReactNode;
  className?: string;
  id?: string;
  tone?: "white" | "mist" | "navy";
}) {
  const tones = { white: "bg-white", mist: "bg-mist", navy: "bg-navy-900 text-white" };
  return (
    <section id={id} className={`${tones[tone]} py-16 sm:py-24 ${className}`}>
      <Container>{children}</Container>
    </section>
  );
}

export function Eyebrow({ children }: { children: ReactNode }) {
  return (
    <p className="mb-3 text-xs font-bold uppercase tracking-[0.18em] text-sky-600">{children}</p>
  );
}

export function SectionHeader({
  eyebrow,
  title,
  intro,
  center = false,
}: {
  eyebrow?: string;
  title: string;
  intro?: ReactNode;
  center?: boolean;
}) {
  return (
    <div className={`mb-10 max-w-2xl ${center ? "mx-auto text-center" : ""}`}>
      {eyebrow ? <Eyebrow>{eyebrow}</Eyebrow> : null}
      <h2 className="text-3xl font-extrabold sm:text-4xl">{title}</h2>
      {intro ? <p className="mt-4 text-lg text-muted">{intro}</p> : null}
    </div>
  );
}

export function Card({ children, className = "" }: { children: ReactNode; className?: string }) {
  return <div className={`rounded-2xl border border-line bg-white p-6 shadow-card ${className}`}>{children}</div>;
}

export function Badge({ children, tone = "sky" }: { children: ReactNode; tone?: "sky" | "green" | "warn" | "gray" | "red" }) {
  const t = {
    sky: "bg-sky-100 text-sky-700",
    green: "bg-success-100 text-success-700",
    warn: "bg-warn-100 text-warn-600",
    gray: "bg-mist text-muted",
    red: "bg-danger-100 text-danger-600",
  }[tone];
  return <span className={`inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-semibold ${t}`}>{children}</span>;
}

/** Pflichthinweis für alle Berechnungen. */
export function Disclaimer({ children, className = "" }: { children?: ReactNode; className?: string }) {
  return (
    <p className={`rounded-xl border border-line bg-mist px-4 py-3 text-sm text-muted ${className}`} role="note">
      <strong className="text-navy-900">Unverbindliches Beispiel:</strong>{" "}
      {children ??
        "Modellrechnung auf Basis deiner Angaben und konfigurierter Annahmen. Keine Finanzierungszusage, keine Kreditwürdigkeitsprüfung und keine Anlage-, Rechts- oder Steuerberatung."}
    </p>
  );
}

export function PageHero({ eyebrow, title, intro }: { eyebrow?: string; title: string; intro?: ReactNode }) {
  return (
    <div className="relative overflow-hidden bg-navy-900 text-white">
      <div aria-hidden className="pointer-events-none absolute -right-24 -top-24 h-80 w-80 rounded-full bg-sky-600/30 blur-3xl" />
      <Container className="relative py-14 sm:py-20">
        {eyebrow ? <p className="mb-3 text-xs font-bold uppercase tracking-[0.18em] text-sky-100">{eyebrow}</p> : null}
        <h1 className="max-w-3xl text-4xl font-extrabold text-white sm:text-5xl">{title}</h1>
        {intro ? <p className="mt-5 max-w-2xl text-lg text-sky-100">{intro}</p> : null}
      </Container>
    </div>
  );
}
