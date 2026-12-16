/**
 * Exportiert das Content-System nach docs/content/ (Markdown + CSV), damit Beiträge
 * außerhalb der App geprüft, an Compliance weitergegeben oder in ein Planungstool
 * importiert werden können. Veröffentlicht NICHTS.
 *
 *   npm run content:export            # Redaktionsplan ab dem nächsten Montag
 *   npm run content:export 2027-01-04 # Redaktionsplan ab einem bestimmten Montag
 */
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { allSocial, channelLabel, editorialCalendar, phaseOneCta, phaseOneItem, themes, type SocialItem } from "../src/content/social";
import { campaigns, landingVariants } from "../src/content/campaigns";
import { articles } from "../src/content/articles";

const outDir = join(process.cwd(), "docs", "content");
mkdirSync(outDir, { recursive: true });

function csvCell(v: string | number) {
  const s = String(v);
  return /[";\n]/.test(s) ? `"${s.replace(/"/g, '""')}"` : s;
}
// Semikolon als Trenner, damit deutsches Excel die Datei direkt korrekt öffnet.
function toCsv(rows: (string | number)[][]) {
  return "﻿" + rows.map((r) => r.map(csvCell).join(";")).join("\n") + "\n";
}

function nextMonday(from = new Date()) {
  const d = new Date(Date.UTC(from.getFullYear(), from.getMonth(), from.getDate()));
  const add = (8 - d.getUTCDay()) % 7 || 7;
  d.setUTCDate(d.getUTCDate() + add);
  return d;
}

const arg = process.argv[2];
const start = arg ? new Date(`${arg}T00:00:00Z`) : nextMonday();
if (Number.isNaN(start.getTime())) {
  console.error(`Ungültiges Datum: ${arg} (erwartet YYYY-MM-DD)`);
  process.exit(1);
}

// 1) Alle Social-Beiträge als CSV
writeFileSync(
  join(outDir, "social-beitraege.csv"),
  toCsv([
    ["ID", "Kanal", "Thema", "Hook", "Inhalt", "Slides", "CTA (nach Registrierung)", "CTA Phase 1 (nur Wissen)", "Bildidee", "Hashtags", "Status"],
    ...allSocial.map((i) => [
      i.id,
      channelLabel[i.channel],
      themes[i.theme].label,
      i.hook,
      i.content,
      (i.slides ?? []).join(" | "),
      i.cta,
      phaseOneCta(i),
      i.imageIdea,
      i.hashtags.join(" "),
      "ENTWURF – Freigabe erforderlich",
    ]),
  ]),
);

// 2) Social-Beiträge als lesbares Markdown, gruppiert nach Kanal
const byChannel = new Map<string, SocialItem[]>();
for (const i of allSocial) byChannel.set(i.channel, [...(byChannel.get(i.channel) ?? []), i]);
let md = `# Social-Media-Beiträge (Entwürfe)\n\n> Status aller Beiträge: **ENTWURF**. Nichts wird automatisch veröffentlicht. Vor Veröffentlichung Freigabe im Dashboard und Werbemittelfreigabe (Compliance) einholen.\n\n`;
for (const [ch, items] of byChannel) {
  md += `## ${channelLabel[ch as SocialItem["channel"]]} (${items.length})\n\n`;
  for (const i of items) {
    md += `### ${i.id} · ${themes[i.theme].label}\n\n**Hook:** ${i.hook}\n\n${i.content}\n\n`;
    if (i.slides?.length) md += i.slides.map((s, n) => `${n + 1}. ${s}`).join("\n") + "\n\n";
    const p1 = phaseOneItem(i);
    if (p1.hook !== i.hook || p1.content !== i.content) md += `**Phase-1-Text (bis zur Registrierung verwenden):** ${p1.hook} ${p1.content}\n\n`;
    md += `**CTA Phase 1 (nur Wissen, sofort nutzbar):** ${phaseOneCta(i)}\n\n**CTA nach Registrierung:** ${i.cta}\n\n**Bildidee:** ${i.imageIdea}\n\n**Hashtags:** ${i.hashtags.join(" ")}\n\n---\n\n`;
  }
}
writeFileSync(join(outDir, "social-beitraege.md"), md);

// 3) Redaktionsplan
const cal = editorialCalendar(start);
writeFileSync(
  join(outDir, "redaktionsplan.csv"),
  toCsv([
    ["Datum", "Wochentag", "Kanal", "ID", "Thema", "Hook"],
    ...cal.map((e) => [e.date, e.weekday, channelLabel[e.item.channel], e.item.id, themes[e.item.theme].label, e.item.hook]),
  ]),
);

// 4) Kampagnen + Landingpages + Artikel
let k = `# Kampagnen & Landingpages\n\n> Budgets sind Platzhalter – Entscheidung und Freigabe durch den Betreiber. Keine Anzeige ohne Compliance-Freigabe schalten.\n\n`;
for (const c of campaigns) {
  k += `## ${c.id} · ${c.name}\n\n- **Ziel:** ${c.goal}\n- **Kanäle:** ${c.channels.join(", ")}\n- **Zielgruppe:** ${c.audience}\n- **Landingpage:** ${c.landing}\n- **Laufzeit:** ${c.duration}\n- **Budget:** ${c.budget}\n\n**Anzeigentexte**\n\n`;
  k += c.adCopies.map((a) => `- _${a.headline}_ – ${a.text} [${a.cta}]`).join("\n");
  k += `\n\n**Creatives:** ${c.creatives.join(", ")}\n\n**KPIs:** ${c.kpis.join(", ")}\n\n**Compliance:** ${c.compliance.join(", ")}\n\n---\n\n`;
}
k += `## Landingpages\n\n`;
for (const l of landingVariants) k += `- \`/lp/${l.slug}\` – ${l.headline} (Zielgruppe: ${l.audience})\n`;
k += `\n## Ratgeber-Artikel\n\n`;
for (const a of articles) k += `- \`/ratgeber/${a.slug}\` – ${a.title} (Stand ${a.updated})\n`;
writeFileSync(join(outDir, "kampagnen.md"), k);

console.log(
  `Export nach ${outDir}: ${allSocial.length} Beiträge, ${cal.length} Kalendereinträge ab ${start.toISOString().slice(0, 10)}, ${campaigns.length} Kampagnen, ${landingVariants.length} Landingpages, ${articles.length} Artikel.`,
);
