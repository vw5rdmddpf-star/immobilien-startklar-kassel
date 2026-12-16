import { ButtonLink, Container } from "@/components/ui";

export function CtaBand({ variant = "check" }: { variant?: "check" | "termin" }) {
  const c =
    variant === "check"
      ? { t: "Bereit für deinen persönlichen Überblick?", d: "Der Startklar-Check dauert rund 3 Minuten und ist kostenlos.", a: { href: "/immobilien-check", l: "Check starten" }, b: { href: "/termin", l: "Direkt Termin buchen" } }
      : { t: "Lass uns über deinen Plan sprechen.", d: "Unverbindliches Erstgespräch per Video, Telefon oder persönlich in Kassel.", a: { href: "/termin", l: "Termin buchen" }, b: { href: "/immobilien-check", l: "Erst den Check machen" } };
  return (
    <section className="bg-white py-14">
      <Container>
        <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-sky-600 to-navy-800 px-6 py-10 text-white shadow-lift sm:px-12">
          <div aria-hidden className="absolute -right-10 -top-10 h-48 w-48 rounded-full bg-white/10" />
          <div className="relative flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
            <div>
              <h2 className="text-2xl font-extrabold text-white sm:text-3xl">{c.t}</h2>
              <p className="mt-2 text-sky-100">{c.d}</p>
            </div>
            <div className="flex flex-col gap-3 sm:flex-row">
              <ButtonLink href={c.a.href} variant="light">{c.a.l}</ButtonLink>
              <ButtonLink href={c.b.href} className="border border-white/40 bg-transparent text-white hover:bg-white/10">{c.b.l}</ButtonLink>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
