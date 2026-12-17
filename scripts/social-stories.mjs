/**
 * Erzeugt Story-Hintergründe (1080 × 1920) mit direkter Frage nach docs/social/stories/.
 * Unten bleibt Platz für den Umfrage-/Quiz-Sticker, den du in der Instagram-App setzt
 * (Sticker lassen sich nicht per Schnittstelle hinzufügen). Texte & Umfrageoptionen: STORIES-PHASE-1.md
 *
 *   node scripts/social-stories.mjs   (benötigt Playwright mit Chromium)
 */
import { createRequire } from "node:module";
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const { chromium } = createRequire(import.meta.url)("playwright");
const root = process.cwd();
const out = join(root, "docs", "social", "stories");
mkdirSync(out, { recursive: true });
const signet = readFileSync(join(root, "public", "logo-signet.svg"), "utf8");

/** sticker: Art des Stickers in der App; options: Antwortmöglichkeiten; followUp: Auflösung/Tipp am Folgetag */
export const stories = [
  { id: "story-01", emoji: "🏡", q: "Wann fängst du an, *Vermögen* aufzubauen – statt nur Miete zu zahlen?", sticker: "Umfrage", title: "Wunsch der ersten Immobilie 🏡", options: ["In 3 Jahren", "In 5 Jahren", "In 8 Jahren", "In 10 Jahren oder mehr"], followUp: "Egal wie lange: Wer heute mit einer festen Sparrate startet, hat später die Wahl. Reel „So viel hast du in 5 Jahren“ ansehen." },
  { id: "story-02", emoji: "💶", q: "Ehrlich: Wie viel legst du *jeden Monat* zur Seite?", sticker: "Umfrage", title: "Meine Sparrate", options: ["Unter 100 €", "100–300 €", "300–500 €", "Mehr als 500 €"], followUp: "Jeder Betrag zählt – wichtiger als die Höhe ist, dass er automatisch per Dauerauftrag läuft." },
  { id: "story-03", emoji: "🧾", q: "Quiz: Wie hoch ist die *Grunderwerbsteuer* in Hessen?", sticker: "Quiz", title: "Grunderwerbsteuer Hessen", options: ["3,5 %", "5 %", "6 % ✅", "6,5 %"], followUp: "6 % – bei 300.000 € sind das 18.000 €, zusätzlich zum Kaufpreis (Stand 12/2026)." },
  { id: "story-04", emoji: "🤔", q: "Was hält *dich* gerade vom ersten Immobilienkauf ab?", sticker: "Umfrage", title: "Mein größtes Hindernis", options: ["Zu wenig Eigenkapital", "Unsicherer Job/Lebensplan", "Keine Ahnung, wo anfangen", "Ich will gar nicht kaufen"], followUp: "Für jedes Hindernis gibt es einen ersten Schritt – die Antworten kommen als Videos." },
  { id: "story-05", emoji: "🛟", q: "Hast du einen *Notgroschen* – getrennt vom Sparziel?", sticker: "Umfrage", title: "Mein Notgroschen", options: ["Ja, steht", "Arbeite dran", "Nein"], followUp: "Erst die Reserve, dann das Eigenkapital. So bringt dich die kaputte Waschmaschine nicht vom Ziel ab." },
  { id: "story-06", emoji: "📊", q: "Weißt du, was nach allen *Fixkosten* übrig bleibt?", sticker: "Umfrage", title: "Mein Überblick", options: ["Auf den Euro genau", "Ungefähr", "Keine Ahnung 🙈"], followUp: "Haushaltsplan in 15 Minuten: Einnahmen – Fixkosten – variable Kosten = dein Spielraum." },
  { id: "story-07", emoji: "🔑", q: "Mit wie vielen Jahren willst du in deinen *eigenen vier Wänden* wohnen?", sticker: "Frage", title: "Mein Wunschalter", options: ["(Frage-Sticker: freie Antwort)"], followUp: "Nicht das Alter entscheidet, sondern deine Zahlen. Rückwärts rechnen: Ziel – Erspartes ÷ Monate." },
  { id: "story-08", emoji: "⚖️", q: "Mieten oder kaufen – was ist *dein* Plan?", sticker: "Umfrage", title: "Mein Plan", options: ["Kaufen 🏡", "Mieten 🏢", "Weiß ich noch nicht"], followUp: "Beides kann richtig sein. Entscheidend sind deine Pläne und deine Zahlen – nicht Bauchgefühl." },
];

const esc = (s) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;");
const fmt = (s) => esc(s).replace(/\*(.+?)\*/g, "<em>$1</em>");

const html = (s, followUp) => `<!doctype html><html lang="de"><head><meta charset="utf-8">
<link href="https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@700;800&family=Inter:wght@500;600&display=block" rel="stylesheet">
<style>
* { margin: 0; padding: 0; box-sizing: border-box; }
body { width: 1080px; height: 1920px; overflow: hidden; color: #fff; font-family: Inter, "Noto Color Emoji", sans-serif; position: relative;
  background: radial-gradient(1000px 800px at 85% 8%, #1f4a75 0%, rgba(31,74,117,0) 60%), linear-gradient(170deg, #17395b 0%, #102b46 50%, #0a1c2f 100%); }
.roof { position: absolute; right: -140px; bottom: 120px; width: 720px; opacity: .07; }
.brand { position: absolute; left: 90px; top: 230px; display: flex; align-items: center; gap: 18px; }
.brand svg { width: 72px; height: 72px; border-radius: 18px; }
.brand b { font-family: "Plus Jakarta Sans"; font-weight: 800; letter-spacing: .06em; font-size: 26px; }
.brand b i { font-style: normal; color: #2a95d3; }
.brand small { display: block; font-weight: 600; letter-spacing: .32em; font-size: 16px; color: #bfe0f4; margin-top: 4px; }
.emoji { position: absolute; left: 90px; top: 400px; font-size: 110px; }
h1 { position: absolute; left: 90px; right: 110px; top: 560px; font-family: "Plus Jakarta Sans", "Noto Color Emoji"; font-weight: 800; font-size: 86px; line-height: 1.1; letter-spacing: -.015em; }
h1 em { font-style: normal; color: #2a95d3; }
.tip { position: absolute; left: 90px; right: 110px; top: 1040px; padding: 40px 44px; border-radius: 30px; background: rgba(8,22,38,.72);
  border: 2px solid rgba(42,149,211,.35); font-size: 40px; line-height: 1.42; font-weight: 600; color: #eaf3fa; }
.tip b { color: #8fcbf0; display: block; font-size: 28px; letter-spacing: .08em; margin-bottom: 14px; }
.note { position: absolute; left: 90px; bottom: 300px; font-size: 26px; color: #9fb6ca; }
</style></head><body>
<svg class="roof" viewBox="0 0 48 48" aria-hidden="true"><path d="M9 24.5 24 12l15 12.5" fill="none" stroke="#2a95d3" stroke-width="3.6" stroke-linecap="round" stroke-linejoin="round"/></svg>
<div class="brand">${signet}<div><b>IMMOBILIEN<i>-</i>STARTKLAR</b><small>KASSEL</small></div></div>
<div class="emoji">${s.emoji}</div>
<h1>${fmt(s.q)}</h1>
${followUp ? `<div class="tip"><b>AUFLÖSUNG & TIPP</b>${esc(s.followUp)}</div>` : ""}
<p class="note">Allgemeine Info · keine Beratung</p>
</body></html>`;

const browser = await chromium.launch();
const page = await browser.newPage({ viewport: { width: 1080, height: 1920 } });
const md = [
  "# Storys Phase 1 – direkte Fragen mit Umfrage",
  "",
  "> Bilder: `docs/social/stories/` – je Frage ein **Frage-Bild** (Sticker unten draufsetzen) und ein **Auflösungs-Bild** für den nächsten Tag.",
  "> Erzeugt mit `node scripts/social-stories.mjs`. Umfrage-/Quiz-Sticker können nur in der App gesetzt werden.",
  "> **Rhythmus:** 2 Fragen pro Woche (z. B. Dienstag und Samstag, 12–13 Uhr oder 19–20 Uhr), Auflösung am Folgetag.",
  "> Ergebnisse in den Storys zeigen, aber **keine** Einzelpersonen anschreiben oder Kontaktdaten sammeln (Phase 1).",
  "",
  "**So geht’s in der App:** Story → Bild `story-XX-frage.png` wählen → Sticker-Symbol → *Umfrage* bzw. *Quiz* → Titel und Optionen aus der Tabelle → in den freien Bereich unten ziehen → teilen.",
  "",
];
for (const s of stories) {
  for (const [suffix, follow] of [["frage", false], ["aufloesung", true]]) {
    await page.setContent(html(s, follow), { waitUntil: "networkidle" });
    await page.evaluate(() => document.fonts.ready);
    const overlap = await page.evaluate(() => {
      const h = document.querySelector("h1").getBoundingClientRect();
      const t = document.querySelector(".tip")?.getBoundingClientRect();
      return h.bottom > (t ? t.top - 30 : 1000);
    });
    if (overlap) throw new Error(`${s.id}: Frage zu lang`);
    await page.screenshot({ path: join(out, `${s.id}-${suffix}.png`) });
  }
  md.push(
    `## ${s.id} ${s.emoji}`,
    "",
    `**Frage:** ${s.q.replace(/\*/g, "")}`,
    "",
    `**Sticker:** ${s.sticker} · **Titel:** ${s.title}`,
    "",
    `**Optionen:** ${s.options.join(" · ")}`,
    "",
    `**Auflösung (nächster Tag):** ${s.followUp}`,
    "",
  );
}
await browser.close();
writeFileSync(join(root, "docs", "social", "STORIES-PHASE-1.md"), md.join("\n"));
console.log(`${stories.length * 2} Story-Bilder in ${out}`);
