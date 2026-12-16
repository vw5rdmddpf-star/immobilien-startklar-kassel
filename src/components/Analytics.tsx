import Script from "next/script";

/**
 * Optionale, cookielose Reichweitenmessung (z. B. Plausible oder selbst gehostetes Umami).
 * Nur aktiv, wenn NEXT_PUBLIC_ANALYTICS_SCRIPT gesetzt ist. Vorher: AVV abschließen,
 * Datenschutzerklärung ergänzen, Einsatz nach § 25 TDDDG prüfen.
 */
export function Analytics() {
  const src = process.env.NEXT_PUBLIC_ANALYTICS_SCRIPT;
  const domain = process.env.NEXT_PUBLIC_ANALYTICS_DOMAIN;
  if (!src || !domain) return null;
  return <Script defer data-domain={domain} src={src} strategy="afterInteractive" />;
}
