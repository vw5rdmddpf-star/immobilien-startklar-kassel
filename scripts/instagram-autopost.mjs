/**
 * Instagram-Autopost für Reels (Instagram API mit Instagram-Login).
 *
 * Läuft in GitHub Actions (.github/workflows/instagram-autopost.yml), nicht auf der Website.
 * Veröffentlicht NUR Einträge aus docs/social/autopost-instagram.json, die
 *   - "approved": true haben (deine Freigabe) und
 *   - für das heutige Datum (Europe/Berlin) geplant sind (oder per --id ausgewählt wurden),
 *   - noch nicht in docs/social/autopost-log.json stehen.
 *
 *   node scripts/instagram-autopost.mjs --check            # nur Zugang prüfen (liest das Profil)
 *   node scripts/instagram-autopost.mjs                    # Testlauf: zeigt, was gepostet würde
 *   node scripts/instagram-autopost.mjs --post             # wirklich veröffentlichen
 *   node scripts/instagram-autopost.mjs --post --id reel-03
 *
 * Umgebungsvariablen: IG_ACCESS_TOKEN, IG_USER_ID, optional IG_API_VERSION (Standard v23.0).
 *
 * HINWEIS: Die API-Aufrufe sind noch NICHT gegen Instagram getestet (die Meta-Dokumentation war
 * bei der Erstellung nicht erreichbar). Erst mit --check, dann mit einem Testlauf prüfen.
 */
import { existsSync, readFileSync, statSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { parseScripts, VOICE_NOTE } from "./social-videos.mjs";

const root = process.cwd();
const social = join(root, "docs", "social");
const PLAN = join(social, "autopost-instagram.json");
const STORY_PLAN = join(social, "autopost-stories.json");
const LOG = join(social, "autopost-log.json");

/** Formulierungen, die in Phase 1 (vor der Registrierung) nicht veröffentlicht werden dürfen. */
export const PHASE1_BLOCKLIST = [/termin/i, /beratungsgespräch/i, /link in der bio/i, /startklar-check/i, /lass uns/i];

export function todayBerlin(now = new Date()) {
  return new Intl.DateTimeFormat("sv-SE", { timeZone: "Europe/Berlin" }).format(now);
}

/** Wählt die fälligen, freigegebenen und noch nicht geposteten Einträge. */
export function selectDue(plan, log, { today, id } = {}) {
  const posted = new Set(log.map((l) => l.id));
  return plan.posts.filter((p) => (id ? p.id === id : p.date === today) && p.approved === true && !posted.has(p.id));
}

export function buildCaption(video) {
  const caption = video.caption.replace(/\*/g, "").trim();
  // Transparenz: Videos haben eine synthetische Stimme (Text-to-Speech) und eigene Musik
  const text = `${caption}\n${VOICE_NOTE}\n\n${video.hashtags.trim()}`;
  if (text.length > 2200) throw new Error(`${video.id}: Caption länger als 2.200 Zeichen`);
  const hit = PHASE1_BLOCKLIST.find((re) => re.test(text));
  if (hit) throw new Error(`${video.id}: Caption enthält in Phase 1 unzulässige Formulierung (${hit})`);
  return text;
}

function loadVideos() {
  const files = ["DREHBUECHER-PHASE-1.md", "DREHBUECHER-PHASE-1-TEIL-2.md", "DREHBUECHER-PHASE-1-TEIL-3.md", "DREHBUECHER-PHASE-1-TEIL-4.md"];
  const all = files.filter((f) => existsSync(join(social, f))).flatMap((f) => parseScripts(readFileSync(join(social, f), "utf8")));
  return new Map(all.map((v) => [v.id, v]));
}

/* --------------------------------- API ---------------------------------- */
function api() {
  const token = (process.env.IG_ACCESS_TOKEN ?? "").replace(/\s+/g, "").replace(/^["']|["']$/g, "");
  const userId = (process.env.IG_USER_ID ?? "").trim();
  const version = process.env.IG_API_VERSION || "v23.0";
  if (!token || !userId) throw new Error("IG_ACCESS_TOKEN und IG_USER_ID müssen als GitHub-Secrets gesetzt sein.");
  if (!/^\d+$/.test(userId)) throw new Error("IG_USER_ID muss eine reine Zahl sein (die Instagram-User-ID aus der Meta-App).");
  // Zwei Schlüsselarten: Instagram-Login (beginnt mit "IG") → graph.instagram.com,
  // Facebook-/Unified-Login (beginnt mit "EAA") → graph.facebook.com. Endpunkte sind identisch.
  const kind = /^IG/.test(token) ? "instagram" : /^EAA/.test(token) ? "facebook" : null;
  if (!kind)
    throw new Error("IG_ACCESS_TOKEN sieht nicht wie ein Zugriffsschlüssel aus (beginnt mit IG oder EAA). Evtl. App-ID oder App-Geheimcode eingetragen?");
  const base = `https://graph.${kind}.com/${version}`;
  async function call(method, path, params = {}) {
    const url = new URL(`${base}${path}`);
    const body = new URLSearchParams({ ...params, access_token: token });
    const res = method === "GET"
      ? await fetch(`${url}?${body}`)
      : await fetch(url, { method, body });
    const json = await res.json().catch(() => ({}));
    if (!res.ok || json.error) {
      const msg = json.error?.message ?? res.statusText;
      throw new Error(`Instagram-API ${method} ${path}: ${res.status} ${msg}`); // Token wird nie ausgegeben
    }
    return json;
  }
  return { token, userId, version, call, kind };
}

async function check() {
  const { call, kind, userId } = api();
  console.log(`Schlüsselart: ${kind === "instagram" ? "Instagram-Login" : "Facebook-/Unified-Login"}`);
  if (kind === "instagram") {
    const me = await call("GET", "/me", { fields: "user_id,username,account_type" });
    console.log(`Zugang ok: @${me.username} (${me.account_type ?? "Kontotyp unbekannt"}), user_id ${me.user_id}`);
    return;
  }
  // Gültigkeit und Berechtigungen anzeigen (der Schlüssel selbst wird nie ausgegeben)
  const dbg = await call("GET", "/debug_token", { input_token: api().token }).catch(() => null);
  if (dbg?.data) {
    const exp = dbg.data.expires_at ? new Date(dbg.data.expires_at * 1000).toISOString().slice(0, 16).replace("T", " ") + " UTC" : "läuft nicht ab";
    console.log(`Schlüssel gültig: ${dbg.data.is_valid ? "ja" : "NEIN"} · Ablauf: ${exp}`);
    const scopes = dbg.data.scopes ?? [];
    console.log(`Berechtigungen: ${scopes.join(", ") || "unbekannt"}`);
    if (!scopes.some((sc) => /content_publish/.test(sc)))
      console.log("WARNUNG: Berechtigung zum Veröffentlichen (…content_publish) fehlt – Posten wird scheitern.");
  }
  try {
    const ig = await call("GET", `/${userId}`, { fields: "id,username" });
    console.log(`Zugang ok: @${ig.username} (Instagram-Konto ${ig.id})`);
  } catch (e) {
    // Hilfe: verknüpfte Instagram-Konten über die Facebook-Seiten suchen
    const pages = await call("GET", "/me/accounts", { fields: "name,instagram_business_account{id,username}" }).catch(() => ({ data: [] }));
    const found = (pages.data ?? []).filter((p) => p.instagram_business_account);
    console.log(found.length
      ? `IG_USER_ID passt nicht. Gefundene Instagram-Konten: ${found.map((p) => `@${p.instagram_business_account.username} → ID ${p.instagram_business_account.id}`).join(", ")}`
      : "IG_USER_ID passt nicht, und über deine Facebook-Seiten wurde kein verknüpftes Instagram-Konto gefunden.");
    throw e;
  }
}

const reelParams = (video) => ({
  media_type: "REELS",
  caption: buildCaption(video),
  share_to_feed: "true",
  thumb_offset: "1500", // Cover-Frame nach 1,5 s (Szene 1 vollständig eingeblendet)
});
const storyParams = () => ({ media_type: "STORIES" });

async function publishVideo(file, params) {
  const { call, userId, token, version } = api();
  const size = statSync(file).size;
  // 1) Container für Resumable Upload anlegen (Video muss nicht öffentlich erreichbar sein)
  const container = await call("POST", `/${userId}/media`, { ...params, upload_type: "resumable" });
  // 2) Videodatei hochladen
  console.log(`Container angelegt (Felder: ${Object.keys(container).join(", ")})`);
  const candidates = [...new Set([container.uri, `https://rupload.facebook.com/ig-api-upload/${version}/${container.id}`].filter(Boolean))];
  const bytes = readFileSync(file);
  let uploaded = false;
  for (const uploadUrl of candidates) {
    const u = new URL(uploadUrl);
    console.log(`Upload an ${u.host}${u.pathname.replace(/\d{6,}/g, "<id>")} (${size} Bytes)`);
    const up = await fetch(uploadUrl, {
      method: "POST",
      headers: { Authorization: `OAuth ${token}`, offset: "0", file_size: String(size), "Content-Type": "application/octet-stream" },
      body: bytes,
    });
    const text = (await up.text()).slice(0, 400);
    console.log(`Upload-Antwort: ${up.status} ${text}`);
    if (up.ok) { uploaded = true; break; }
  }
  if (!uploaded) {
    const st = await call("GET", `/${container.id}`, { fields: "status_code,status" }).catch((e) => ({ status: e.message }));
    throw new Error(`Upload fehlgeschlagen. Container-Status: ${st.status_code ?? "-"} ${st.status ?? ""}`);
  }
  // 3) Warten, bis Instagram das Video verarbeitet hat
  for (let i = 0; i < 40; i++) {
    const { status_code: status } = await call("GET", `/${container.id}`, { fields: "status_code" });
    if (status === "FINISHED") break;
    if (status === "ERROR" || status === "EXPIRED") throw new Error(`Verarbeitung fehlgeschlagen: ${status}`);
    if (i === 39) throw new Error("Zeitüberschreitung bei der Verarbeitung");
    await new Promise((r) => setTimeout(r, 15000));
  }
  // 4) Veröffentlichen
  const published = await call("POST", `/${userId}/media_publish`, { creation_id: container.id });
  return published.id;
}

/* --------------------------------- Main ---------------------------------- */
async function main() {
  const args = process.argv.slice(2);
  if (args.includes("--check")) return check();
  const doPost = args.includes("--post");
  const id = args.includes("--id") ? args[args.indexOf("--id") + 1] : undefined;
  const stories = args.includes("--stories");
  const plan = JSON.parse(readFileSync(stories ? STORY_PLAN : PLAN, "utf8"));
  const log = existsSync(LOG) ? JSON.parse(readFileSync(LOG, "utf8")) : [];
  const today = todayBerlin();
  const due = selectDue(plan, log, { today, id });
  const videos = stories ? new Map() : loadVideos();
  if (!due.length) {
    const unapproved = plan.posts.filter((p) => (id ? p.id === id : p.date === today) && !p.approved);
    console.log(unapproved.length
      ? `Heute (${today}) geplant, aber NICHT freigegeben: ${unapproved.map((p) => p.id).join(", ")}`
      : `Heute (${today}) nichts zu veröffentlichen.`);
    return;
  }
  for (const entry of due) {
    const file = stories ? join(social, "story-tipps", `${entry.id}.mp4`) : join(social, "videos", `${entry.id}.mp4`);
    const video = videos.get(entry.id);
    if ((!stories && !video) || !existsSync(file)) throw new Error(`${entry.id}: Drehbuch oder Videodatei fehlt`);
    const params = stories ? storyParams() : reelParams(video);
    if (!doPost) {
      console.log(`[Testlauf] würde ${stories ? "Story" : "Reel"} ${entry.id} veröffentlichen (${(statSync(file).size / 1e6).toFixed(1)} MB)${params.caption ? `:\n${params.caption}` : ""}\n`);
      continue;
    }
    const mediaId = await publishVideo(file, params);
    log.push({ id: entry.id, type: stories ? "story" : "reel", date: today, mediaId, publishedAt: new Date().toISOString() });
    writeFileSync(LOG, JSON.stringify(log, null, 2) + "\n");
    console.log(`Veröffentlicht: ${entry.id} → Media-ID ${mediaId}`);
  }
}

if (process.argv[1]?.endsWith("instagram-autopost.mjs")) {
  main().catch((e) => {
    console.error(e.message);
    process.exit(1);
  });
}
