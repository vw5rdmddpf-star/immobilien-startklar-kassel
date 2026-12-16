/**
 * Erzeugt die 10 Instagram-Karussells (Phase 1, nur Wissensinhalte) als PNG-Slides
 * im Format 1080 × 1350 (4:5) nach docs/social/karussells/<id>/NN.png.
 * Aufruf: node scripts/social-carousels.mjs   (benötigt Playwright mit Chromium)
 *
 * Inhaltsregeln: keine Preise/Marktdaten, keine Beratungs- oder Terminangebote,
 * Prozentsätze nur als gekennzeichnete Erfahrungswerte bzw. gesetzliche Werte.
 */
import { createRequire } from "node:module";
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const { chromium } = createRequire(import.meta.url)("playwright");
const root = process.cwd();
const outRoot = join(root, "docs", "social", "karussells");
const signet = readFileSync(join(root, "public", "logo-signet.svg"), "utf8");

const END_SAVE = { title: "Speichern &\n*teilen*", text: "Schick das an die Person, mit der du irgendwann kaufen willst." };
const END_CALC = { title: "Rechne mit\n*deinen* Zahlen", text: "Speichern und heute Abend in Ruhe nachrechnen." };
const END_FOLLOW = { title: "Folge für\n*mehr Klartext*", text: "Jede Woche neues Wissen zur ersten eigenen Immobilie." };
const END_ASK = { title: "Deine Frage in\ndie *Kommentare*", text: "Die meistgestellten Fragen beantworten wir als Video." };

export const carousels = [
  {
    id: "car-01", kicker: "Erste Immobilie", title: "Dein *Fahrplan*\nzur ersten\nImmobilie", sub: "7 Schritte – wisch dich durch →",
    slides: [
      ["Warum & wann?", "Was willst du – und bis wann? Ein Zeitrahmen macht aus einem Traum ein Ziel."],
      ["Finanzen im Überblick", "Einnahmen, Fixkosten, laufende Kredite: erst der ehrliche Blick auf die Zahlen."],
      ["Eigenkapital aufbauen", "Feste Sparrate, getrennt vom Notgroschen. Jeden Monat, automatisch."],
      ["Nebenkosten verstehen", "Grunderwerbsteuer, Notar, Grundbuch, ggf. Makler – sie kommen zum Kaufpreis dazu."],
      ["Situation ehrlich prüfen", "Wie sicher ist dein Einkommen? Was ändert sich in den nächsten Jahren?"],
      ["Suche & Lage", "Kriterien vorher festlegen, dann suchen. Die Lage kannst du später nicht ändern."],
      ["Finanzierung & Notar", "Angebote vergleichen, Vertrag prüfen, beurkunden. Kein Schritt unter Zeitdruck."],
    ],
    end: END_SAVE,
  },
  {
    id: "car-02", kicker: "Kaufnebenkosten Hessen", title: "Was zum\nKaufpreis\n*dazukommt*", sub: "Mit Modellrechnung · Stand 12/2026 →",
    slides: [
      ["Grunderwerbsteuer: 6 %", "So hoch ist sie in Hessen (Stand 12/2026). Sie fällt auf den Kaufpreis an."],
      ["Notar: ca. 1,5 %", "Erfahrungswert für Beurkundung und Abwicklung. Der genaue Betrag richtet sich nach dem Gerichts- und Notarkostengesetz."],
      ["Grundbuch: ca. 0,5 %", "Erfahrungswert für Eintragung von Eigentum und Grundschuld."],
      ["Makler: ggf. dazu", "Bei Wohnungen und Einfamilienhäusern zahlst du als Käufer:in höchstens so viel wie die verkaufende Seite."],
      ["Beispiel: 300.000 €", "Grunderwerbsteuer 18.000 €\nNotar ca. 4.500 €\nGrundbuch ca. 1.500 €\n= rund 24.000 € ohne Makler\n(Modellrechnung)"],
      ["Tipp", "Die Nebenkosten möglichst aus Eigenkapital zahlen – sie erhöhen nicht den Wert der Immobilie."],
    ],
    end: END_CALC,
  },
  {
    id: "car-03", kicker: "Eigenkapital", title: "8 Wege,\n*Eigenkapital*\naufzubauen", sub: "Wisch dich durch →",
    slides: [
      ["Ziel festlegen", "Eine konkrete Summe und ein Datum. „Irgendwann mal“ ist kein Ziel."],
      ["Zuerst sparen", "Dauerauftrag am Gehaltstag – nicht sparen, was am Monatsende übrig ist."],
      ["Notgroschen trennen", "Eigenes Konto für die Reserve, damit das Eigenkapital nicht angegriffen wird."],
      ["Fixkosten checken", "Abos, Handy, Versicherungen, Strom: einmal im Jahr alles prüfen."],
      ["Gehaltserhöhung nutzen", "Einen Teil jeder Erhöhung direkt in die Sparrate stecken."],
      ["Konsumkredite abbauen", "Ratenkredite und Dispo kosten Zinsen und verringern deinen Spielraum."],
      ["Förderungen recherchieren", "Programme von Bund und Land ändern sich – Bedingungen immer aktuell beim Förderinstitut nachlesen."],
      ["Sparweg zum Zeitrahmen", "Passt die Sparrate zum Ziel? Wenn nicht: Ziel, Zeit oder Rate anpassen."],
    ],
    end: END_CALC,
  },
  {
    id: "car-04", kicker: "Bankdeutsch → Deutsch", title: "8 Begriffe,\ndie du *kennen*\nsolltest", sub: "Baufinanzierung einfach erklärt →",
    slides: [
      ["Annuität", "Die gleichbleibende Rate aus Zins und Tilgung. Der Zinsanteil sinkt, der Tilgungsanteil steigt."],
      ["Sollzins", "Der reine Zins auf das Darlehen – ohne weitere Kosten."],
      ["Effektivzins", "Zins inklusive bestimmter Nebenkosten des Kredits. Besser zum Vergleichen."],
      ["Zinsbindung", "So lange bleibt der Zins fest. Danach wird neu verhandelt."],
      ["Tilgung", "Der Teil der Rate, der die Schuld tatsächlich verringert."],
      ["Sondertilgung", "Zusätzliche Rückzahlungen außer der Reihe – wenn der Vertrag sie erlaubt."],
      ["Restschuld", "Was nach Ende der Zinsbindung noch offen ist."],
      ["Grundschuld", "Die Sicherheit für die Bank, eingetragen im Grundbuch."],
    ],
    end: END_FOLLOW,
  },
  {
    id: "car-05", kicker: "Mieten oder Kaufen", title: "5 *ehrliche*\nFragen vor\nder Entscheidung", sub: "Es gibt kein Richtig oder Falsch →",
    slides: [
      ["Wie lange bleibe ich?", "Kaufen ist auf viele Jahre angelegt. Ein baldiger Umzug macht es teuer."],
      ["Wie stabil ist mein Leben?", "Job, Partnerschaft, Familienplanung – was ist absehbar, was nicht?"],
      ["Kenne ich alle Kosten?", "Nebenkosten, Instandhaltung, Hausgeld: Eigentum kostet mehr als die Rate."],
      ["Spare ich als Mieter:in?", "Mieten kann sich lohnen – wenn die Differenz wirklich angelegt wird."],
      ["Was ist mir wichtig?", "Freiheit oder eigene vier Wände? Auch Gefühle gehören in die Rechnung."],
    ],
    end: END_ASK,
  },
  {
    id: "car-06", kicker: "Häufige Fehler", title: "7 Fehler bei\nder *ersten*\nFinanzierung", sub: "Und wie du sie vermeidest →",
    slides: [
      ["Nebenkosten unterschätzt", "In Hessen allein 6 % Grunderwerbsteuer – plus Notar, Grundbuch, ggf. Makler."],
      ["Puffer verbraucht", "Alles reingesteckt? Dann wird die erste Reparatur zum Problem."],
      ["Rate zu knapp", "Rate am Limit lässt keinen Spielraum für Veränderungen."],
      ["Instandhaltung vergessen", "Dach, Heizung, Fenster: als Eigentümer:in zahlst du selbst. Rücklagen einplanen."],
      ["Zinsbindung unpassend", "Die Zinsbindung sollte zu deiner Planung passen – nicht nur zum günstigsten Angebot."],
      ["Nur auf den Zins geschaut", "Tilgung, Sondertilgung und Flexibilität zählen genauso."],
      ["Zu spät angefangen", "Wer erst plant, wenn das Traumobjekt da ist, steht unter Zeitdruck."],
    ],
    end: END_SAVE,
  },
  {
    id: "car-07", kicker: "Checkliste", title: "Diese *Unterlagen*\nbrauchst du\noft", sub: "Früh sammeln spart Stress →",
    slides: [
      ["Ausweis", "Gültiger Personalausweis oder Reisepass."],
      ["Gehaltsnachweise", "Meist die letzten Gehaltsabrechnungen, bei Selbstständigen Steuerunterlagen."],
      ["Kontoauszüge", "Zeigen, wie Einnahmen und Ausgaben tatsächlich laufen."],
      ["Eigenkapitalnachweis", "Kontostände von Spar- und Anlagekonten."],
      ["Kreditübersicht", "Laufende Kredite, Leasing, Ratenkäufe – mit Restschuld und Rate."],
      ["Objektunterlagen", "Exposé, Grundbuchauszug, Grundrisse, bei Wohnungen Teilungserklärung und Protokolle."],
    ],
    end: END_SAVE,
    note: "Welche Unterlagen genau verlangt werden, legt der jeweilige Kreditgeber fest.",
  },
  {
    id: "car-08", kicker: "Kassel & Umgebung", title: "Wohnort rund\num Kassel:\n*5 Kriterien*", sub: "Ganz ohne Preise →",
    slides: [
      ["Arbeitsweg", "Teste ihn zur Rushhour – mit Auto, Bahn oder Rad."],
      ["Anbindung", "Bus und Tram auch abends und am Wochenende?"],
      ["Infrastruktur", "Einkaufen, Kita, Schule, Ärzte: Wie weit ist es wirklich?"],
      ["Wohnform", "Wohnung, Reihenhaus, Einfamilienhaus – was passt zu deinem Alltag?"],
      ["Zukunftsperspektive", "Was ist in der Gegend geplant? Bebauungspläne kannst du bei der Gemeinde einsehen."],
    ],
    end: END_ASK,
  },
  {
    id: "car-09", kicker: "Gemeinsam kaufen", title: "Checkliste\nfür *Paare*", sub: "Bevor ihr gemeinsam kauft →",
    slides: [
      ["Offen über Geld reden", "Einkommen, Schulden, Sparverhalten – alles auf den Tisch."],
      ["Ziele abstimmen", "Wie viele Zimmer, welche Lage, welcher Zeitrahmen?"],
      ["Eigentumsanteile klären", "Wer bringt wie viel ein? Das gehört schriftlich festgehalten."],
      ["Absicherung bedenken", "Was passiert bei Krankheit, Jobverlust oder Trennung?"],
      ["Gemeinsam sparen", "Ein gemeinsames Sparkonto macht Fortschritt sichtbar."],
    ],
    end: END_SAVE,
  },
  {
    id: "car-10", kicker: "Eigenkapital", title: "Deine *Sparrate*\nin 3 Schritten", sub: "Einfache Formel →",
    slides: [
      ["Ziel festlegen", "Wie viel Eigenkapital willst du haben? Zum Beispiel: mindestens die Nebenkosten."],
      ["Zeitraum bestimmen", "In wie vielen Monaten willst du so weit sein?"],
      ["Lücke ÷ Monate", "Ziel minus vorhandenes Erspartes, geteilt durch die Monate."],
      ["Beispiel", "24.000 € Lücke ÷ 48 Monate\n= 500 € im Monat (ohne Zinsen)."],
      ["Zu hoch?", "Drei Stellschrauben: Zeitraum verlängern, Ziel anpassen, Ausgaben senken."],
    ],
    end: END_CALC,
  },
];

const esc = (s) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;");
const fmt = (s) => esc(s).replace(/\*(.+?)\*/g, "<em>$1</em>").replace(/\n/g, "<br>");

const base = `
  * { margin: 0; box-sizing: border-box; }
  body { width: 1080px; height: 1350px; overflow: hidden; font-family: Inter, sans-serif; position: relative; }
  .dark { color: #fff; background: radial-gradient(1000px 700px at 85% 5%, #1f4a75 0%, rgba(31,74,117,0) 60%), linear-gradient(170deg, #17395b 0%, #102b46 50%, #0a1c2f 100%); }
  .light { color: #102b46; background: #f1f4f6; }
  .brand { position: absolute; left: 80px; top: 72px; display: flex; align-items: center; gap: 18px; }
  .brand svg { width: 64px; height: 64px; border-radius: 16px; }
  .brand b { font-family: "Plus Jakarta Sans"; font-weight: 800; letter-spacing: .06em; font-size: 24px; }
  .brand b i { font-style: normal; color: #2a95d3; }
  .brand small { display: block; font-weight: 600; letter-spacing: .32em; font-size: 15px; margin-top: 4px; opacity: .75; }
  .roof { position: absolute; right: -120px; bottom: -40px; width: 620px; opacity: .10; }
  .kicker { display: inline-block; padding: 12px 24px; border-radius: 999px; font-weight: 600; font-size: 28px;
    background: rgba(42,149,211,.18); color: #bfe0f4; border: 2px solid rgba(42,149,211,.45); }
  .light .kicker { background: #dceefa; color: #0f5d8c; border-color: #a9d2ec; }
  h1 { font-family: "Plus Jakarta Sans"; font-weight: 800; letter-spacing: -.02em; }
  h1 em { font-style: normal; color: #2a95d3; }
  .light h1 em { color: #1374ae; }
  .page { position: absolute; right: 80px; top: 86px; font-weight: 600; font-size: 24px; opacity: .6; }
  .foot { position: absolute; left: 80px; right: 80px; bottom: 64px; font-size: 22px; opacity: .65; display: flex; justify-content: space-between; }
`;

const shell = (cls, inner, page, total) => `<!doctype html><html lang="de"><head><meta charset="utf-8">
<link href="https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@700;800&family=Inter:wght@500;600&display=block" rel="stylesheet">
<style>${base}
  .cover .box { position: absolute; left: 80px; right: 110px; top: 330px; }
  .cover h1 { margin-top: 40px; font-size: 104px; line-height: 1.04; }
  .cover .sub { margin-top: 44px; font-size: 36px; color: #d7e6f2; font-weight: 500; }
  .pt .num { position: absolute; left: 80px; top: 250px; font-family: "Plus Jakarta Sans"; font-weight: 800; font-size: 200px; line-height: 1; color: #1374ae; opacity: .9; }
  .pt .box { position: absolute; left: 80px; right: 90px; top: 500px; }
  .pt h1 { font-size: 76px; line-height: 1.08; }
  .pt p { margin-top: 40px; font-size: 40px; line-height: 1.42; font-weight: 500; color: #29445f; }
  .end .box { position: absolute; left: 80px; right: 110px; top: 380px; }
  .end h1 { font-size: 96px; line-height: 1.05; }
  .end p { margin-top: 44px; font-size: 38px; line-height: 1.4; color: #d7e6f2; font-weight: 500; }
  .end .hint { margin-top: 70px; font-size: 26px; color: #9fb6ca; line-height: 1.4; }
</style></head><body class="${cls}">
  <div class="brand">${signet}<div><b>IMMOBILIEN<i>-</i>STARTKLAR</b><small>KASSEL</small></div></div>
  ${page ? `<div class="page">${page}/${total}</div>` : ""}
  ${inner}
  <div class="foot"><span>Allgemeine Info · keine Beratung</span><span>${page && page < total ? "wischen →" : ""}</span></div>
</body></html>`;

const roof = `<svg class="roof" viewBox="0 0 48 48" aria-hidden="true"><path d="M9 24.5 24 12l15 12.5" fill="none" stroke="#2a95d3" stroke-width="3.6" stroke-linecap="round" stroke-linejoin="round"/></svg>`;

function slidesFor(c) {
  const total = c.slides.length + 2;
  const out = [];
  out.push(shell("dark cover", `${roof}<div class="box"><span class="kicker">${esc(c.kicker)}</span><h1>${fmt(c.title)}</h1><p class="sub">${esc(c.sub)}</p></div>`, 1, total));
  c.slides.forEach(([h, t], i) => {
    out.push(shell("light pt", `<div class="num">${String(i + 1).padStart(2, "0")}</div><div class="box"><h1>${esc(h)}</h1><p>${fmt(t)}</p></div>`, i + 2, total));
  });
  const hint = c.note ? `<p class="hint">${esc(c.note)}</p>` : `<p class="hint">Allgemeine Informationen, keine Anlage-, Finanzierungs- oder Rechtsberatung.</p>`;
  out.push(shell("dark end", `${roof}<div class="box"><h1>${fmt(c.end.title)}</h1><p>${esc(c.end.text)}</p>${hint}</div>`, total, total));
  return out;
}

if (process.argv[1] && process.argv[1].endsWith("social-carousels.mjs")) {
  const browser = await chromium.launch();
  const page = await browser.newPage({ viewport: { width: 1080, height: 1350 }, deviceScaleFactor: 1 });
  let n = 0;
  const md = ["# Karussells Phase 1 – Bildtexte & Captions", "", "> Slides: `docs/social/karussells/<id>/NN.png` (1080 × 1350). Erzeugt mit `node scripts/social-carousels.mjs`.", "> Vor jedem Post deine Freigabe. Keine Beratungs- oder Terminangebote in Phase 1.", ""];
  for (const c of carousels) {
    const dir = join(outRoot, c.id);
    mkdirSync(dir, { recursive: true });
    const slides = slidesFor(c);
    for (let i = 0; i < slides.length; i++) {
      await page.setContent(slides[i], { waitUntil: "networkidle" });
      await page.evaluate(() => document.fonts.ready);
      await page.screenshot({ path: join(dir, `${String(i + 1).padStart(2, "0")}.png`) });
      n++;
    }
    const plain = (s) => s.replace(/\*/g, "").replace(/\n/g, " ");
    md.push(`## ${c.id} · ${plain(c.title)}`, "", `**Slides:** ${slides.length}`, "");
    c.slides.forEach(([h, t], i) => md.push(`${i + 1}. **${h}** – ${plain(t)}`));
    md.push("", `**Caption:** ${plain(c.title)} – ${c.sub.replace(" →", "")}. ${plain(c.end.text)} *Allgemeine Info, keine Beratung.*`, "", "**Hashtags:** #immobilienstartklar #kassel #ersteimmobilie #finanzwissen #nordhessen", "");
  }
  await browser.close();
  writeFileSync(join(root, "docs", "social", "KARUSSELLS-PHASE-1.md"), md.join("\n"));
  console.log(`${n} Slides für ${carousels.length} Karussells in ${outRoot}`);
}
