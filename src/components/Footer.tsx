import Link from "next/link";
import { Logo } from "@/components/Logo";
import { Container } from "@/components/ui";
import { footerNav, nav, site } from "@/config/site";

export function Footer() {
  return (
    <footer className="bg-navy-950 text-sky-100">
      <Container className="grid gap-10 py-14 md:grid-cols-[1.4fr_1fr_1fr]">
        <div>
          <Logo inverted />
          <p className="mt-5 max-w-sm text-sm leading-relaxed text-sky-100/80">{site.claim}</p>
          <p className="mt-4 max-w-sm text-xs leading-relaxed text-sky-100/60">
            Immobilien-Startklar Kassel ist eine eigenständige Informations- und Themenmarke. Alle Rechner und Auswertungen
            sind unverbindliche Beispiele. Es handelt sich nicht um Finanzierungszusagen oder Kreditwürdigkeitsprüfungen.
          </p>
        </div>
        <nav aria-label="Angebote">
          <p className="mb-3 text-xs font-bold uppercase tracking-[0.16em] text-white">Angebote</p>
          <ul className="space-y-2 text-sm">
            {nav.map((n) => (
              <li key={n.href}><Link className="hover:text-white" href={n.href}>{n.label}</Link></li>
            ))}
          </ul>
        </nav>
        <nav aria-label="Service und Rechtliches">
          <p className="mb-3 text-xs font-bold uppercase tracking-[0.16em] text-white">Service &amp; Rechtliches</p>
          <ul className="space-y-2 text-sm">
            {footerNav.map((n) => (
              <li key={n.href}><Link className="hover:text-white" href={n.href}>{n.label}</Link></li>
            ))}
          </ul>
        </nav>
      </Container>
      <div className="border-t border-white/10">
        <Container className="flex flex-col gap-2 py-5 text-xs text-sky-100/60 sm:flex-row sm:justify-between">
          <p>© {site.name}</p>
          <p>Regional für Kassel, Baunatal, Vellmar, Lohfelden, Fuldatal, Kaufungen und Umgebung.</p>
        </Container>
      </div>
    </footer>
  );
}
