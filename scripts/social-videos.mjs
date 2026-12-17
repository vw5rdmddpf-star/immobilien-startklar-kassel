/**
 * Erzeugt aus den Drehbüchern (docs/social/DREHBUECHER-PHASE-1*.md) fertige Hochkant-Videos
 * (1080 × 1920, 30 fps, H.264) im Stil „animierter Text, ohne Gesicht“:
 * Text-Overlay groß, Sprechtext als Untertitel, Fortschrittsbalken, Markendesign.
 *
 *   node scripts/social-videos.mjs            # alle Videos
 *   node scripts/social-videos.mjs reel-01    # nur bestimmte IDs
 *
 * Ausgabe: docs/social/videos/<id>.mp4 (+ <id>.txt mit Caption & Hashtags).
 * Die Videos haben eine stille Tonspur: Musik/Sound bitte in der App aus der
 * lizenzierten Musikbibliothek von Instagram/TikTok wählen.
 * Veröffentlicht NICHTS.
 */
import { createRequire } from "node:module";
import { execFileSync } from "node:child_process";
import { mkdirSync, readFileSync, readdirSync, rmSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const root = process.cwd();
const docs = join(root, "docs", "social");
const outDir = join(docs, "videos");
const signet = () => readFileSync(join(root, "public", "logo-signet.svg"), "utf8");

const FPS = 30;
const ENTER_FRAMES = 12; // 0,4 s Einblend-Animation je Szene
const READ_CPS = 15; // Lesegeschwindigkeit (Zeichen/s) für den Untertitel

/* ------------------------------ Drehbücher parsen ----------------------------- */
export function parseScripts(md) {
  const out = [];
  const sections = md.split(/\n(?=## \d+ · )/).filter((s) => s.startsWith("## "));
  for (const sec of sections) {
    const head = sec.match(/^## \d+ · (Reel|TikTok) ([\w-]+) · (.+)$/m);
    if (!head) continue;
    const rows = [];
    for (const line of sec.split("\n")) {
      const t = line.match(/^\|\s*(\d+)–(\d+) s\s*\|/);
      if (!t) continue;
      const cells = line.split("|").slice(1, -1).map((c) => c.trim());
      if (cells.length !== 4) throw new Error(`${head[2]}: Tabellenzeile mit ${cells.length} Spalten: ${line}`);
      rows.push({
        from: Number(t[1]),
        to: Number(t[2]),
        speech: cells[2].replace(/^„|“$/g, "").replace(/^–$/, ""),
        overlay: cells[3],
      });
    }
    if (!rows.length) throw new Error(`${head[2]}: keine Szenen gefunden`);
    const tableRows = (sec.match(/^\| \d+–\d+ s/gm) ?? []).length;
    if (tableRows !== rows.length) throw new Error(`${head[2]}: ${tableRows} Zeilen, ${rows.length} erkannt`);
    const caption = sec.match(/^\*\*Caption:\*\* (.+)$/m)?.[1] ?? "";
    const hashtags = sec.match(/^\*\*Hashtags:\*\* (.+)$/m)?.[1] ?? "";
    out.push({ id: head[2], channel: head[1], title: head[3].replace(/^„|“$/g, ""), rows, caption, hashtags });
  }
  return out;
}

/* ---------------------------------- Layout ---------------------------------- */
const esc = (s) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;");

function sceneHtml(video, idx) {
  const row = video.rows[idx];
  const total = video.rows.length;
  const len = row.overlay.length;
  const size = len > 60 ? 76 : len > 40 ? 88 : len > 22 ? 104 : 128;
  const isLast = idx === total - 1;
  const segs = video.rows.map((_, i) => `<i class="${i <= idx ? "on" : ""}"></i>`).join("");
  return `<!doctype html><html lang="de"><head><meta charset="utf-8">
<link href="https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@700;800&family=Inter:wght@500;600&display=block" rel="stylesheet">
<style>
  * { margin: 0; padding: 0; box-sizing: border-box; }
  body { width: 1080px; height: 1920px; overflow: hidden; color: #fff; font-family: Inter, "Noto Color Emoji", sans-serif;
    background: radial-gradient(1200px 900px at 85% 10%, #1f4a75 0%, rgba(31,74,117,0) 60%), linear-gradient(170deg, #17395b 0%, #102b46 45%, #0a1c2f 100%); }
  .roof { position: absolute; right: -140px; top: 560px; width: 760px; opacity: .08; }
  .prog { position: absolute; left: 80px; right: 80px; top: 150px; display: flex; gap: 10px; }
  .prog i { flex: 1; height: 8px; border-radius: 4px; background: rgba(255,255,255,.18); }
  .prog i.on { background: #2a95d3; }
  .brand { position: absolute; left: 80px; top: 200px; display: flex; align-items: center; gap: 18px; }
  .brand svg { width: 72px; height: 72px; border-radius: 18px; }
  .brand b { font-family: "Plus Jakarta Sans"; font-weight: 800; letter-spacing: .06em; font-size: 26px; }
  .brand b i { font-style: normal; color: #2a95d3; }
  .brand small { display: block; font-weight: 600; letter-spacing: .32em; font-size: 16px; color: #bfe0f4; margin-top: 4px; }
  .col { position: absolute; left: 80px; right: 170px; top: 480px; bottom: 440px; display: flex; flex-direction: column; justify-content: center; gap: 60px; }
  h1 { font-family: "Plus Jakarta Sans", "Noto Color Emoji"; font-weight: 800; font-size: ${size}px; line-height: 1.08; letter-spacing: -.02em; }
  .bar { margin-top: 44px; width: 140px; height: 12px; border-radius: 6px; background: #2a95d3; }
  .sub { padding: 30px 36px; border-radius: 28px;
    background: rgba(8,22,38,.72); border: 2px solid rgba(42,149,211,.35); font-size: 42px; line-height: 1.38; font-weight: 600; color: #eaf3fa; }
  .note { position: absolute; left: 80px; top: 1520px; font-size: 26px; color: #9fb6ca; }
  .follow { margin-top: 36px; font-size: 34px; color: #8fcbf0; font-weight: 600; }
  .anim { animation: up .4s cubic-bezier(.2,.7,.2,1) both; }
  .anim2 { animation: up .4s .08s cubic-bezier(.2,.7,.2,1) both; }
  @keyframes up { from { opacity: 0; transform: translateY(40px); } to { opacity: 1; transform: none; } }
</style></head><body>
  <svg class="roof" viewBox="0 0 48 48" aria-hidden="true"><path d="M9 24.5 24 12l15 12.5" fill="none" stroke="#2a95d3" stroke-width="3.6" stroke-linecap="round" stroke-linejoin="round"/></svg>
  <div class="prog">${segs}</div>
  <div class="brand">${signet()}<div><b>IMMOBILIEN<i>-</i>STARTKLAR</b><small>KASSEL</small></div></div>
  <div class="col">
    <div class="main anim"><h1>${esc(row.overlay)}</h1><div class="bar"></div>
      ${isLast ? `<p class="follow">Immobilien-Startklar Kassel</p>` : ""}</div>
    ${row.speech ? `<div class="sub anim2">${esc(row.speech)}</div>` : ""}
  </div>
  <p class="note">Allgemeine Info · keine Beratung</p>
</body></html>`;
}

/** Szenendauer ohne Stimme: Drehbuch-Zeit, aber mindestens so lang, dass man den Untertitel lesen kann. */
const sceneSeconds = (row) => Math.max(row.to - row.from, row.speech.length / READ_CPS + 0.8, 2);

/* ------------------------------ Stimme & Musik ------------------------------ */
// Sprachausgabe mit Piper (lokal, Open Source). Stimme „Thorsten“ (CC0), siehe docs/social/POSTEN.md.
const PIPER_PY = process.env.PIPER_PY;
const PIPER_MODEL = process.env.PIPER_MODEL;
export const VOICE = Boolean(PIPER_PY && PIPER_MODEL);
/** Transparenzhinweis in der Caption (synthetische Stimme). */
export const VOICE_NOTE = "🔊 Stimme: KI-generiert (Text-to-Speech) · Musik: eigene Komposition";
const LEAD = 0.25; // Pause vor dem Sprechen
const TAIL = 0.5; // Pause nach dem Sprechen

/** Schreibweisen, die eine Sprachausgabe falsch vorlesen würde. */
export function spoken(text) {
  return text
    .replace(/[„“"]/g, "")
    .replace(/deine:n (\p{L}+):in\b/gu, "deinen $1 oder deine $1in")
    .replace(/deine:n/g, "deinen")
    .replace(/jede:r/g, "jeder")
    .replace(/(\p{L}+):innen/gu, "$1innen und $1")
    .replace(/(\p{L}+):in\b/gu, "$1in oder $1")
    .replace(/\bz\. B\./g, "zum Beispiel")
    .replace(/\bu\. a\./g, "unter anderem")
    .replace(/\bggf\./g, "gegebenenfalls")
    .replace(/\bca\./g, "circa")
    .replace(/\bDSGVO\b/g, "D S G V O")
    .replace(/\bSCHUFA\b/g, "Schufa")
    .replace(/\bBORIS\b/g, "Boris")
    .replace(/(\d+),(\d{2}) Euro/g, "$1 Euro $2")
    .replace(/(\d+(?:,\d+)?) ?%/g, "$1 Prozent")
    .replace(/(\d[\d.]*) ?€/g, "$1 Euro")
    .replace(/…/g, "")
    .replace(/\s+/g, " ")
    .trim();
}

const probe = (file) =>
  Number(execFileSync("ffprobe", ["-v", "error", "-show_entries", "format=duration", "-of", "csv=p=0", file]).toString().trim());

/** Spricht alle Szenen ein, liefert Dauer je Szene und eine fertige Sprachspur (48 kHz, Stereo). */
function voiceTrack(video, tmp) {
  const durations = [];
  const parts = [];
  video.rows.forEach((row, i) => {
    const part = join(tmp, `v${String(i).padStart(2, "0")}.wav`);
    if (row.speech) {
      const raw = join(tmp, `raw${i}.wav`);
      execFileSync(PIPER_PY, ["-m", "piper", "-m", PIPER_MODEL, "-f", raw, "--length-scale", "0.92"], { input: spoken(row.speech), stdio: ["pipe", "ignore", "ignore"] });
      const d = Math.max(probe(raw) + LEAD + TAIL, 1.8);
      execFileSync("ffmpeg", ["-y", "-loglevel", "error", "-i", raw, "-af", `adelay=${LEAD * 1000}:all=1,apad=whole_dur=${d}`, "-ar", "48000", "-ac", "2", part]);
      durations.push(d);
    } else {
      const d = Math.max(row.to - row.from, 2);
      execFileSync("ffmpeg", ["-y", "-loglevel", "error", "-f", "lavfi", "-i", `anullsrc=r=48000:cl=stereo`, "-t", String(d), part]);
      durations.push(d);
    }
    parts.push(`file '${part}'`);
  });
  const list = join(tmp, "voice.txt");
  writeFileSync(list, parts.join("\n"));
  const track = join(tmp, "voice.wav");
  execFileSync("ffmpeg", ["-y", "-loglevel", "error", "-f", "concat", "-safe", "0", "-i", list, "-c", "copy", track]);
  return { durations, track };
}

/** Wählt eine der selbst komponierten Musikspuren (docs/social/audio, erzeugt mit social-music.py). */
function musicFor(id) {
  const n = [...id].reduce((a, c) => a + c.charCodeAt(0), 0) % 2;
  return join(docs, "audio", `musik-${n + 1}.wav`);
}

/* ---------------------------------- Render ---------------------------------- */
async function render(page, video, tmp) {
  const list = [];
  const voice = VOICE ? voiceTrack(video, tmp) : null;
  const dur = (i) => (voice ? voice.durations[i] : sceneSeconds(video.rows[i]));
  for (let i = 0; i < video.rows.length; i++) {
    await page.setContent(sceneHtml(video, i), { waitUntil: "networkidle" });
    await page.evaluate(() => document.fonts.ready);
    // Schrift verkleinern, bis Haupttext und Untertitel ins Layout passen
    const overflow = await page.evaluate(() => {
      const col = document.querySelector(".col");
      const h1 = document.querySelector("h1");
      const sub = document.querySelector(".sub");
      const fits = () => {
        const r = document.createRange();
        r.selectNodeContents(h1);
        return r.getBoundingClientRect().right <= col.getBoundingClientRect().right + 20 && col.scrollHeight <= col.clientHeight + 1;
      };
      let size = parseFloat(getComputedStyle(h1).fontSize);
      while (!fits() && size > 56) { size -= 4; h1.style.fontSize = size + "px"; }
      let subSize = sub ? parseFloat(getComputedStyle(sub).fontSize) : 0;
      while (sub && !fits() && subSize > 32) { subSize -= 2; sub.style.fontSize = subSize + "px"; }
      return !fits();
    });
    if (overflow) throw new Error(`${video.id}, Szene ${i + 1}: Text passt nicht ins Layout`);
    for (let f = 0; f <= ENTER_FRAMES; f++) {
      const t = (f / FPS) * 1000;
      await page.evaluate((ms) => document.getAnimations().forEach((a) => { a.pause(); a.currentTime = ms; }), t);
      const file = join(tmp, `s${String(i).padStart(2, "0")}_${String(f).padStart(2, "0")}.png`);
      await page.screenshot({ path: file });
      const hold = f < ENTER_FRAMES ? 1 / FPS : dur(i) - ENTER_FRAMES / FPS;
      list.push(`file '${file}'\nduration ${hold.toFixed(4)}`);
    }
  }
  // concat-Demuxer: letzte Datei erneut nennen, damit ihre Dauer gilt
  list.push(list[list.length - 1].split("\n")[0]);
  const listFile = join(tmp, "list.txt");
  writeFileSync(listFile, list.join("\n"));
  const mp4 = join(outDir, `${video.id}.mp4`);
  const total = video.rows.reduce((t, _, i) => t + dur(i), 0);
  const audioArgs = voice
    ? [
        "-stream_loop", "-1", "-i", musicFor(video.id),
        "-i", voice.track,
        "-filter_complex",
        `[2:a]loudnorm=I=-15:TP=-1.5:LRA=7,aresample=48000,asplit=2[v1][v2];` +
          `[1:a]volume=0.16,atrim=0:${total.toFixed(2)},afade=t=in:d=0.8,afade=t=out:st=${Math.max(total - 1.5, 0).toFixed(2)}:d=1.5[m];` +
          `[m][v1]sidechaincompress=threshold=0.03:ratio=6:attack=20:release=400[md];` +
          `[md][v2]amix=inputs=2:normalize=0,alimiter=limit=0.95[a]`,
        "-map", "0:v", "-map", "[a]",
      ]
    : ["-f", "lavfi", "-i", "anullsrc=channel_layout=stereo:sample_rate=48000"];
  execFileSync("ffmpeg", [
    "-y", "-loglevel", "error",
    "-f", "concat", "-safe", "0", "-i", listFile,
    ...audioArgs,
    "-vf", `fps=${FPS},format=yuv420p`,
    "-c:v", "libx264", "-preset", "medium", "-crf", "20", "-profile:v", "high", "-movflags", "+faststart",
    "-c:a", "aac", "-b:a", "160k", "-ar", "48000", "-t", total.toFixed(2),
    mp4,
  ]);
  const seconds = total;
  writeFileSync(
    join(outDir, `${video.id}.txt`),
    `${video.channel} ${video.id} – ${video.title}\nLänge: ca. ${Math.round(seconds)} s\n\nCaption:\n${video.caption.replace(/\*/g, "")}${voice ? `\n${VOICE_NOTE}` : ""}\n\n${video.hashtags}\n`,
  );
  return seconds;
}

if (process.argv[1]?.endsWith("social-videos.mjs")) {
  const { chromium } = createRequire(import.meta.url)("playwright");
  const only = new Set(process.argv.slice(2));
  const files = readdirSync(docs).filter((f) => /^DREHBUECHER-PHASE-1.*\.md$/.test(f)).sort();
  const videos = files.flatMap((f) => parseScripts(readFileSync(join(docs, f), "utf8")))
    .filter((v) => !only.size || only.has(v.id));
  mkdirSync(outDir, { recursive: true });
  const tmpRoot = join(root, ".video-tmp");
  const browser = await chromium.launch();
  const page = await browser.newPage({ viewport: { width: 1080, height: 1920 }, deviceScaleFactor: 1 });
  for (const v of videos) {
    const tmp = join(tmpRoot, v.id);
    mkdirSync(tmp, { recursive: true });
    const s = await render(page, v, tmp);
    rmSync(tmp, { recursive: true, force: true });
    console.log(`${v.id}: ${v.rows.length} Szenen, ${s.toFixed(1)} s`);
  }
  await browser.close();
  rmSync(tmpRoot, { recursive: true, force: true });
  console.log(`${videos.length} Videos in ${outDir}`);
}
