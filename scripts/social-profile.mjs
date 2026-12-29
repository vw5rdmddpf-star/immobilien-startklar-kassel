/**
 * Erzeugt Profil-Grafiken für Instagram/TikTok nach docs/social/profil/:
 *   profilbild.png (1080 × 1080, kreis-tauglich), Highlight-Cover (1080 × 1920),
 *   Impressum- und Datenschutz-Story (1080 × 1920) für das Highlight „Info“.
 *
 *   node scripts/social-profile.mjs   (benötigt Playwright mit Chromium)
 */
import { createRequire } from "node:module";
import { mkdirSync } from "node:fs";
import { join } from "node:path";
import { readFileSync } from "node:fs";

const { chromium } = createRequire(import.meta.url)("playwright");
const root = process.cwd();
const out = join(root, "docs", "social", "profil");
mkdirSync(out, { recursive: true });

const fonts = `<link href="https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@700;800&family=Inter:wght@500;600&display=block" rel="stylesheet">`;
const bg = `background: radial-gradient(900px 700px at 80% 10%, #1f4a75 0%, rgba(31,74,117,0) 60%), linear-gradient(170deg, #17395b 0%, #102b46 50%, #0a1c2f 100%);`;
const mark = `<path d="M9 24.5 24 12l15 12.5" fill="none" stroke="#2a95d3" stroke-width="3.6" stroke-linecap="round" stroke-linejoin="round"/><circle cx="24" cy="25.5" r="4.6" fill="none" stroke="#fff" stroke-width="3"/><path d="M24 30.1V38M24 34.2h3.6M24 37.4h2.6" fill="none" stroke="#fff" stroke-width="3" stroke-linecap="round"/>`;
const signet = readFileSync(join(root, "public", "logo-signet.svg"), "utf8");

const page = (w, h, body, css = "") => `<!doctype html><html lang="de"><head><meta charset="utf-8">${fonts}<style>
* { margin: 0; padding: 0; box-sizing: border-box; }
body { width: ${w}px; height: ${h}px; overflow: hidden; color: #fff; font-family: Inter, sans-serif; ${bg} position: relative; }
${css}</style></head><body>${body}</body></html>`;

// Profilbild: Signet groß, zentriert (Instagram schneidet rund zu)
const profile = page(1080, 1080, `<svg viewBox="0 0 48 48" style="position:absolute;left:150px;top:140px;width:780px;height:780px">${mark}</svg>`);

// Highlight-Cover: Symbol mittig (Instagram zeigt nur den runden Mittelbereich)
const pin = `<svg viewBox="0 0 24 24" width="300" height="300"><path d="M12 21s-6.5-5.6-6.5-11a6.5 6.5 0 0 1 13 0c0 5.4-6.5 11-6.5 11z" fill="none" stroke="#fff" stroke-width="1.8" stroke-linejoin="round"/><circle cx="12" cy="10" r="2.4" fill="none" stroke="#2a95d3" stroke-width="1.8"/></svg>`;
const bulb = `<svg viewBox="0 0 24 24" width="320" height="320"><path d="M9 17.5h6M9.8 20.5h4.4" fill="none" stroke="#fff" stroke-width="1.8" stroke-linecap="round"/><path d="M12 3a6 6 0 0 0-3.6 10.8c.6.5 1 1.2 1 2V16h5.2v-.2c0-.8.4-1.5 1-2A6 6 0 0 0 12 3z" fill="none" stroke="#fff" stroke-width="1.8" stroke-linejoin="round"/><path d="M12 7.2v3.6M10.2 9h3.6" fill="none" stroke="#2a95d3" stroke-width="1.8" stroke-linecap="round"/></svg>`;
const highlights = [
  ["tipps", bulb],
  ["eigenkapital", "€"],
  ["nebenkosten", "%"],
  ["bankdeutsch", "Aa"],
  ["kassel", pin],
  ["info", "i"],
];
const cover = (glyph) =>
  page(1080, 1920, `<div class="ring">${glyph.startsWith("<svg") ? glyph : `<span>${glyph}</span>`}</div>`, `
.ring { position: absolute; left: 240px; top: 660px; width: 600px; height: 600px; border-radius: 50%;
  border: 14px solid #2a95d3; display: flex; align-items: center; justify-content: center; background: rgba(255,255,255,.04); }
.ring span { font-family: "Plus Jakarta Sans"; font-weight: 800; font-size: 300px; line-height: 1; color: #fff; }`);

// Story-Seiten für das Highlight „Info“
const storyCss = `
.brand { position: absolute; left: 90px; top: 240px; display: flex; align-items: center; gap: 20px; }
.brand svg { width: 84px; height: 84px; border-radius: 20px; }
.brand b { font-family: "Plus Jakarta Sans"; font-weight: 800; letter-spacing: .06em; font-size: 30px; }
.brand b i { font-style: normal; color: #2a95d3; }
.brand small { display: block; font-weight: 600; letter-spacing: .32em; font-size: 18px; color: #bfe0f4; margin-top: 4px; }
h1 { position: absolute; left: 90px; top: 420px; font-family: "Plus Jakarta Sans"; font-weight: 800; font-size: 92px; }
.card { position: absolute; left: 90px; right: 90px; top: 580px; padding: 56px 60px; border-radius: 36px; background: rgba(8,22,38,.72);
  border: 2px solid rgba(42,149,211,.35); font-size: 38px; line-height: 1.5; color: #eaf3fa; }
.card b { color: #fff; } .card small { display: block; margin-top: 28px; font-size: 30px; line-height: 1.45; color: #bcd0e0; }`;
const brand = `<div class="brand">${signet}<div><b>IMMOBILIEN<i>-</i>STARTKLAR</b><small>KASSEL</small></div></div>`;

const impressum = page(1080, 1920, `${brand}<h1>Impressum</h1><div class="card">
<b>Malik Said</b><br>Karl-Marx-Str. 36<br>34233 Fuldatal<br><br>
E-Mail: maliksaid410@gmail.com<br>Telefon: 0176 72461837
<small>Verantwortlich für den Inhalt nach § 18 Abs. 2 MStV: Malik Said, Anschrift wie oben.<br><br>
Die Inhalte dieses Profils sind allgemeine Informationen und keine Anlage-, Finanzierungs- oder Rechtsberatung.</small></div>`, storyCss);

const datenschutz = page(1080, 1920, `${brand}<h1>Datenschutz</h1><div class="card" style="font-size:33px">
<b>Verantwortlich:</b> Malik Said (Kontakt siehe Impressum).<br><br>
Dieses Profil wird auf Instagram betrieben. Für die Verarbeitung deiner Daten durch Instagram ist die Meta Platforms Ireland Ltd. verantwortlich; für die Seiten-Statistiken (Insights) besteht eine gemeinsame Verantwortlichkeit nach Art. 26 DSGVO.<br><br>
Wenn du kommentierst oder schreibst, verarbeite ich diese Angaben nur, um zu antworten. Du hast u. a. das Recht auf Auskunft, Berichtigung, Löschung und Beschwerde bei einer Aufsichtsbehörde.
<small>Datenschutzrichtlinie von Instagram: privacycenter.instagram.com</small></div>`, storyCss);

const browser = await chromium.launch();
const p = await browser.newPage({ viewport: { width: 1080, height: 1080 } });
async function shot(html, file, h = 1080) {
  await p.setViewportSize({ width: 1080, height: h });
  await p.setContent(html, { waitUntil: "networkidle" });
  await p.evaluate(() => document.fonts.ready);
  await p.screenshot({ path: join(out, file) });
}
await shot(profile, "profilbild.png");
for (const [name, glyph] of highlights) await shot(cover(glyph), `highlight-${name}.png`, 1920);
await shot(impressum, "story-impressum.png", 1920);
await shot(datenschutz, "story-datenschutz.png", 1920);
await browser.close();
console.log(`Profil-Grafiken in ${out}`);
