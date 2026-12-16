/**
 * Erzeugt die 30 Instagram-Einzelposts in der Phase-1-Fassung als PNG (1080 × 1350, 4:5)
 * nach docs/social/posts/ig-XX.png sowie docs/social/POSTS-PHASE-1.md (Bildtext + Caption).
 *
 *   npx tsx scripts/social-posts.ts      (benötigt Playwright mit Chromium)
 *
 * Veröffentlicht NICHTS – jeder Post braucht vorher deine Freigabe.
 */
import { createRequire } from "node:module";
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { instagramPosts, phaseOneItem, themes } from "../src/content/social";

const { chromium } = createRequire(import.meta.url)("playwright");
const root = process.cwd();
const outDir = join(root, "docs", "social", "posts");
const signet = readFileSync(join(root, "public", "logo-signet.svg"), "utf8");

const esc = (s: string) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;");

/** "1) a 2) b" → Zeilen; sonst Absatz. */
function body(text: string): string {
  const parts = text.split(/\s(?=\d\)\s)/);
  if (parts.length > 1) return parts.map((p) => `<li>${esc(p.replace(/^\d\)\s/, ""))}</li>`).join("");
  return `<p>${esc(text)}</p>`;
}

const themeLabel = (key: string) => (themes as Record<string, { label: string }>)[key]?.label ?? key;

const html = (variant: "dark" | "light", kicker: string, hook: string, content: string, cta: string) => {
  const size = hook.length > 48 ? 66 : hook.length > 30 ? 78 : 92;
  const list = /\d\)\s/.test(content);
  return `<!doctype html><html lang="de"><head><meta charset="utf-8">
<link href="https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@700;800&family=Inter:wght@500;600&display=block" rel="stylesheet">
<style>
  * { margin: 0; padding: 0; box-sizing: border-box; }
  body { width: 1080px; height: 1350px; overflow: hidden; font-family: Inter, sans-serif; position: relative; }
  .dark { color: #fff; background: radial-gradient(1000px 700px at 85% 5%, #1f4a75 0%, rgba(31,74,117,0) 60%), linear-gradient(170deg, #17395b 0%, #102b46 50%, #0a1c2f 100%); }
  .light { color: #102b46; background: #f1f4f6; }
  .brand { position: absolute; left: 80px; top: 72px; display: flex; align-items: center; gap: 18px; }
  .brand svg { width: 64px; height: 64px; border-radius: 16px; }
  .brand b { font-family: "Plus Jakarta Sans"; font-weight: 800; letter-spacing: .06em; font-size: 24px; }
  .brand b i { font-style: normal; color: #2a95d3; }
  .brand small { display: block; font-weight: 600; letter-spacing: .32em; font-size: 15px; margin-top: 4px; opacity: .75; }
  .roof { position: absolute; right: -120px; bottom: -40px; width: 620px; opacity: .08; }
  .box { position: absolute; left: 80px; right: 100px; top: 250px; }
  .kicker { display: inline-block; padding: 12px 24px; border-radius: 999px; font-weight: 600; font-size: 26px;
    background: rgba(42,149,211,.18); color: #bfe0f4; border: 2px solid rgba(42,149,211,.45); }
  .light .kicker { background: #dceefa; color: #0f5d8c; border-color: #a9d2ec; }
  h1 { margin-top: 40px; font-family: "Plus Jakarta Sans"; font-weight: 800; letter-spacing: -.02em; line-height: 1.08; font-size: ${size}px; }
  .bar { margin: 48px 0 40px; width: 120px; height: 10px; border-radius: 5px; background: #2a95d3; }
  .light .bar { background: #1374ae; }
  .txt p, .txt li { font-size: 40px; line-height: 1.42; font-weight: 500; }
  .dark .txt { color: #d7e6f2; } .light .txt { color: #29445f; }
  .txt ol { list-style: none; counter-reset: n; }
  .txt li { counter-increment: n; position: relative; padding-left: 74px; margin-bottom: 22px; }
  .txt li::before { content: counter(n); position: absolute; left: 0; top: 2px; width: 52px; height: 52px; border-radius: 50%;
    background: #1374ae; color: #fff; font: 800 28px/52px "Plus Jakarta Sans"; text-align: center; }
  .cta { position: absolute; left: 80px; right: 100px; bottom: 140px; font-size: 30px; font-weight: 600; line-height: 1.35; }
  .dark .cta { color: #8fcbf0; } .light .cta { color: #0f5d8c; }
  .foot { position: absolute; left: 80px; bottom: 64px; font-size: 22px; opacity: .65; }
</style></head><body class="${variant}">
  <svg class="roof" viewBox="0 0 48 48" aria-hidden="true"><path d="M9 24.5 24 12l15 12.5" fill="none" stroke="#2a95d3" stroke-width="3.6" stroke-linecap="round" stroke-linejoin="round"/></svg>
  <div class="brand">${signet}<div><b>IMMOBILIEN<i>-</i>STARTKLAR</b><small>KASSEL</small></div></div>
  <div class="box">
    <span class="kicker">${esc(kicker)}</span>
    <h1>${esc(hook)}</h1>
    <div class="bar"></div>
    <div class="txt">${list ? `<ol>${body(content)}</ol>` : body(content)}</div>
  </div>
  <p class="cta">${esc(cta)}</p>
  <p class="foot">Allgemeine Info · keine Beratung</p>
</body></html>`;
};

async function main() {
  mkdirSync(outDir, { recursive: true });
  const browser = await chromium.launch();
  const page = await browser.newPage({ viewport: { width: 1080, height: 1350 }, deviceScaleFactor: 1 });
  const md = [
    "# Instagram-Einzelposts Phase 1 – Bildtexte & Captions",
    "",
    "> Bilder: `docs/social/posts/ig-XX.png` (1080 × 1350). Erzeugt mit `npx tsx scripts/social-posts.ts`.",
    "> Phase-1-Fassung: nur Wissensinhalte, keine Beratungs-/Terminangebote. Vor jedem Post deine Freigabe.",
    "",
  ];
  for (const [i, original] of instagramPosts.entries()) {
    const item = phaseOneItem(original);
    const variant = i % 2 === 0 ? "dark" : "light";
    await page.setContent(html(variant, themeLabel(item.theme), item.hook, item.content, item.cta), { waitUntil: "networkidle" });
    await page.evaluate(() => document.fonts.ready);
    // Überlauf-Schutz: Text darf den CTA-Bereich nicht überlappen.
    const overflow = await page.evaluate(() => {
      const box = document.querySelector(".box")!.getBoundingClientRect();
      const cta = document.querySelector(".cta")!.getBoundingClientRect();
      return box.bottom > cta.top - 30;
    });
    if (overflow) throw new Error(`${item.id}: Text zu lang für das Layout`);
    await page.screenshot({ path: join(outDir, `${item.id}.png`) });
    const changed = item.hook !== original.hook || item.content !== original.content;
    md.push(
      `## ${item.id} · ${item.hook}`,
      "",
      `**Thema:** ${themeLabel(item.theme)}${changed ? " · *Phase-1-Text (Original bewirbt Beratung/Website)*" : ""}`,
      "",
      `**Caption:** ${item.hook} ${item.content} ${item.cta} *Allgemeine Info, keine Beratung.*`,
      "",
      `**Hashtags:** ${item.hashtags.join(" ")}`,
      "",
      `**Alt-Text:** Grafik mit dem Text „${item.hook}“ im Design von Immobilien-Startklar Kassel.`,
      "",
    );
  }
  await browser.close();
  writeFileSync(join(root, "docs", "social", "POSTS-PHASE-1.md"), md.join("\n"));
  console.log(`${instagramPosts.length} Posts in ${outDir}`);
}

main().catch((e) => {
  console.error(e);
  process.exit(1);
});
