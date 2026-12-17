/**
 * Erzeugt 30 „Tipp des Tages“-Storys (Phase-1-Texte der Instagram-Beiträge) als
 * Bild (1080 × 1920) und als 7-Sekunden-Video mit leiser Musik (für den Story-Upload per Schnittstelle)
 * nach docs/social/story-tipps/tipp-XX.{png,mp4}.
 *
 *   npx tsx scripts/social-story-tips.ts     (benötigt Playwright mit Chromium und ffmpeg)
 */
import { createRequire } from "node:module";
import { execFileSync } from "node:child_process";
import { mkdirSync, readFileSync } from "node:fs";
import { join } from "node:path";
import { instagramPosts, phaseOneItem, themes } from "../src/content/social";

const { chromium } = createRequire(import.meta.url)("playwright");
const root = process.cwd();
const out = join(root, "docs", "social", "story-tipps");
const signet = readFileSync(join(root, "public", "logo-signet.svg"), "utf8");
const SECONDS = 7;

const esc = (s: string) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;");
function body(text: string) {
  const parts = text.split(/\s(?=\d\)\s)/);
  return parts.length > 1
    ? `<ol>${parts.map((p) => `<li>${esc(p.replace(/^\d\)\s/, ""))}</li>`).join("")}</ol>`
    : `<p>${esc(text)}</p>`;
}

const html = (n: number, kicker: string, hook: string, content: string) => `<!doctype html><html lang="de"><head><meta charset="utf-8">
<link href="https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@700;800&family=Inter:wght@500;600&display=block" rel="stylesheet">
<style>
* { margin: 0; padding: 0; box-sizing: border-box; }
body { width: 1080px; height: 1920px; overflow: hidden; color: #fff; font-family: Inter, "Noto Color Emoji", sans-serif; position: relative;
  background: radial-gradient(1000px 800px at 85% 8%, #1f4a75 0%, rgba(31,74,117,0) 60%), linear-gradient(170deg, #17395b 0%, #102b46 50%, #0a1c2f 100%); }
.roof { position: absolute; right: -140px; bottom: 160px; width: 720px; opacity: .07; }
.brand { position: absolute; left: 90px; top: 230px; display: flex; align-items: center; gap: 18px; }
.brand svg { width: 72px; height: 72px; border-radius: 18px; }
.brand b { font-family: "Plus Jakarta Sans"; font-weight: 800; letter-spacing: .06em; font-size: 26px; }
.brand b i { font-style: normal; color: #2a95d3; }
.brand small { display: block; font-weight: 600; letter-spacing: .32em; font-size: 16px; color: #bfe0f4; margin-top: 4px; }
.col { position: absolute; left: 90px; right: 110px; top: 400px; bottom: 380px; display: flex; flex-direction: column; justify-content: center; gap: 44px; }
.pill { align-self: flex-start; padding: 14px 28px; border-radius: 999px; background: #2a95d3; color: #fff; font-weight: 700; font-size: 30px; letter-spacing: .06em; }
.kicker { color: #bfe0f4; font-weight: 600; font-size: 32px; margin-top: -20px; }
h1 { font-family: "Plus Jakarta Sans", "Noto Color Emoji"; font-weight: 800; font-size: 80px; line-height: 1.1; letter-spacing: -.015em; }
.box { padding: 40px 44px; border-radius: 30px; background: rgba(8,22,38,.72); border: 2px solid rgba(42,149,211,.35);
  font-size: 40px; line-height: 1.42; font-weight: 600; color: #eaf3fa; }
.box ol { list-style: none; counter-reset: n; }
.box li { counter-increment: n; position: relative; padding-left: 70px; margin-bottom: 18px; }
.box li::before { content: counter(n); position: absolute; left: 0; top: 2px; width: 50px; height: 50px; border-radius: 50%; background: #1374ae; font: 800 28px/50px "Plus Jakarta Sans"; text-align: center; }
.foot { position: absolute; left: 90px; right: 90px; bottom: 300px; display: flex; justify-content: space-between; font-size: 26px; color: #9fb6ca; }
</style></head><body>
<svg class="roof" viewBox="0 0 48 48" aria-hidden="true"><path d="M9 24.5 24 12l15 12.5" fill="none" stroke="#2a95d3" stroke-width="3.6" stroke-linecap="round" stroke-linejoin="round"/></svg>
<div class="brand">${signet}<div><b>IMMOBILIEN<i>-</i>STARTKLAR</b><small>KASSEL</small></div></div>
<div class="col">
  <span class="pill">TIPP DES TAGES #${n}</span>
  <span class="kicker">${esc(kicker)}</span>
  <h1>${esc(hook)}</h1>
  <div class="box">${body(content)}</div>
</div>
<div class="foot"><span>Allgemeine Info · keine Beratung</span><span>Mehr im Profil 👆</span></div>
</body></html>`;

async function main() {
  mkdirSync(out, { recursive: true });
  const browser = await chromium.launch();
  const page = await browser.newPage({ viewport: { width: 1080, height: 1920 } });
  for (const [i, original] of instagramPosts.entries()) {
    const item = phaseOneItem(original);
    const id = `tipp-${String(i + 1).padStart(2, "0")}`;
    await page.setContent(html(i + 1, themes[item.theme].label, item.hook, item.content), { waitUntil: "networkidle" });
    await page.evaluate(() => document.fonts.ready);
    // Schrift verkleinern, falls der Text nicht passt
    const ok = await page.evaluate(() => {
      const col = document.querySelector(".col") as HTMLElement;
      const h1 = document.querySelector("h1") as HTMLElement;
      const box = document.querySelector(".box") as HTMLElement;
      let a = 80, b = 40;
      while (col.scrollHeight > col.clientHeight + 1 && a > 56) { a -= 4; h1.style.fontSize = a + "px"; }
      while (col.scrollHeight > col.clientHeight + 1 && b > 32) { b -= 2; box.style.fontSize = b + "px"; }
      return col.scrollHeight <= col.clientHeight + 1;
    });
    if (!ok) throw new Error(`${id}: Text passt nicht`);
    const png = join(out, `${id}.png`);
    await page.screenshot({ path: png });
    const music = join(root, "docs", "social", "audio", `musik-${(i % 2) + 1}.wav`);
    execFileSync("ffmpeg", [
      "-y", "-loglevel", "error",
      "-loop", "1", "-framerate", "30", "-i", png,
      "-i", music,
      "-filter_complex", `[1:a]volume=0.35,afade=t=in:d=0.5,afade=t=out:st=${SECONDS - 1}:d=1[a]`,
      "-map", "0:v", "-map", "[a]",
      "-vf", "format=yuv420p", "-c:v", "libx264", "-preset", "medium", "-crf", "20", "-tune", "stillimage",
      "-c:a", "aac", "-b:a", "128k", "-ar", "48000", "-t", String(SECONDS), "-movflags", "+faststart",
      join(out, `${id}.mp4`),
    ]);
  }
  await browser.close();
  console.log(`${instagramPosts.length} Story-Tipps in ${out}`);
}

main().catch((e) => {
  console.error(e);
  process.exit(1);
});
