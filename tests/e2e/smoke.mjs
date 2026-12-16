/**
 * End-to-End-Smoke-Test gegen einen laufenden Server (Standard: http://localhost:3100).
 * Voraussetzungen: `npm run build`, Server gestartet mit CALCOM_WEBHOOK_SECRET=e2e-secret, CRON_SECRET gesetzt,
 * Admin per `npm run db:seed` angelegt. Aufruf: BASE_URL=… ADMIN_EMAIL=… ADMIN_PASSWORD=… npm run test:e2e
 */
import { createRequire } from "node:module";
import { PrismaClient } from "@prisma/client";
import { createHmac } from "node:crypto";
import { mkdirSync, readFileSync } from "node:fs";

// Playwright wird per require aufgelöst (funktioniert mit lokal oder global installiertem Paket).
const { chromium } = createRequire(import.meta.url)("playwright");

const BASE = process.env.BASE_URL ?? "http://localhost:3100";
const SHOTS = process.env.SHOT_DIR ?? "tests/e2e/screenshots";
mkdirSync(SHOTS, { recursive: true });
const prisma = new PrismaClient();
let failures = 0;
const results = [];
async function step(name, fn) {
  try {
    await fn();
    results.push(`✔ ${name}`);
  } catch (e) {
    failures++;
    results.push(`✘ ${name}: ${e instanceof Error ? e.message : e}`);
  }
}
const assert = (c, m) => {
  if (!c) throw new Error(m);
};
const post = (path, body, headers = {}) =>
  fetch(BASE + path, { method: "POST", headers: { "Content-Type": "application/json", ...headers }, body: typeof body === "string" ? body : JSON.stringify(body) });

const email = `e2e+${Date.now()}@example.org`;
const browser = await chromium.launch();
const consoleErrors = [];

await step("Startseite lädt mit Sicherheits-Headern", async () => {
  const res = await fetch(BASE + "/");
  assert(res.status === 200, `Status ${res.status}`);
  assert(res.headers.get("content-security-policy")?.includes("frame-ancestors 'none'"), "CSP fehlt");
  assert(res.headers.get("x-content-type-options") === "nosniff", "nosniff fehlt");
  const html = await res.text();
  assert(html.includes("Dein Weg zur ersten eigenen Immobilie"), "Claim fehlt");
});

for (const p of ["/immobilien-check", "/eigenkapitalrechner", "/finanzierungswissen", "/ratgeber", "/ratgeber/kaufnebenkosten-hessen-erklaert", "/ueber-das-projekt", "/termin", "/kontakt", "/impressum", "/datenschutz", "/widerruf", "/lp/paare", "/sitemap.xml", "/robots.txt"]) {
  await step(`Seite ${p} erreichbar`, async () => {
    const r = await fetch(BASE + p);
    assert(r.status === 200, `Status ${r.status}`);
  });
}

await step("robots.txt sperrt Indexierung vor Freigabe", async () => {
  const t = await (await fetch(BASE + "/robots.txt")).text();
  assert(/Disallow: \/\s/.test(t + "\n"), t);
});

const ctx = await browser.newContext({ viewport: { width: 390, height: 844 }, deviceScaleFactor: 2 });
const page = await ctx.newPage();
page.on("console", (m) => m.type() === "error" && consoleErrors.push(`${page.url()}: ${m.text()}`));

await step("Startseite mobil (Screenshot)", async () => {
  await page.goto(BASE + "/");
  await page.screenshot({ path: `${SHOTS}/home-mobile.png`, fullPage: false });
});

await step("Immobiliencheck durchlaufen und Anfrage mit Check-Daten senden", async () => {
  await page.goto(BASE + "/immobilien-check");
  await page.getByLabel("25 – 29").check();
  await page.getByLabel("Angestellt, unbefristet (nach Probezeit)").check();
  await page.getByLabel("Gemeinsam (z. B. mit Partner:in)").check();
  await page.getByRole("button", { name: "Weiter →" }).click();
  await page.getByRole("spinbutton", { name: /Nettoeinkommen/ }).fill("4200");
  await page.getByRole("button", { name: "Weiter →" }).click();
  await page.getByRole("spinbutton", { name: "Vorhandenes Eigenkapital" }).fill("15000");
  await page.getByRole("spinbutton", { name: "Monatliche Sparrate" }).fill("500");
  await page.getByRole("button", { name: "Weiter →" }).click();
  await page.getByLabel("In 1 – 3 Jahren").check();
  await page.getByLabel("Doppelhaushälfte / Reihenhaus").check();
  await page.getByLabel("Baunatal").check();
  await page.getByRole("button", { name: "Auswertung anzeigen" }).click();
  await page.getByText("Dein Immobilien-Startklar-Ergebnis").waitFor();
  const txt = await page.textContent("body");
  assert(txt.includes("33.000"), "3-Jahres-Prognose (15.000 + 36×500) fehlt");
  assert(txt.includes("Unverbindliches Beispiel"), "Disclaimer fehlt");
  await page.screenshot({ path: `${SHOTS}/check-result-mobile.png`, fullPage: false });
  await page.waitForTimeout(3200); // Spam-Schutz: Mindestzeit
  await page.getByLabel("Vorname *").fill("E2E");
  await page.getByLabel("E-Mail-Adresse *").fill(email);
  await page.locator('input[name="consent_contact"]').check();
  await page.locator('input[name="consent_check"]').check();
  await page.getByRole("button", { name: "Unverbindliches Erstgespräch anfragen" }).click();
  await page.getByText("Danke! Deine Anfrage ist angekommen.").waitFor({ timeout: 10000 });
});

let leadId;
let manageUrl;
await step("Lead in Datenbank mit Einwilligungsnachweis und Check-Daten", async () => {
  const lead = await prisma.lead.findFirst({ where: { email }, include: { consents: true } });
  assert(lead, "Lead nicht gefunden");
  leadId = lead.id;
  assert(lead.status === "CHECK_ABGESCHLOSSEN", lead.status);
  assert(lead.region === "Baunatal", lead.region);
  assert(lead.checkResult?.summary?.includes("Netto"), "Check-Zusammenfassung fehlt");
  assert(lead.consents.length === 2 && lead.consents.every((c) => c.textHash.length === 64), "Consents unvollständig");
  assert(lead.consents.every((c) => c.ipHash && !c.ipHash.includes(".")), "IP nicht gehasht");
  const n = await prisma.notification.count({ where: { leadId } });
  assert(n >= 1, "Keine interne Benachrichtigung");
  const log = await prisma.emailLog.findFirst({ where: { template: "anfrage.eingang" }, orderBy: { createdAt: "desc" } });
  assert(log?.status === "SKIPPED_NOT_CONFIGURED", `Mail-Status ${log?.status} (ohne SMTP darf nichts als gesendet gelten)`);
});

await step("Pflicht-Einwilligung fehlt → 400", async () => {
  const r = await post("/api/leads", { firstName: "X", email: "x@example.org", preferredChannel: "EMAIL", preferredTime: "Flexibel", consents: { KONTAKTAUFNAHME: false } }, { "x-forwarded-for": "198.51.100.1" });
  assert(r.status === 400, `Status ${r.status}`);
});

await step("Honeypot-Spam wird still verworfen", async () => {
  const before = await prisma.lead.count();
  const r = await post("/api/leads", { firstName: "Bot", email: "bot@example.org", preferredChannel: "EMAIL", preferredTime: "Flexibel", consents: { KONTAKTAUFNAHME: true }, website: "http://spam.example", startedAt: Date.now() - 10000 }, { "x-forwarded-for": "198.51.100.2" });
  assert(r.status === 200, `Status ${r.status}`);
  assert((await prisma.lead.count()) === before, "Spam-Lead gespeichert");
});

await step("Rate-Limit für Anfragen greift (max. 5/h je IP)", async () => {
  let last;
  for (let i = 0; i < 6; i++) last = await post("/api/leads", { firstName: "" }, { "x-forwarded-for": "198.51.100.9" });
  assert(last.status === 429, `Status ${last.status}`);
});

await step("KI-Assistent ohne API-Schlüssel: ehrlich 'nicht eingerichtet'", async () => {
  const g = await (await fetch(BASE + "/api/chat")).json();
  assert(g.configured === false, "configured sollte false sein");
  const r = await post("/api/chat", { message: "Hallo" });
  assert(r.status === 503, `Status ${r.status}`);
});

await step("Chat-Widget zeigt KI-Transparenzhinweis", async () => {
  await page.goto(BASE + "/");
  await page.getByRole("button", { name: "Fragen? KI-Assistent" }).click();
  await page.getByText("künstlichen Intelligenz").waitFor();
  await page.getByRole("button", { name: "Verstanden – Chat starten" }).click();
  await page.getByText("noch nicht freigeschaltet").waitFor();
});

await step("Terminseite im klar gekennzeichneten Demo-Modus", async () => {
  await page.goto(BASE + "/termin");
  await page.getByText("DEMO-MODUS").waitFor();
});

await step("Dashboard ohne Login → Weiterleitung", async () => {
  const r = await fetch(BASE + "/dashboard", { redirect: "manual" });
  assert(r.status === 307 || r.status === 302, `Status ${r.status}`);
  assert(r.headers.get("location")?.includes("/dashboard/login"), "Kein Redirect auf Login");
  const e = await fetch(BASE + "/api/export/content", { redirect: "manual" });
  assert(e.status !== 200, "Export ohne Login erreichbar");
});

await step("Falsches Passwort → 401", async () => {
  const r = await post("/api/auth/login", { email: process.env.ADMIN_EMAIL, password: "falsch-falsch-falsch" }, { "x-forwarded-for": "198.51.100.20" });
  assert(r.status === 401, `Status ${r.status}`);
});

await step("Login-Limit pro Konto greift auch bei wechselnden IPs", async () => {
  const target = `angriff+${Date.now()}@example.org`;
  let last = 0;
  for (let n = 0; n < 11; n++) {
    const r = await post("/api/auth/login", { email: target, password: "rate-" + n }, { "x-forwarded-for": `203.0.113.${n + 1}` });
    last = r.status;
  }
  assert(last === 429, "11. Versuch sollte 429 liefern, war " + last);
});

// Eigene (Test-)IP je Lauf, damit das Login-Limit pro IP wiederholte Testläufe nicht blockiert.
const runIp = () => `198.18.${Math.floor(Math.random() * 250)}.${Math.floor(Math.random() * 250) + 1}`;
const desk = await browser.newContext({ viewport: { width: 1366, height: 900 }, extraHTTPHeaders: { "x-forwarded-for": runIp() } });
const dp = await desk.newPage();
dp.on("console", (m) => m.type() === "error" && consoleErrors.push(`${dp.url()}: ${m.text()}`));
await step("Login, Lead-Liste, Notiz, Status, Wiedervorlage", async () => {
  await dp.goto(BASE + "/dashboard/login");
  await dp.getByLabel("E-Mail").fill(process.env.ADMIN_EMAIL);
  await dp.getByLabel("Passwort").fill(process.env.ADMIN_PASSWORD);
  await dp.getByRole("button", { name: "Anmelden" }).click();
  // Frisch geseedeter Admin landet zuerst auf „Mein Konto“ (Startpasswort ändern).
  await dp.waitForURL(/\/dashboard(\/konto)?$/);
  if (dp.url().endsWith("/konto")) await dp.goto(BASE + "/dashboard");
  await dp.getByRole("link", { name: "E2E" }).first().waitFor();
  await dp.screenshot({ path: `${SHOTS}/dashboard-leads.png` });
  await dp.goto(`${BASE}/dashboard/leads/${leadId}`);
  await dp.getByLabel("Notiz").fill("Erstkontakt per E-Mail geplant.");
  await dp.getByRole("button", { name: "Notiz speichern" }).click();
  await dp.getByText("Erstkontakt per E-Mail geplant.").waitFor();
  await dp.locator("#status").selectOption("NACHBEARBEITUNG");
  await dp.getByRole("button", { name: "Speichern", exact: true }).click();
  await dp.waitForTimeout(800);
  await dp.getByLabel("Titel").fill("Unterlagen nachfragen");
  await dp.getByLabel("Fällig am").fill("2026-12-01T10:00");
  await dp.getByRole("button", { name: "Hinzufügen" }).click();
  await dp.getByText("Unterlagen nachfragen").waitFor();
  const lead = await prisma.lead.findUnique({ where: { id: leadId }, include: { notes: true, followUps: true } });
  assert(lead.status === "NACHBEARBEITUNG", lead.status);
  assert(lead.notes.length === 1 && lead.followUps.length === 1, "Notiz/Wiedervorlage fehlt");
  await dp.screenshot({ path: `${SHOTS}/dashboard-lead.png`, fullPage: true });
});

await step("Content-Freigabe und CSV-Export", async () => {
  await dp.goto(BASE + "/dashboard/content?kanal=carousel");
  await dp.getByRole("button", { name: "Freigeben" }).first().click();
  await dp.waitForTimeout(800);
  const a = await prisma.contentApproval.findUnique({ where: { contentId: "car-01" } });
  assert(a?.status === "FREIGEGEBEN", `Status ${a?.status}`);
  const csv = await dp.evaluate(async () => (await fetch("/api/export/content")).text());
  assert(csv.split("\n").length > 50 && csv.includes("Kanal"), "CSV unvollständig");
});

await step("Systemstatus zeigt nicht eingerichtete Integrationen ehrlich an", async () => {
  await dp.goto(BASE + "/dashboard/system");
  await dp.getByText("Systemstatus & Integrationen").waitFor();
  const t = await dp.textContent("main");
  assert(t.includes("nicht eingerichtet"), "Status fehlt");
});

await step("Cal.com-Webhook: Signaturprüfung, Buchung, Storno", async () => {
  const bad = await post("/api/webhooks/calcom", { triggerEvent: "BOOKING_CREATED", payload: {} }, { "x-cal-signature-256": "00" });
  assert(bad.status === 401, `Bad sig → ${bad.status}`);
  const sign = (b) => createHmac("sha256", "e2e-secret").update(b).digest("hex");
  const created = JSON.stringify({ triggerEvent: "BOOKING_CREATED", payload: { uid: `uid-${Date.now()}`, type: "telefonat", title: "Telefonat", startTime: "2027-01-10T09:00:00Z", endTime: "2027-01-10T09:30:00Z", attendees: [{ email, name: "E2E Test" }] } });
  const r1 = await post("/api/webhooks/calcom", created, { "x-cal-signature-256": sign(created) });
  assert(r1.status === 200, `Create → ${r1.status}`);
  const uid = JSON.parse(created).payload.uid;
  let ap = await prisma.appointment.findUnique({ where: { externalId: uid } });
  assert(ap?.status === "GEBUCHT" && ap.type === "TELEFON" && ap.leadId === leadId, "Termin nicht korrekt angelegt");
  const cancel = JSON.stringify({ triggerEvent: "BOOKING_CANCELLED", payload: { uid } });
  await post("/api/webhooks/calcom", cancel, { "x-cal-signature-256": sign(cancel) });
  ap = await prisma.appointment.findUnique({ where: { externalId: uid } });
  assert(ap?.status === "STORNIERT", `Storno → ${ap?.status}`);
});

await step("Cron-Wartung: ohne Secret 401, mit Secret 200 inkl. Erinnerung", async () => {
  const r0 = await fetch(BASE + "/api/cron/maintenance");
  assert(r0.status === 401, `ohne Secret → ${r0.status}`);
  const r = await fetch(BASE + "/api/cron/maintenance", { headers: { authorization: `Bearer ${process.env.CRON_SECRET}` } });
  const j = await r.json();
  assert(r.status === 200 && j.ok, JSON.stringify(j));
  assert(j.reminders >= 1, "Fällige Wiedervorlage erzeugte keine Erinnerung");
});

await step("Widerruf per Link: Check-Daten löschen, dann alles löschen", async () => {
  // Neuen Verwaltungslink erzeugen (der Klartext-Token wird nur einmal angezeigt)
  const res = await post("/api/leads", { firstName: "Widerruf", email: `w+${email}`, preferredChannel: "EMAIL", preferredTime: "Flexibel", consents: { KONTAKTAUFNAHME: true, NEWSLETTER: true }, source: "kontakt", startedAt: Date.now() - 10000 }, { "x-forwarded-for": "198.51.100.30" });
  const j = await res.json();
  manageUrl = j.manageUrl;
  assert(manageUrl, "Kein Verwaltungslink");
  const token = new URL(manageUrl).searchParams.get("token");
  const l = await prisma.lead.findFirst({ where: { email: `w+${email}` }, include: { consents: true } });
  assert(l.consents.find((c) => c.purpose === "NEWSLETTER")?.state === "AUSSTEHEND_DOI", "DOI-Status fehlt");
  await page.goto(`${BASE}/widerruf?token=${token}`);
  // Selbstauskunft (Art. 15/20): Download enthält die eigenen Daten, aber keine Token-Hashes
  const [dl] = await Promise.all([page.waitForEvent("download"), page.getByRole("button", { name: /Meine gespeicherten Daten herunterladen/ }).click()]);
  assert(/^immobilien-startklar-auskunft-Widerruf-\d{4}-\d{2}-\d{2}\.json$/.test(dl.suggestedFilename()), "Dateiname: " + dl.suggestedFilename());
  const exported = JSON.parse(readFileSync(await dl.path(), "utf8"));
  assert(exported.kontaktdaten.email === `w+${email}`, "Export enthält falsche E-Mail");
  assert(exported.einwilligungen.length === 2, "Export: Einwilligungen fehlen");
  const raw = JSON.stringify(exported);
  assert(!raw.includes("manageTokenHash") && !raw.includes("doiTokenHash") && !raw.includes(token), "Export enthält Token-Daten");
  assert((await post("/api/consent/export", { token: "x".repeat(40) })).status === 404, "ungültiger Token sollte 404 liefern");
  await page.getByRole("button", { name: /Informations-E-Mails abbestellen/ }).click();
  await page.getByText("Du erhältst keine Informations-E-Mails mehr.").waitFor();
  const c = await prisma.consent.findFirst({ where: { leadId: l.id, purpose: "NEWSLETTER" } });
  assert(c.state === "WIDERRUFEN" && c.revokedAt, "Newsletter nicht widerrufen");
  const del = await post("/api/consent/manage", { token, action: "alles" });
  assert(del.status === 200, `Löschen → ${del.status}`);
  assert(!(await prisma.lead.findUnique({ where: { id: l.id } })), "Lead nicht gelöscht");
  const again = await post("/api/consent/manage", { token, action: "alles" });
  assert(again.status === 404, "Token nach Löschung noch gültig");
  assert((await post("/api/consent/export", { token })).status === 404, "Export nach Löschung noch möglich");
});

await step("Datenauskunft im Dashboard: nur eingeloggt, vollständig, protokolliert", async () => {
  const anon = await fetch(`${BASE}/api/export/lead/${leadId}`, { redirect: "manual" });
  assert(anon.status !== 200, "Export ohne Login möglich: " + anon.status);
  const r = await dp.request.get(`${BASE}/api/export/lead/${leadId}`);
  assert(r.status() === 200, "Export eingeloggt → " + r.status());
  assert(/attachment; filename="immobilien-startklar-auskunft-/.test(r.headers()["content-disposition"] ?? ""), "kein Download-Header");
  const d = await r.json();
  assert(d.kontaktdaten.vorname === "E2E" && d.checkAngaben && d.notizen.length >= 1 && d.wiedervorlagen.length >= 1, "Export unvollständig");
  const log = await prisma.auditLog.findFirst({ where: { action: "auskunft.export", entityId: leadId } });
  assert(log, "Export nicht im Audit-Log");
  await dp.goto(`${BASE}/dashboard/leads/${leadId}`);
  await dp.getByRole("link", { name: "Datenauskunft herunterladen" }).waitFor();
});

await step("WhatsApp-Button standardmäßig aus (erst nach Registrierung aktivieren)", async () => {
  const html = await (await fetch(BASE + "/kontakt")).text();
  assert(!html.includes("Per WhatsApp schreiben") && !html.includes("wa.me/"), "WhatsApp-Button sichtbar, obwohl nicht konfiguriert");
  const ds = await (await fetch(BASE + "/datenschutz")).text();
  assert(!ds.includes("Kontakt per WhatsApp"), "WhatsApp-Abschnitt in Datenschutz, obwohl nicht aktiv");
});

await step("Lead manuell aus WhatsApp anlegen: Nachweis, Datenschutz-Link, ohne E-Mail", async () => {
  await dp.goto(BASE + "/dashboard");
  await dp.getByRole("link", { name: "+ Lead manuell anlegen" }).click();
  await dp.waitForURL(/\/dashboard\/leads\/neu$/);
  await dp.getByLabel("Vorname *").fill("E2E-WhatsApp");
  await dp.getByLabel("Telefon / WhatsApp-Nummer").fill("0176 1234 5678");
  await dp.getByLabel("Region").fill("Baunatal");
  await dp.getByLabel("Anliegen (kurz)").fill("Frage zu Eigenkapital");
  // Ohne Bestätigung „selbst Kontakt aufgenommen“ verhindert der Browser das Absenden
  await dp.getByRole("button", { name: "Lead anlegen" }).click();
  assert((await dp.getByText("Lead angelegt.").count()) === 0, "Lead ohne Bestätigung angelegt");
  await dp.getByLabel(/selbst/).check();
  await dp.getByRole("button", { name: "Lead anlegen" }).click();
  await dp.getByText("Lead angelegt.").waitFor();
  const manage = await dp.locator("p.font-mono").innerText();
  assert(/\/widerruf\?token=/.test(manage), "kein Datenschutz-Link angezeigt");
  const wa = await dp.getByRole("link", { name: /Antwort mit Datenschutz-Link in WhatsApp öffnen/ }).getAttribute("href");
  assert(wa.startsWith("https://wa.me/4917612345678?text=") && decodeURIComponent(wa).includes("/widerruf?token="), "WhatsApp-Antwortlink falsch: " + wa);
  const l = await prisma.lead.findFirst({ where: { firstName: "E2E-WhatsApp" }, orderBy: { createdAt: "desc" }, include: { consents: true, notes: true } });
  assert(l && l.email === null && l.phone === "+4917612345678" && l.source === "manuell:whatsapp" && l.preferredChannel === "WHATSAPP", "Lead-Daten falsch");
  assert(l.consents.length === 1 && l.consents[0].purpose === "KONTAKTAUFNAHME" && l.consents[0].textVersion.startsWith("manuell-"), "Nachweis fehlt");
  assert(l.notes.some((n) => n.body.includes("selbst über WhatsApp Kontakt aufgenommen")), "Nachweis-Notiz fehlt");
  // Datenschutz-Link funktioniert auch ohne E-Mail-Adresse (Auskunft)
  const token = new URL(manage).searchParams.get("token");
  const ex = await post("/api/consent/export", { token });
  assert(ex.status === 200 && (await ex.json()).kontaktdaten.email === null, "Auskunft für Lead ohne E-Mail fehlgeschlagen");
  await dp.goto(`${BASE}/dashboard/leads/${l.id}`);
  await dp.getByRole("link", { name: "WhatsApp öffnen" }).waitFor();
});

await step("Barrierefreiheit: keine axe-Verstöße (WCAG 2.2 AA) auf öffentlichen Seiten und im Dashboard", async () => {
  const axeSrc = readFileSync(createRequire(import.meta.url).resolve("axe-core/axe.min.js"), "utf8");
  const found = [];
  const audit = async (pg, path) => {
    await pg.goto(BASE + path);
    await pg.waitForLoadState("networkidle");
    await pg.locator("main").first().waitFor();
    await pg.waitForFunction(() => !document.body.innerText.includes("Lädt …"));
    await pg.addScriptTag({ content: axeSrc });
    const v = await pg.evaluate(async () =>
      (await window.axe.run(document, { runOnly: ["wcag2a", "wcag2aa", "wcag21a", "wcag21aa", "wcag22aa"] })).violations.map(
        (x) => `${x.id} (${x.nodes.length}×: ${x.nodes[0]?.target.join(" ")})`,
      ),
    );
    for (const x of v) found.push(`${path}: ${x}`);
  };
  const pub = await browser.newPage({ viewport: { width: 390, height: 844 } });
  for (const p of ["/", "/immobilien-check", "/eigenkapitalrechner", "/finanzierungswissen", "/ratgeber", "/ueber-das-projekt", "/termin", "/kontakt", "/impressum", "/datenschutz", "/widerruf", "/lp/berufseinsteiger", "/dashboard/login"]) {
    await audit(pub, p);
  }
  await pub.close();
  for (const p of ["/dashboard", `/dashboard/leads/${leadId}`, "/dashboard/leads/neu", "/dashboard/content", "/dashboard/benutzer", "/dashboard/system", "/dashboard/konto"]) {
    await audit(dp, p);
  }
  assert(found.length === 0, found.join(" | "));
});

await step("Passwort: Startpasswort erzwingt Änderung, alte Sitzungen werden ungültig, Admin-Reset", async () => {
  const uEmail = `e2e-berater+${Date.now()}@example.org`;
  const start = "Startpasswort-E2E-123";
  const own = "Eigene-Passphrase-Sommer-Kassel-42";
  await dp.goto(BASE + "/dashboard/benutzer");
  await dp.getByLabel("Name", { exact: true }).fill("E2E Beratung");
  await dp.getByLabel("E-Mail", { exact: true }).fill(uEmail);
  await dp.getByLabel("Passwort", { exact: true }).fill(start);
  await dp.getByRole("button", { name: "Benutzer anlegen" }).click();
  await dp.getByText(uEmail).waitFor();

  const login = async (pw) => {
    const c = await browser.newContext({ extraHTTPHeaders: { "x-forwarded-for": runIp() } });
    const pg = await c.newPage();
    await pg.goto(BASE + "/dashboard/login");
    await pg.getByLabel("E-Mail").fill(uEmail);
    await pg.getByLabel("Passwort").fill(pw);
    await pg.getByRole("button", { name: "Anmelden" }).click();
    await pg.waitForURL(/\/dashboard(\/konto)?$/);
    return { c, pg };
  };
  const a = await login(start);
  assert(a.pg.url().endsWith("/dashboard/konto"), "Startpasswort sollte auf /dashboard/konto führen, war " + a.pg.url());
  await a.pg.getByText("Bitte eigenes Passwort setzen").waitFor();
  const b = await login(start); // zweite Sitzung (anderes Gerät)

  const fill = async (cur, next, rep) => {
    await a.pg.getByLabel("Aktuelles Passwort").fill(cur);
    await a.pg.getByLabel("Neues Passwort", { exact: true }).fill(next);
    await a.pg.getByLabel("Neues Passwort wiederholen").fill(rep);
    await a.pg.getByRole("button", { name: "Passwort speichern" }).click();
  };
  await fill("falsch-falsch-falsch", own, own);
  await a.pg.getByText("Das aktuelle Passwort ist falsch.").waitFor();
  await fill(start, own, own + "x");
  await a.pg.getByText("stimmen nicht überein").waitFor();
  await fill(start, "zu-kurz", "zu-kurz");
  // Browser-Validierung (minLength) verhindert das Absenden – Formular bleibt ohne Erfolgsmeldung
  assert((await a.pg.getByText("Passwort geändert").count()) === 0, "zu kurzes Passwort wurde angenommen");
  await fill(start, own, own);
  await a.pg.getByText("Passwort geändert. Andere Sitzungen wurden abgemeldet.").waitFor();

  // Aktuelle Sitzung bleibt gültig, Banner ist weg
  await a.pg.goto(BASE + "/dashboard");
  await a.pg.getByRole("heading").first().waitFor();
  assert(a.pg.url().endsWith("/dashboard"), "eigene Sitzung sollte gültig bleiben");
  assert((await a.pg.getByText("Bitte eigenes Passwort setzen").count()) === 0, "Banner noch sichtbar");
  // Zweite Sitzung ist abgemeldet
  await b.pg.goto(BASE + "/dashboard");
  await b.pg.waitForURL(/\/dashboard\/login/);
  // Altes Passwort funktioniert nicht mehr
  const old = await post("/api/auth/login", { email: uEmail, password: start }, { "x-forwarded-for": "198.51.100.31" });
  assert(old.status === 401, "altes Passwort sollte 401 liefern, war " + old.status);

  // Admin-Reset: Sitzung des Benutzers endet, Startpasswort-Pflicht wieder aktiv
  const u = await prisma.user.findUniqueOrThrow({ where: { email: uEmail } });
  await dp.goto(BASE + "/dashboard/benutzer");
  const row = dp.locator("tr", { hasText: uEmail });
  await row.getByText("Passwort zurücksetzen").click();
  await row.getByLabel(/Neues Startpasswort/).fill("Reset-Passwort-E2E-456");
  await row.getByRole("button", { name: "Setzen" }).click();
  await row.getByText("Startpasswort").first().waitFor();
  const after = await prisma.user.findUniqueOrThrow({ where: { email: uEmail } });
  assert(after.sessionVersion === u.sessionVersion + 1 && after.mustChangePassword, "Reset nicht gespeichert");
  await a.pg.goto(BASE + "/dashboard");
  await a.pg.waitForURL(/\/dashboard\/login/);
  await a.c.close();
  await b.c.close();
  // Testkonto wieder sperren
  await prisma.user.update({ where: { id: u.id }, data: { active: false } });
});

await step("Keine Konsolenfehler im Browser", async () => {
  const relevant = consoleErrors.filter((e) => !e.includes("503") && !e.includes("Failed to load resource"));
  assert(relevant.length === 0, relevant.join(" | "));
});

await browser.close();
await prisma.$disconnect();
console.log(results.join("\n"));
console.log(`\n${results.length - failures}/${results.length} Schritte erfolgreich`);
process.exit(failures ? 1 : 0);
