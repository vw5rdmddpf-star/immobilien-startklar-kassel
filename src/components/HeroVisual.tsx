/**
 * Hero-Visual als SVG (schnell, scharf, keine Bildrechte-Fragen).
 * Für echte Immobilienfotografie: lizenzierte Fotos unter /public/images ablegen und
 * hier per next/image einbinden (Bildrechte dokumentieren, siehe README).
 */
export function HeroVisual() {
  return (
    <div className="relative mx-auto w-full max-w-[520px]" aria-hidden>
      <svg viewBox="0 0 520 440" className="h-auto w-full">
        <defs>
          <linearGradient id="sky" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#2A95D3" stopOpacity="0.35" />
            <stop offset="1" stopColor="#102B46" stopOpacity="0" />
          </linearGradient>
          <linearGradient id="house" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#FFFFFF" />
            <stop offset="1" stopColor="#E3F1FA" />
          </linearGradient>
        </defs>
        <circle cx="300" cy="190" r="170" fill="url(#sky)" />
        {/* Hügel / Bergpark-Andeutung */}
        <path d="M0 330 C 90 280, 170 300, 250 285 S 420 250, 520 280 V440 H0Z" fill="#17395B" />
        <path d="M0 360 C 120 330, 240 350, 360 335 S 470 320, 520 330 V440 H0Z" fill="#1F4A75" />
        {/* Häuserzeile */}
        <g>
          <rect x="70" y="250" width="70" height="90" rx="4" fill="#E3F1FA" opacity="0.85" />
          <path d="M62 254 105 218 148 254Z" fill="#9FC9E6" />
          <rect x="370" y="240" width="80" height="100" rx="4" fill="#E3F1FA" opacity="0.85" />
          <path d="M362 244 410 204 458 244Z" fill="#9FC9E6" />
          {/* Haupthaus */}
          <rect x="175" y="200" width="170" height="150" rx="6" fill="url(#house)" />
          <path d="M160 208 260 128 360 208" fill="none" stroke="#1680BE" strokeWidth="14" strokeLinecap="round" strokeLinejoin="round" />
          <rect x="242" y="282" width="38" height="68" rx="4" fill="#102B46" />
          <circle cx="272" cy="318" r="3" fill="#2A95D3" />
          <rect x="198" y="234" width="34" height="30" rx="3" fill="#2A95D3" opacity="0.55" />
          <rect x="290" y="234" width="34" height="30" rx="3" fill="#2A95D3" opacity="0.55" />
        </g>
      </svg>

      {/* Plan-Karte */}
      <div className="absolute -left-2 top-6 w-52 rounded-2xl border border-white/20 bg-white p-4 shadow-lift sm:-left-6 animate-fade-up">
        <p className="text-[0.65rem] font-bold uppercase tracking-[0.14em] text-sky-700">Dein Plan</p>
        <ul className="mt-2 space-y-1.5 text-xs text-ink">
          {["Haushalt im Blick", "Eigenkapital-Ziel", "Nebenkosten kennen"].map((t) => (
            <li key={t} className="flex items-center gap-2">
              <span className="inline-flex h-4 w-4 items-center justify-center rounded-full bg-success-100 text-[0.6rem] font-bold text-success-700">✓</span>
              {t}
            </li>
          ))}
          <li className="flex items-center gap-2 text-muted">
            <span className="inline-block h-4 w-4 rounded-full border-2 border-sky-500" />
            Gespräch vereinbaren
          </li>
        </ul>
      </div>

      {/* Mini-Diagramm-Karte */}
      <div className="absolute -right-1 bottom-8 w-48 rounded-2xl bg-white p-4 shadow-lift sm:-right-4 animate-fade-up [animation-delay:150ms]">
        <p className="text-[0.65rem] font-bold uppercase tracking-[0.14em] text-sky-700">Eigenkapital</p>
        <svg viewBox="0 0 160 56" className="mt-2 h-14 w-full">
          <path d="M0 50 L32 44 L64 36 L96 27 L128 17 L160 6" fill="none" stroke="#1680BE" strokeWidth="3" strokeLinecap="round" />
          <path d="M0 50 L32 44 L64 36 L96 27 L128 17 L160 6 V56 H0Z" fill="#1680BE" opacity="0.12" />
        </svg>
        <p className="mt-1 text-[0.65rem] text-muted">Beispielhafte Entwicklung</p>
      </div>
    </div>
  );
}
