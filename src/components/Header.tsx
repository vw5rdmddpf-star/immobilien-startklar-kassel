"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { Logo } from "@/components/Logo";
import { nav } from "@/config/site";

export function Header() {
  const pathname = usePathname();
  // Menü merkt sich, auf welcher Seite es geöffnet wurde – nach Navigation automatisch zu.
  const [openOn, setOpenOn] = useState<string | null>(null);
  const open = openOn === pathname;
  const setOpen = (fn: (o: boolean) => boolean) => setOpenOn(fn(open) ? pathname : null);

  return (
    <header className="sticky top-0 z-40 border-b border-line/70 bg-white/90 backdrop-blur-md">
      <a href="#inhalt" className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-3 focus:rounded focus:bg-white focus:px-3 focus:py-2">
        Zum Inhalt springen
      </a>
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-5 sm:px-8">
        <Link href="/" aria-label="Immobilien-Startklar Kassel – Startseite">
          <Logo />
        </Link>
        <nav aria-label="Hauptnavigation" className="hidden items-center gap-1 lg:flex">
          {nav.map((n) => (
            <Link
              key={n.href}
              href={n.href}
              aria-current={pathname.startsWith(n.href) ? "page" : undefined}
              className="rounded-full px-3.5 py-2 text-sm font-medium text-navy-900 transition hover:bg-sky-50 hover:text-sky-700 aria-[current=page]:text-sky-700"
            >
              {n.label}
            </Link>
          ))}
          <Link href="/termin" className="ml-2 rounded-full bg-sky-600 px-5 py-2.5 text-sm font-semibold text-white shadow-card transition hover:bg-sky-700">
            Termin buchen
          </Link>
        </nav>
        <button
          type="button"
          className="inline-flex h-11 w-11 items-center justify-center rounded-full text-navy-900 hover:bg-sky-50 lg:hidden"
          aria-expanded={open}
          aria-controls="mobile-nav"
          aria-label={open ? "Menü schließen" : "Menü öffnen"}
          onClick={() => setOpen((o) => !o)}
        >
          <svg viewBox="0 0 24 24" className="h-6 w-6" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden>
            {open ? <path d="M6 6l12 12M18 6 6 18" /> : <path d="M4 7h16M4 12h16M4 17h16" />}
          </svg>
        </button>
      </div>
      {open ? (
        <nav id="mobile-nav" aria-label="Mobile Navigation" className="border-t border-line bg-white px-5 pb-6 pt-2 lg:hidden">
          <ul className="flex flex-col">
            {nav.map((n) => (
              <li key={n.href}>
                <Link href={n.href} className="block rounded-lg px-2 py-3 text-base font-medium text-navy-900 hover:bg-sky-50">
                  {n.label}
                </Link>
              </li>
            ))}
            <li>
              <Link href="/kontakt" className="block rounded-lg px-2 py-3 text-base font-medium text-navy-900 hover:bg-sky-50">
                Kontakt
              </Link>
            </li>
          </ul>
          <Link href="/termin" className="mt-3 block rounded-full bg-sky-600 px-5 py-3 text-center font-semibold text-white">
            Termin buchen
          </Link>
        </nav>
      ) : null}
    </header>
  );
}
