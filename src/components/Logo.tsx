/**
 * Logo „IMMOBILIEN-STARTKLAR“: Dachlinie mit integriertem Schlüsselbart.
 * Signet und Wortmarke sind reine SVG/Typo – ohne externe Assets, beliebig skalierbar.
 */
export function LogoMark({ className = "h-9 w-9", title }: { className?: string; title?: string }) {
  return (
    <svg viewBox="0 0 48 48" className={className} role={title ? "img" : "presentation"} aria-hidden={title ? undefined : true}>
      {title ? <title>{title}</title> : null}
      <rect width="48" height="48" rx="12" fill="#102B46" />
      {/* Dach */}
      <path d="M9 24.5 24 12l15 12.5" fill="none" stroke="#1680BE" strokeWidth="3.6" strokeLinecap="round" strokeLinejoin="round" />
      {/* Schlüssel: Ring + Schaft + Bart */}
      <circle cx="24" cy="25.5" r="4.6" fill="none" stroke="#FFFFFF" strokeWidth="3" />
      <path d="M24 30.1V38M24 34.2h3.6M24 37.4h2.6" fill="none" stroke="#FFFFFF" strokeWidth="3" strokeLinecap="round" />
    </svg>
  );
}

export function Logo({ inverted = false, showRegion = true }: { inverted?: boolean; showRegion?: boolean }) {
  return (
    <span className="inline-flex items-center gap-2.5">
      <LogoMark />
      <span className="flex flex-col leading-none">
        <span
          className={`font-display text-[0.95rem] font-extrabold tracking-[0.06em] ${inverted ? "text-white" : "text-navy-900"}`}
        >
          IMMOBILIEN<span className="text-sky-600">-</span>STARTKLAR
        </span>
        {showRegion ? (
          <span className={`mt-1 text-[0.62rem] font-semibold tracking-[0.32em] ${inverted ? "text-sky-100" : "text-sky-700"}`}>
            {/* führendes Leerzeichen: Wortmarke wird als „IMMOBILIEN-STARTKLAR KASSEL“ vorgelesen */}
            {" "}KASSEL
          </span>
        ) : null}
      </span>
    </span>
  );
}
