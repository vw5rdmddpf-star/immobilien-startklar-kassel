/**
 * Erzeugt Titelbilder (1080 × 1920, 9:16) für Reels/TikToks im Markendesign.
 * Aufruf: node scripts/social-covers.mjs   (benötigt Playwright mit Chromium)
 * Ausgabe: docs/social/titelbilder/<id>.png
 *
 * Text bleibt in der „sicheren Zone“ (oben ~12 %, unten ~25 % und rechter Rand sind bei
 * Instagram/TikTok von Bedienelementen verdeckt).
 */
import { createRequire } from "node:module";
import { mkdirSync, readFileSync } from "node:fs";
import { join } from "node:path";

const { chromium } = createRequire(import.meta.url)("playwright");
const root = process.cwd();
const out = join(root, "docs", "social", "titelbilder");
mkdirSync(out, { recursive: true });
const signet = readFileSync(join(root, "public", "logo-signet.svg"), "utf8");

/** Titel kurz halten: max. ~6 Wörter pro Zeile, 2–4 Zeilen. `*Wort*` = Akzentfarbe. */
const covers = [
  { id: "reel-01", kicker: "Erste Immobilie", title: "Wo fange ich\n*überhaupt* an?", sub: "4 Schritte vor dem ersten Exposé" },
  { id: "reel-02", kicker: "Eigenkapital", title: "So viel hast du\nin *5 Jahren*", sub: "100 € · 200 € · 300 € · 500 € im Monat" },
  { id: "reel-03", kicker: "Kaufnebenkosten Hessen", title: "300.000 €\nKaufpreis.\nWas zahlst du *wirklich*?", sub: "Modellrechnung · Stand 12/2026" },
  { id: "reel-04", kicker: "Mieten oder Kaufen", title: "Mieten *vs.*\nKaufen in\n30 Sekunden", sub: "Kein Richtig oder Falsch" },
  { id: "reel-05", kicker: "Bankdeutsch", title: "Zinsbindung\nerklärt mit\neinem *Regenschirm*", sub: "Finanzierung einfach verstehen" },
  { id: "tt-01", kicker: "Erste Immobilie", title: "26 und die\nerste Wohnung:\nwo *anfangen*?", sub: "3 Schritte" },
  { id: "tt-02", kicker: "Sparchallenge", title: "52 Wochen.\n*6.890 €*\nEigenkapital.", sub: "Jede Woche 5 € mehr" },
  { id: "tt-03", kicker: "Kaufnebenkosten", title: "Niemand redet\nüber *diese*\nKosten", sub: "Grunderwerbsteuer · Notar · Grundbuch" },
  { id: "tt-04", kicker: "Hot Take", title: "Mieten ist\nmanchmal\n*schlauer*", sub: "Kaufen ist kein Muss. Ein Plan schon." },
  { id: "tt-05", kicker: "Bankdeutsch → Deutsch", title: "Was ist eine\n*Annuität*?", sub: "In 15 Sekunden erklärt" },
  // Teil 2 (DREHBUECHER-PHASE-1-TEIL-2.md)
  { id: "tt-06", kicker: "Häufige Fehler", title: "3 *Red Flags*\nbei deiner\nPlanung", sub: "Kein Puffer · Rate am Limit · Nebenkosten" },
  { id: "reel-06", kicker: "Häufige Fehler", title: "3 typische\n*Fehler* bei der\nersten Finanzierung", sub: "Und wie du sie vermeidest" },
  { id: "tt-07", kicker: "Konto-Detox", title: "Girokonto\n*aufräumen*\nin 3 Schritten", sub: "Abos · Dauerauftrag · Notgroschen" },
  { id: "reel-07", kicker: "Finanzplanung", title: "Haushaltsplan\nin *15 Minuten*", sub: "Mit Beispielwerten zum Nachmachen" },
  { id: "tt-08", kicker: "Kassel & Umgebung", title: "Wo würdest\n*du* wohnen?", sub: "Stadt oder Umland – schreib’s in die Kommentare" },
  { id: "tt-09", kicker: "Eigenkapital", title: "Wie viel\n*Eigenkapital*\nbrauche ich?", sub: "Die Faustregel – und ihre Grenzen" },
  { id: "reel-08", kicker: "Kassel & Umgebung", title: "Wohnen rund\num Kassel:\nworauf *achten*?", sub: "Arbeitsweg · Anbindung · Alltag" },
  { id: "reel-09", kicker: "Eigenkapital", title: "Notgroschen\noder Eigenkapital?\n*Beides!*", sub: "Erst die Reserve, dann das Ziel" },
  { id: "tt-10", kicker: "Erste Immobilie", title: "5 Dinge, die du\n*vorher* wissen\nsolltest", sub: "Speichern & teilen" },
  { id: "reel-10", kicker: "Immobilien-Startklar", title: "Was *startklar*\nwirklich\nbedeutet", sub: "Zahlen · Lücken · nächster Schritt" },
  // Teil 3 (DREHBUECHER-PHASE-1-TEIL-3.md)
  { id: "reel-11", kicker: "Kaufnebenkosten Hessen", title: "*6 %* Steuer.\nWas heißt das\nin Euro?", sub: "Grunderwerbsteuer Hessen · 3 Beispiele" },
  { id: "reel-12", kicker: "Finanzierung verstehen", title: "Tilgung\n1 % *vs.* 3 %", sub: "Was sich wirklich ändert" },
  { id: "reel-13", kicker: "Mieten oder Kaufen", title: "Die Frage\n*vor* jedem Kauf", sub: "Keine Finanzfrage" },
  { id: "reel-14", kicker: "Häufige Fehler", title: "„Das passt\nschon *irgendwie*.“", sub: "Der teuerste Satz beim Kauf" },
  { id: "reel-15", kicker: "Checkliste", title: "6 *Unterlagen*,\ndie du oft\nbrauchst", sub: "Früh sammeln spart Stress" },
  { id: "tt-11", kicker: "Quiz", title: "Grunderwerb-\nsteuer Hessen:\n*wie hoch?*", sub: "A · B · C – rate mit!" },
  { id: "tt-12", kicker: "Finanzierung verstehen", title: "Was die Bank\n*wirklich*\nwissen will", sub: "5 Punkte" },
  { id: "tt-13", kicker: "Mieten oder Kaufen", title: "Miete *=* Rate?\nDer Vergleich\nhinkt", sub: "Alle Kosten auf die Waage" },
  { id: "tt-14", kicker: "Häufige Fehler", title: "Bitte nicht:\n*Dispo* als\nPuffer", sub: "Warum das teuer wird" },
  { id: "tt-15", kicker: "Bankdeutsch → Deutsch", title: "Was ist eine\n*Selbstauskunft*?", sub: "Zwei Wörter, zwei Bedeutungen" },
  // Teil 4 (DREHBUECHER-PHASE-1-TEIL-4.md)
  { id: "reel-16", kicker: "Eigenkapital", title: "*Abo*-Detox", sub: "So viel steckt in deinen Verträgen" },
  { id: "reel-17", kicker: "Gemeinsam kaufen", title: "Paare:\n5 Fragen *vor*\ndem Kauf", sub: "Erst reden, dann kaufen" },
  { id: "reel-18", kicker: "Kassel & Umgebung", title: "Verlässliche\n*Preise*?\nHier schauen", sub: "Daten statt Bauchgefühl" },
  { id: "reel-19", kicker: "Bankdeutsch → Deutsch", title: "*Effektivzins*\nin 20 Sekunden", sub: "Zwei Zinsen, ein Unterschied" },
  { id: "reel-20", kicker: "Häufige Fehler", title: "Der *unsichtbare*\nKostenblock", sub: "Instandhaltung" },
  { id: "tt-16", kicker: "Spar-Hack", title: "Runde deine\nAusgaben *auf*", sub: "Kleine Beträge, großer Effekt" },
  { id: "tt-17", kicker: "Kassel & Umgebung", title: "Woran erkennt\nman eine *gute*\nLage?", sub: "5 Kriterien" },
  { id: "tt-18", kicker: "Erste Immobilie", title: "Kaufen\nmit *30*?\nRealistisch?", sub: "Nicht das Alter entscheidet" },
  { id: "tt-19", kicker: "Finanzierung verstehen", title: "Zinsbindung:\n*10 oder 15*\nJahre?", sub: "Die richtigen Fragen" },
  { id: "tt-20", kicker: "Häufige Fehler", title: "Der *Exposé*-\nFehler", sub: "Erst rechnen, dann verlieben" },
];

const esc = (s) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;");
const fmt = (s) => esc(s).replace(/\*(.+?)\*/g, '<em>$1</em>').replace(/\n/g, "<br>");

const html = (c) => `<!doctype html><html lang="de"><head><meta charset="utf-8">
<link href="https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@700;800&family=Inter:wght@500;600&display=block" rel="stylesheet">
<style>
  * { margin: 0; box-sizing: border-box; }
  body { width: 1080px; height: 1920px; overflow: hidden; font-family: Inter, sans-serif; color: #fff;
    background: radial-gradient(1200px 900px at 85% 10%, #1f4a75 0%, rgba(31,74,117,0) 60%), linear-gradient(170deg, #17395b 0%, #102b46 45%, #0a1c2f 100%); }
  .roof { position: absolute; right: -140px; top: 520px; width: 760px; opacity: .10; }
  .wrap { position: absolute; left: 96px; right: 150px; top: 300px; }
  .brand { display: flex; align-items: center; gap: 22px; }
  .brand svg { width: 92px; height: 92px; border-radius: 22px; box-shadow: 0 0 0 3px rgba(255,255,255,.12); }
  .brand b { font-family: "Plus Jakarta Sans"; font-weight: 800; letter-spacing: .06em; font-size: 34px; }
  .brand b i { font-style: normal; color: #2a95d3; }
  .brand small { display: block; font-weight: 600; letter-spacing: .32em; font-size: 20px; color: #bfe0f4; margin-top: 6px; }
  .kicker { margin-top: 150px; display: inline-block; padding: 14px 28px; border-radius: 999px; background: rgba(42,149,211,.18);
    color: #bfe0f4; font-weight: 600; font-size: 34px; border: 2px solid rgba(42,149,211,.45); }
  h1 { margin-top: 44px; font-family: "Plus Jakarta Sans"; font-weight: 800; font-size: 112px; line-height: 1.04; letter-spacing: -.02em; }
  h1 em { font-style: normal; color: #2a95d3; }
  .sub { margin-top: 48px; font-size: 40px; font-weight: 500; color: #d7e6f2; line-height: 1.35; }
  .note { position: absolute; left: 96px; bottom: 520px; font-size: 26px; color: #9fb6ca; }
</style></head><body>
  <svg class="roof" viewBox="0 0 48 48" aria-hidden="true"><path d="M9 24.5 24 12l15 12.5" fill="none" stroke="#2a95d3" stroke-width="3.6" stroke-linecap="round" stroke-linejoin="round"/></svg>
  <div class="wrap">
    <div class="brand">${signet}<div><b>IMMOBILIEN<i>-</i>STARTKLAR</b><small>KASSEL</small></div></div>
    <div class="kicker">${esc(c.kicker)}</div>
    <h1>${fmt(c.title)}</h1>
    <p class="sub">${esc(c.sub)}</p>
  </div>
  <p class="note">Allgemeine Info · keine Beratung</p>
</body></html>`;

const browser = await chromium.launch();
const page = await browser.newPage({ viewport: { width: 1080, height: 1920 }, deviceScaleFactor: 1 });
for (const c of covers) {
  await page.setContent(html(c), { waitUntil: "networkidle" });
  await page.evaluate(() => document.fonts.ready);
  const tooWide = await page.evaluate(() => {
    const h = document.querySelector("h1");
    const r = document.createRange();
    r.selectNodeContents(h);
    return r.getBoundingClientRect().right > 1080 - 40;
  });
  if (tooWide) throw new Error(`${c.id}: Titel zu breit – Zeilenumbruch anpassen`);
  await page.screenshot({ path: join(out, `${c.id}.png`) });
}
await browser.close();
console.log(`${covers.length} Titelbilder in ${out}`);
