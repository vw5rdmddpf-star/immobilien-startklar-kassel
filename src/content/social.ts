/**
 * Social-Media-Content-System: 30 Instagram-Posts, 30 Reels, 30 TikToks, 10 Karussells.
 * ⚠️ Nichts wird automatisch veröffentlicht. Jeder Beitrag hat den Status ENTWURF, bis er im
 * Dashboard (/dashboard/content) freigegeben wird. Vor Veröffentlichung: tecis-Compliance-Freigabe
 * für Werbemittel einholen (siehe docs/COMPLIANCE-CHECKLISTE.md).
 */

export const themes = {
  erste: { label: "Erste eigene Immobilie", tags: ["#ersteimmobilie", "#eigenheim", "#traumvomeigenheim"] },
  eigenkapital: { label: "Eigenkapital aufbauen", tags: ["#eigenkapital", "#sparen", "#finanzenverstehen"] },
  finanzierung: { label: "Immobilienfinanzierung verstehen", tags: ["#baufinanzierung", "#immobilienfinanzierung", "#finanzwissen"] },
  mietenkaufen: { label: "Mieten oder Kaufen", tags: ["#mietenoderkaufen", "#wohneigentum", "#wohnen"] },
  nebenkosten: { label: "Kaufnebenkosten", tags: ["#kaufnebenkosten", "#grunderwerbsteuer", "#hessen"] },
  kassel: { label: "Immobilien in Kassel", tags: ["#kassel", "#nordhessen", "#landkreiskassel"] },
  vorbereitung: { label: "Finanzielle Vorbereitung", tags: ["#finanzplanung", "#haushaltsplan", "#geldtipps"] },
  fehler: { label: "Häufige Finanzierungsfehler", tags: ["#finanzfehler", "#baufinanzierungtipps", "#immobilientipps"] },
} as const;

export type ThemeKey = keyof typeof themes;
export type Channel = "instagram" | "reel" | "tiktok" | "carousel";

export type SocialItem = {
  id: string;
  channel: Channel;
  theme: ThemeKey;
  hook: string;
  content: string;
  cta: string;
  imageIdea: string;
  hashtags: string[];
  slides?: string[];
};

const BRAND_TAGS = ["#immobilienstartklar", "#kassel"];
const CTA = {
  check: "Mach den kostenlosen Startklar-Check – Link in der Bio.",
  rechner: "Rechne es selbst aus: Eigenkapitalrechner – Link in der Bio.",
  termin: "Lass uns deinen Plan gemeinsam anschauen – unverbindlich, Link in der Bio.",
  save: "Speichern & mit jemandem teilen, der auch davon träumt.",
  folgen: "Folge für mehr Klartext zur ersten Immobilie.",
};

type Row = [ThemeKey, string, string, string, string];

function build(channel: Channel, prefix: string, rows: Row[]): SocialItem[] {
  return rows.map(([theme, hook, content, cta, imageIdea], i) => ({
    id: `${prefix}-${String(i + 1).padStart(2, "0")}`,
    channel,
    theme,
    hook,
    content,
    cta,
    imageIdea,
    hashtags: [...BRAND_TAGS, ...themes[theme].tags, channel === "tiktok" ? "#fyp" : "#finanzen"].filter(
      (t, idx, arr) => arr.indexOf(t) === idx,
    ),
  }));
}

/* ---------------------------- 30 Instagram-Posts ---------------------------- */
export const instagramPosts = build("instagram", "ig", [
  ["erste", "Dein Weg zur ersten eigenen Immobilie beginnt nicht mit einem Exposé.", "Sondern mit einem Plan: Einnahmen, Ausgaben, Eigenkapital, Zeitrahmen. Wer seine Zahlen kennt, entscheidet entspannter.", CTA.check, "Schlüssel auf einem Notizbuch mit handschriftlichem Plan, helles Licht, Navy/Sky-Akzente"],
  ["erste", "3 Fragen, bevor du nach Wohnungen suchst.", "1) Wie lange will ich bleiben? 2) Was kann ich monatlich stemmen – mit Puffer? 3) Wie viel Eigenkapital habe ich wirklich?", CTA.save, "Grafik mit drei nummerierten Kärtchen auf Hellgrau"],
  ["eigenkapital", "300 € im Monat. Klingt wenig?", "In 5 Jahren sind das 18.000 € – ohne Zinsen. Mit 5.000 € Start schon 23.000 €. (Unverbindliches Rechenbeispiel)", CTA.rechner, "Balkendiagramm wachsender Sparbetrag in Markenfarben"],
  ["eigenkapital", "Spar zuerst. Nicht zuletzt.", "Dauerauftrag am Tag nach dem Gehaltseingang – was nicht auf dem Girokonto liegt, wird nicht nebenbei ausgegeben.", CTA.folgen, "Kalender mit markiertem Gehaltstag, Smartphone mit Banking-App (ohne echte Daten)"],
  ["eigenkapital", "Notgroschen ≠ Eigenkapital.", "Reparatur, Jobwechsel, kaputte Waschmaschine: Dafür brauchst du eine separate Reserve. Dein Eigenkapital bleibt fürs Ziel.", CTA.save, "Zwei Sparschweine/Gläser, beschriftet „Notgroschen“ und „Eigenheim“"],
  ["finanzierung", "Zinsbindung – einfach erklärt.", "So lange ist dein Zinssatz fest. Danach wird die Restschuld neu finanziert. Länger = mehr Planungssicherheit, oft etwas höherer Zins.", CTA.folgen, "Zeitstrahl-Grafik mit Schloss-Symbol für die Zinsbindung"],
  ["finanzierung", "Sollzins oder Effektivzins?", "Zum Vergleichen von Angeboten ist der effektive Jahreszins aussagekräftiger, weil er bestimmte Kosten enthält.", CTA.save, "Zwei Prozentzeichen im Vergleich, Waage-Icon"],
  ["finanzierung", "Was ist eigentlich Tilgung?", "Der Teil deiner Rate, mit dem du den Kredit zurückzahlst. Höhere Tilgung = schneller schuldenfrei, aber höhere Rate.", CTA.folgen, "Treppe, die zu einem Haus-Icon führt"],
  ["mietenkaufen", "„Miete ist rausgeworfenes Geld“ – stimmt das?", "Nicht pauschal. Eigentum bringt Kosten mit sich: Instandhaltung, Nebenkosten, Zinsen. Entscheidend sind deine Pläne und deine Zahlen.", CTA.check, "Split-Screen: Mietwohnung vs. Eigenheim, neutral"],
  ["mietenkaufen", "Mieten ist kein Scheitern.", "Für viele ist es lebensphasenbedingt die richtige Wahl. Wichtig ist, dass du bewusst entscheidest und parallel Vermögen aufbaust.", CTA.folgen, "Junge Person auf Balkon mit Kaffee, Stadtblick (lizenziertes Stockfoto)"],
  ["nebenkosten", "6 %. So hoch ist die Grunderwerbsteuer in Hessen.", "Bei 300.000 € Kaufpreis sind das 18.000 € – zusätzlich zum Kaufpreis. Plus Notar, Grundbuch, ggf. Makler.", CTA.rechner, "Große „6 %“-Typo auf Navy, Hessen-Umriss dezent"],
  ["nebenkosten", "Kaufnebenkosten vergessen? Teurer Fehler.", "In Hessen können je nach Makler rund 8–11 % des Kaufpreises zusammenkommen (Modellrechnung). Diese Kosten sollten idealerweise aus Eigenkapital kommen.", CTA.rechner, "Kassenzettel-Optik mit den Posten Grunderwerbsteuer, Notar, Grundbuch, Makler"],
  ["nebenkosten", "Maklerprovision: Wer zahlt was?", "Beim Kauf von Wohnungen/Einfamilienhäusern durch Verbraucher gilt seit Ende 2020 meist die Halbteilung. Höhe verhandelbar – Exposé prüfen.", CTA.save, "Zwei Hände, die einen Kuchen teilen (Illustration)"],
  ["kassel", "Kassel, Baunatal oder Vellmar?", "Bevor du nach Preisen schaust: Arbeitsweg, Anbindung, Infrastruktur und Wohnform klären. Die Lage kannst du später nicht ändern.", CTA.check, "Illustrierte Karte der Region mit Ortsnamen (ohne Preise)"],
  ["kassel", "Woher bekommst du verlässliche Immobilienpreise?", "Z. B. Grundstücksmarktbericht des Gutachterausschusses und Bodenrichtwerte. Angebotspreise auf Portalen sind keine Kaufpreise.", CTA.save, "Lupe über einem Dokument „Marktbericht“"],
  ["kassel", "Erste Immobilie in Nordhessen?", "Wir helfen jungen Menschen aus Kassel und Umgebung, sich finanziell vorzubereiten – Schritt für Schritt, ohne Druck.", CTA.termin, "Herkules-Silhouette/Bergpark-Skyline als Linienillustration"],
  ["vorbereitung", "Haushaltsplan in 15 Minuten.", "Einnahmen – Fixkosten – Kredite – Sparrate = dein Puffer. Diese Zahl ist die Basis jeder Finanzplanung.", CTA.check, "Laptop mit einfacher Tabelle in Markenfarben"],
  ["vorbereitung", "Diese Unterlagen wollen Banken oft sehen.", "Gehaltsnachweise, Kontoauszüge, Eigenkapitalnachweis, Übersicht bestehender Kredite. Früh sammeln spart Stress.", CTA.save, "Ordner mit Register-Tabs"],
  ["vorbereitung", "Probezeit? Dann erstmal Eigenkapital.", "Viele Banken bewerten ein Arbeitsverhältnis nach der Probezeit als gefestigter. Nutz die Zeit zum Sparen und Planen.", CTA.folgen, "Sanduhr neben Sparglas"],
  ["fehler", "Fehler Nr. 1: Den ganzen Puffer reinstecken.", "Wer jeden Euro in den Kauf steckt, hat bei der ersten Reparatur ein Problem. Reserve behalten!", CTA.save, "Leere Geldbörse neben Werkzeugkasten"],
  ["fehler", "Fehler Nr. 2: Nur auf den Zins schauen.", "Sondertilgungen, Flexibilität und Gesamtkosten sind genauso wichtig.", CTA.folgen, "Lupe auf Kleingedrucktem"],
  ["fehler", "Fehler Nr. 3: Instandhaltung vergessen.", "Dach, Heizung, Fenster – als Eigentümer:in zahlst du selbst. Rücklagen einplanen!", CTA.save, "Haus-Icon mit Werkzeug"],
  ["erste", "Paare aufgepasst: Redet über Geld!", "Einkommen, Schulden, Eigenkapital, Ziele: Ehrlich besprechen, bevor ihr gemeinsam kauft.", CTA.check, "Paar am Küchentisch mit Notizen (Stockfoto, lizenziert)"],
  ["erste", "Startklar heißt nicht: sofort kaufen.", "Startklar heißt: Du weißt, wo du stehst, was dir fehlt und was dein nächster Schritt ist.", CTA.check, "Startlinie auf Laufbahn, Typo „Startklar?“"],
  ["eigenkapital", "Gehaltserhöhung? Spar die Hälfte davon.", "So wächst dein Eigenkapital, ohne dass du dich einschränken musst.", CTA.rechner, "Pfeil nach oben, halb blau/halb grün"],
  ["finanzierung", "Was macht die Bank mit deinen Zahlen?", "Sie prüft u. a., ob die Rate zu Einkommen und Ausgaben passt. Jede Bank hat eigene Kriterien.", CTA.termin, "Taschenrechner und Haus-Modell"],
  ["mietenkaufen", "Wie lange willst du bleiben?", "Je länger du in einer Immobilie wohnst, desto besser verteilen sich die einmaligen Kaufnebenkosten.", CTA.folgen, "Kalender mit 10 markierten Jahren"],
  ["vorbereitung", "SCHUFA-Selbstauskunft: kostenlos.", "Einmal im Jahr eine Datenkopie anfordern (Art. 15 DSGVO) und prüfen, ob alles stimmt.", CTA.save, "Dokument mit Häkchen"],
  ["fehler", "Fehler Nr. 4: Zu spät anfangen.", "Wer erst plant, wenn das Traumobjekt da ist, steht unter Zeitdruck. Heute starten!", CTA.check, "Wecker mit Haus-Icon"],
  ["kassel", "Für Kassel. Für dich. Für deinen Plan.", "Immobilien-Startklar Kassel: Check, Rechner und Wissen – kostenlos und unverbindlich.", CTA.check, "Brand-Visual: Logo auf Navy mit Sky-Akzent"],
]);

/* ---------------------------------- 30 Reels --------------------------------- */
export const reels = build("reel", "reel", [
  ["erste", "POV: Du willst eine Wohnung kaufen und hast keine Ahnung, wo du anfangen sollst.", "Schnitt-Sequenz: 1) Haushaltsplan 2) Eigenkapital checken 3) Nebenkosten rechnen 4) Gespräch. Text-Overlays pro Schritt.", CTA.check, "Selfie-Kamera, schnelle Schnitte, Notizbuch & Laptop"],
  ["eigenkapital", "So viel hast du in 5 Jahren, wenn du jeden Monat … sparst.", "Zahlen-Reveal: 100 € → 6.000 €, 200 € → 12.000 €, 300 € → 18.000 €, 500 € → 30.000 € (ohne Zinsen, Beispiel).", CTA.rechner, "Hand schiebt Münzstapel, Zahlen poppen auf"],
  ["nebenkosten", "Der Kaufpreis ist 300.000 €. Was zahlst du wirklich?", "Overlay-Rechnung: + 18.000 € Grunderwerbsteuer, + ca. 6.000 € Notar/Grundbuch, ggf. + Makler. (Modellrechnung, Hessen)", CTA.rechner, "Kassenbon-Animation, der immer länger wird"],
  ["mietenkaufen", "Mieten vs. Kaufen in 30 Sekunden.", "Pro/Contra im Ping-Pong-Format: Flexibilität vs. Gestaltungsfreiheit, Vermieter zahlt Reparaturen vs. eigene Rücklagen.", CTA.folgen, "Zwei Personen, die sich Argumente zuwerfen"],
  ["finanzierung", "Zinsbindung erklärt mit einem Regenschirm.", "Der Schirm schützt dich, solange er aufgespannt ist (Zinsbindung). Danach: neues Wetter, neuer Schirm (Anschlussfinanzierung).", CTA.folgen, "Regenschirm-Metapher, Wassertropfen-Animation"],
  ["fehler", "3 Fehler, die ich bei der ersten Finanzierung sehe.", "1) Nebenkosten unterschätzt 2) Kein Puffer 3) Nur auf den Zins geachtet. Je 5 Sekunden.", CTA.save, "Talking Head, Finger-Countdown"],
  ["vorbereitung", "Mein 15-Minuten-Haushaltsplan.", "Screen-Recording einer einfachen Tabelle mit Beispieldaten (keine echten Kundendaten).", CTA.check, "Laptop-Screen, Cursor-Highlights"],
  ["kassel", "Wohnen rund um Kassel: Worauf achten?", "Drohnen-/Stockaufnahmen der Region + Kriterien: Arbeitsweg, Anbindung, Infrastruktur. Keine Preisangaben.", CTA.check, "Lizenzierte Luftaufnahmen Region Kassel"],
  ["eigenkapital", "Notgroschen oder Eigenkapital? Beides!", "Zwei Gläser füllen sich parallel. Text: Reserve zuerst, dann Ziel.", CTA.save, "Zwei Einmachgläser, Münzen fallen hinein"],
  ["erste", "Was „startklar“ wirklich bedeutet.", "Nicht: sofort kaufen. Sondern: Zahlen kennen, Lücken kennen, nächsten Schritt kennen.", CTA.check, "Läuferin in Startposition, Text-Overlay"],
  ["nebenkosten", "Grunderwerbsteuer Hessen: 6 %. Hier ist, was das heißt.", "Drei Kaufpreise, drei Beträge: 200.000 € → 12.000 €, 300.000 € → 18.000 €, 400.000 € → 24.000 €.", CTA.rechner, "Große Zahlen-Typo, Swipe-Übergänge"],
  ["finanzierung", "Tilgung 1 % vs. 3 % – was ändert sich?", "Qualitativ erklärt: höhere Rate, aber schneller schuldenfrei und weniger Zinsen insgesamt. Keine Zinsprognose.", CTA.termin, "Zwei Treppen unterschiedlicher Steilheit"],
  ["mietenkaufen", "Die Frage, die du dir vor dem Kauf stellen musst.", "„Wo sehe ich mich in 10 Jahren?“ – Lebensplanung vor Finanzplanung.", CTA.folgen, "Ruhige Aufnahme, Person schaut aus dem Fenster"],
  ["fehler", "Teuerster Satz beim Immobilienkauf: „Das passt schon irgendwie.“", "Warum eine knappe Kalkulation riskant ist – und wie ein Puffer hilft.", CTA.check, "Dramatischer Zoom, dann Auflösung mit Lösung"],
  ["vorbereitung", "Diese 6 Unterlagen solltest du bereit haben.", "Schnelle Auflistung mit Ordner-Icons.", CTA.save, "Flatlay mit Ordnern und Post-its"],
  ["eigenkapital", "Abo-Detox: So viel steckt in deinen Verträgen.", "Beispiel-Liste von Abos, Summe pro Jahr, Hinweis: Sparpotenzial ins Eigenkapital.", CTA.rechner, "Handy-Screen mit Abo-Liste (fiktiv)"],
  ["erste", "Paare: 5 Fragen vor dem Kauf.", "Einkommen, Schulden, Eigentumsanteile, Familienplanung, Wunschort.", CTA.check, "Paar beantwortet Fragen abwechselnd"],
  ["kassel", "Was du über den Gutachterausschuss wissen solltest.", "Wo es verlässliche Marktinfos gibt – statt Bauchgefühl und Portalpreisen.", CTA.save, "Dokument-Close-up, Text-Overlay"],
  ["finanzierung", "Effektivzins in 20 Sekunden.", "Warum er zum Vergleichen besser geeignet ist.", CTA.folgen, "Whiteboard-Skizze"],
  ["fehler", "Instandhaltung: der unsichtbare Kostenblock.", "Was Vermieter bisher für dich bezahlt haben – und jetzt du.", CTA.save, "Heizung, Dach, Fenster im Schnelldurchlauf"],
  ["nebenkosten", "Makler ja oder nein – was ändert sich bei den Nebenkosten?", "Vergleich mit/ohne Makler im Rechner zeigen (Modellannahmen).", CTA.rechner, "Screen-Recording des Rechners"],
  ["vorbereitung", "Probezeit vorbei? Jetzt wird’s spannend.", "Warum der Zeitpunkt für viele Banken wichtig ist und wie du die Zeit davor nutzt.", CTA.termin, "Konfetti, dann ruhiger Erklärteil"],
  ["eigenkapital", "Die 50-%-Regel für Gehaltserhöhungen.", "Hälfte genießen, Hälfte sparen – einfache Faustregel.", CTA.rechner, "Geteilter Bildschirm: Kaffee / Sparglas"],
  ["mietenkaufen", "Mythos: Kaufen ist immer günstiger.", "Warum ein ehrlicher Vergleich mehr als Miete vs. Rate braucht.", CTA.check, "Mythos/Fakt-Stempel"],
  ["erste", "Ein Tag im Leben: Erstgespräch zur ersten Immobilie.", "Ablauf eines unverbindlichen Gesprächs (ohne echte Kund:innen, gestellte Szene).", CTA.termin, "Gestellte Szene im Büro/Video-Call, klar als Inszenierung gekennzeichnet"],
  ["kassel", "Kassel-Edition: Stadt oder Umland?", "Kriterien-Check: urban vs. ruhig, Wohnung vs. Haus. Keine Preise.", CTA.check, "Split-Screen Stadt/Umland"],
  ["fehler", "„Ich frag einfach bei 10 Banken an.“", "Warum unkoordinierte Anfragen nicht immer klug sind – und was stattdessen hilft.", CTA.termin, "Telefon klingelt, Chaos, dann Ordnung"],
  ["finanzierung", "Was ist eine Grundschuld?", "Die Sicherheit für die Bank im Grundbuch – einfach erklärt.", CTA.folgen, "Grundbuch-Optik, Stempel-Animation"],
  ["vorbereitung", "Dein Startklar-Check in 3 Minuten.", "Screen-Recording des Checks mit Beispielwerten.", CTA.check, "Smartphone-Screen, Finger tippt"],
  ["eigenkapital", "Was 50 € mehr pro Monat ausmachen.", "In 5 Jahren 3.000 €, in 10 Jahren 6.000 € (ohne Zinsen).", CTA.rechner, "Münzen-Zeitraffer"],
]);

/* --------------------------------- 30 TikToks -------------------------------- */
export const tiktoks = build("tiktok", "tt", [
  ["erste", "Ich bin 26 und will eine Wohnung kaufen. Wo fang ich an?", "Antwort im Duett-Stil: Schritt 1 Zahlen, Schritt 2 Eigenkapital, Schritt 3 Gespräch.", CTA.check, "Green-Screen mit Frage im Hintergrund"],
  ["eigenkapital", "Sparchallenge: 52-Wochen für dein Eigenkapital.", "Woche 1: 5 €, Woche 52: 260 € – erklärt, mit Summe (6.890 €).", CTA.rechner, "Tabelle zum Abhaken, Stift"],
  ["nebenkosten", "Niemand redet über DIESE Kosten beim Hauskauf.", "Grunderwerbsteuer, Notar, Grundbuch, Makler – mit Hessen-Beispiel.", CTA.rechner, "Talking Head, Text-Pop-ups"],
  ["mietenkaufen", "Hot Take: Mieten ist manchmal schlauer.", "Wann Mieten sinnvoll sein kann: kurze Bleibedauer, unsichere Lebensphase.", CTA.folgen, "Stitch-Format, entspannter Ton"],
  ["finanzierung", "Bankdeutsch → Deutsch: Annuität.", "Gleich bleibende Rate aus Zins + Tilgung. Fertig.", CTA.folgen, "Wörterbuch-Optik"],
  ["fehler", "Red Flags bei deiner Finanzierungsplanung.", "Kein Puffer, Rate am Limit, Nebenkosten finanziert ohne Plan.", CTA.save, "Rote-Flaggen-Emoji-Overlay"],
  ["vorbereitung", "Girokonto aufräumen in 3 Schritten.", "Abos prüfen, Dauerauftrag einrichten, Notgroschen-Konto.", CTA.check, "Screen-Recording fiktives Konto"],
  ["kassel", "Kasseler:innen, wo würdet ihr kaufen?", "Community-Frage + Kriterien zur Ortswahl. Keine Preisaussagen.", CTA.check, "Straßenumfrage-Stil (Einwilligung der Gefilmten einholen!)"],
  ["eigenkapital", "Wie viel Eigenkapital brauche ich?", "Faustregel: mindestens Nebenkosten. Mehr kann helfen. Keine feste Grenze für alle.", CTA.rechner, "Daumen-Regel-Grafik"],
  ["erste", "Dinge, die ich gern vor meiner ersten Immobilie gewusst hätte.", "Format: „Things I wish I knew“ mit allgemeinen Tipps (keine erfundenen Erlebnisse – als Tipps formulieren).", CTA.save, "Listen-Overlay"],
  ["nebenkosten", "Grunderwerbsteuer in Hessen vs. … (Quiz)", "Quiz: Wie hoch ist sie in Hessen? Auflösung: 6 %.", CTA.rechner, "Quiz-Overlay mit Countdown"],
  ["finanzierung", "Was die Bank wirklich wissen will.", "Einkommen, Ausgaben, Eigenkapital, Job, Immobilie.", CTA.termin, "Checkliste wird abgehakt"],
  ["mietenkaufen", "Miete vs. Rate – der Vergleich, der hinkt.", "Warum Instandhaltung und Nebenkosten in den Vergleich gehören.", CTA.check, "Waage-Animation"],
  ["fehler", "Bitte nicht: Den Dispo als Puffer einplanen.", "Warum teure Kredite die Planung erschweren.", CTA.save, "Warnschild-Overlay"],
  ["vorbereitung", "Was ist eigentlich eine Selbstauskunft?", "Bei der Bank: Übersicht deiner Finanzen. Bei der SCHUFA: Datenkopie nach Art. 15 DSGVO.", CTA.folgen, "Zwei Dokumente nebeneinander"],
  ["eigenkapital", "Spar-Hack: Runde deine Ausgaben auf.", "Differenz automatisch sparen – kleine Beträge, großer Effekt über Zeit.", CTA.rechner, "Smartphone-Mockup"],
  ["kassel", "Woran erkennt man eine gute Lage?", "5 Kriterien in 15 Sekunden.", CTA.save, "Schnelle Schnitte durch Wohnstraßen (lizenziert)"],
  ["erste", "Erste Immobilie mit 30? Realistisch?", "Kommt auf deine Zahlen an – nicht aufs Alter. Check machen!", CTA.check, "Frage-Antwort-Format"],
  ["finanzierung", "Zinsbindung: 10 oder 15 Jahre?", "Keine Empfehlung, sondern die Fragen, die bei der Entscheidung helfen.", CTA.termin, "Zwei Optionen-Overlay"],
  ["fehler", "Der Exposé-Fehler.", "Verliebt ins Objekt, bevor die Finanzen klar sind. Reihenfolge umdrehen!", CTA.check, "Herzaugen-Emoji, dann Rechner"],
  ["nebenkosten", "Was kostet ein Notar beim Hauskauf?", "Gebühren nach GNotKG, Erfahrungswert grob 1,5 %. Konkreter Betrag hängt vom Fall ab.", CTA.rechner, "Notarsiegel-Optik"],
  ["vorbereitung", "Was gehört in den Notgroschen?", "Häufig genannt: 3–6 Netto-Monatsgehälter. Individuell anpassen.", CTA.save, "Glas mit Etikett"],
  ["mietenkaufen", "Wie lange musst du wohnen bleiben, damit sich Kaufen lohnt?", "Keine pauschale Zahl – aber warum lange Haltedauer die Nebenkosten relativiert.", CTA.folgen, "Uhr-Animation"],
  ["eigenkapital", "Wie ich in 3 Jahren auf 20.000 € komme (Beispielrechnung).", "Start 2.000 €, 500 €/Monat ⇒ 20.000 € in 36 Monaten (ohne Zinsen).", CTA.rechner, "Rechner-Screen-Recording"],
  ["erste", "Duett: Reagiere auf „Kaufen lohnt sich immer!“", "Differenzierte Antwort ohne Werbeversprechen.", CTA.check, "Duett-Format"],
  ["kassel", "Region Kassel: Bodenrichtwerte selbst nachschauen.", "Wo man öffentliche Bodenrichtwerte in Hessen findet (Hinweis, keine Zahlen).", CTA.save, "Screen-Recording öffentliches Portal (Rechte prüfen)"],
  ["finanzierung", "Sondertilgung – warum Flexibilität zählt.", "Bonus, Steuererstattung, Erbe: Was passiert, wenn du extra zahlen willst?", CTA.folgen, "Geldschein fliegt in Haus-Icon"],
  ["fehler", "Fehler: Absicherung vergessen.", "Was passiert, wenn das Einkommen wegfällt? Thema für ein Beratungsgespräch.", CTA.termin, "Schirm-Icon"],
  ["vorbereitung", "Dein Immobilien-Ordner: Was rein muss.", "Gehalt, Konto, Eigenkapital, Kredite, Ausweis.", CTA.save, "Ordner wird gefüllt"],
  ["eigenkapital", "Gehalt da? Das mache ich als Erstes.", "Dauerauftrag Eigenkapital, dann Notgroschen, dann Rest. (Als Tipp formulieren)", CTA.rechner, "Morgenroutine-Format"],
]);

/* ------------------------------- 10 Karussells ------------------------------- */
const car = (theme: ThemeKey, hook: string, slides: string[], cta: string, imageIdea: string): SocialItem => ({
  id: "",
  channel: "carousel",
  theme,
  hook,
  content: slides.join(" · "),
  cta,
  imageIdea,
  slides,
  hashtags: [...BRAND_TAGS, ...themes[theme].tags, "#finanzen"],
});

export const carousels: SocialItem[] = [
  car("erste", "Dein Fahrplan zur ersten Immobilie in 7 Schritten", ["Warum & Zeitrahmen klären", "Finanzen im Überblick", "Eigenkapital aufbauen", "Nebenkosten verstehen", "Situation einordnen lassen", "Suche & Lage", "Finanzierung & Notar"], CTA.check, "Nummerierte Slides, Navy-Hintergrund, Sky-Ziffern"),
  car("nebenkosten", "Kaufnebenkosten in Hessen – so setzen sie sich zusammen", ["Grunderwerbsteuer: 6 %", "Notar: ca. 1,5 % (Erfahrungswert)", "Grundbuch: ca. 0,5 % (Erfahrungswert)", "Makler: Käuferanteil verhandelbar", "Beispiel 300.000 € – Modellrechnung", "Tipp: aus Eigenkapital zahlen"], CTA.rechner, "Kassenbon-Design über die Slides"),
  car("eigenkapital", "8 Wege, Eigenkapital aufzubauen", ["Ziel festlegen", "Zuerst sparen", "Notgroschen trennen", "Fixkosten checken", "Gehaltserhöhung nutzen", "Konsumkredite abbauen", "Förderungen prüfen lassen", "Sparweg zum Zeitrahmen"], CTA.rechner, "Icons je Strategie"),
  car("finanzierung", "Baufinanzierung: 8 Begriffe, die du kennen solltest", ["Annuität", "Sollzins", "Effektivzins", "Zinsbindung", "Tilgung", "Sondertilgung", "Restschuld", "Grundschuld"], CTA.folgen, "Glossar-Karten"),
  car("mietenkaufen", "Mieten oder kaufen? 5 ehrliche Fragen", ["Wie lange bleibe ich?", "Wie stabil ist mein Leben?", "Kenne ich alle Eigentumskosten?", "Spare ich als Mieter:in konsequent?", "Was ist mir emotional wichtig?"], CTA.check, "Fragezeichen-Motiv"),
  car("fehler", "7 Fehler bei der ersten Finanzierung", ["Nebenkosten unterschätzt", "Puffer verbraucht", "Rate zu knapp", "Instandhaltung vergessen", "Zinsbindung unpassend", "Nur auf Zins geschaut", "Zu spät angefangen"], CTA.save, "Rote X / grüne Haken"),
  car("vorbereitung", "Checkliste: Diese Unterlagen brauchst du oft", ["Ausweis", "Gehaltsnachweise", "Kontoauszüge", "Eigenkapitalnachweis", "Kreditübersicht", "Unterlagen zur Immobilie"], CTA.save, "Checkbox-Design"),
  car("kassel", "Wohnort rund um Kassel finden – 5 Kriterien", ["Arbeitsweg", "Anbindung", "Infrastruktur", "Wohnform", "Zukunftsperspektive"], CTA.check, "Regionale Linienillustration, keine Preise"),
  car("erste", "Gemeinsam kaufen: Checkliste für Paare", ["Offen über Geld reden", "Ziele abstimmen", "Eigentumsanteile klären", "Absicherung bedenken", "Gemeinsam sparen"], CTA.check, "Zwei Farbtöne für zwei Personen"),
  car("eigenkapital", "Deine Sparrate in 3 Schritten berechnen", ["Ziel festlegen", "Zeitraum bestimmen", "Lücke ÷ Monate", "Beispiel: 24.000 € ÷ 48 = 500 €", "Zu hoch? Stellschrauben"], CTA.rechner, "Formel-Optik"),
].map((c, i) => ({ ...c, id: `car-${String(i + 1).padStart(2, "0")}` }));

/**
 * Phase 1 („Wissen“): solange keine Registrierung als Vermittler vorliegt, dürfen Beiträge nur
 * informieren – kein Beratungs-/Terminangebot, keine Kontaktdaten-Sammlung, kein Link zur Website.
 * Ersetzt die CTA durch neutrale Aufforderungen (folgen, speichern, kommentieren).
 */
const PHASE1_CTA: Record<string, string> = {
  [CTA.check]: "Speichern und deine eigenen Zahlen durchgehen – folge für Teil 2.",
  [CTA.rechner]: "Rechne es mit deinen Zahlen nach und speichere dir das Video.",
  [CTA.termin]: "Welche Frage hast du zur ersten Immobilie? Schreib sie in die Kommentare – die Antwort kommt als Video.",
};
/** Für Bildposts/Karussells: gleiche Aussage ohne Video-Bezug. */
const PHASE1_CTA_STATIC: Record<string, string> = {
  [CTA.check]: "Speichern und deine eigenen Zahlen durchgehen.",
  [CTA.rechner]: "Rechne es mit deinen Zahlen nach – und speicher dir den Post.",
  [CTA.termin]: "Welche Frage hast du zur ersten Immobilie? Schreib sie in die Kommentare.",
};
export function phaseOneCta(item: SocialItem): string {
  const map = item.channel === "instagram" || item.channel === "carousel" ? PHASE1_CTA_STATIC : PHASE1_CTA;
  return map[item.cta] ?? item.cta;
}

/**
 * Phase-1-Fassungen für Beiträge, deren Originaltext ein Unterstützungs-/Beratungsangebot
 * oder die (noch nicht veröffentlichte) Website bewirbt. Bis zur Registrierung gelten diese Texte.
 */
const PHASE1_TEXT: Record<string, { hook?: string; content?: string }> = {
  "ig-16": {
    hook: "Erste Immobilie in Nordhessen?",
    content: "Hier gibt es Wissen für junge Menschen aus Kassel und Umgebung, die sich finanziell vorbereiten wollen – Schritt für Schritt, ohne Druck.",
  },
  "ig-26": {
    content: "Sie prüft u. a., ob die Rate zu Einkommen und Ausgaben passt. Jede Bank hat eigene Kriterien – deshalb lohnt es sich, die eigenen Zahlen vorher zu kennen.",
  },
  "ig-30": {
    content: "Immobilien-Startklar Kassel: Wissen zur ersten eigenen Immobilie – verständlich, kostenlos, ohne Verkaufsdruck.",
  },
};

/** Beitrag in der Phase-1-Fassung (Text-Overrides + Phase-1-CTA). */
export function phaseOneItem(item: SocialItem): SocialItem {
  return { ...item, ...PHASE1_TEXT[item.id], cta: phaseOneCta(item) };
}

export const allSocial: SocialItem[] = [...instagramPosts, ...reels, ...tiktoks, ...carousels];

export const channelLabel: Record<Channel, string> = {
  instagram: "Instagram-Post",
  reel: "Instagram/Facebook-Reel",
  tiktok: "TikTok",
  carousel: "Karussell",
};

/**
 * Redaktionskalender: 12 Wochen, 5 Slots pro Woche (Mo IG-Post, Di TikTok, Mi Reel,
 * Do TikTok/IG-Post im Wechsel, Fr Karussell alle 2 Wochen bzw. Reel).
 * Wird ab einem frei wählbaren Startdatum generiert (Montag).
 */
export type CalendarEntry = { date: string; weekday: string; item: SocialItem };

export function editorialCalendar(startMonday: Date, weeks = 12): CalendarEntry[] {
  const q = {
    instagram: [...instagramPosts],
    reel: [...reels],
    tiktok: [...tiktoks],
    carousel: [...carousels],
  };
  const out: CalendarEntry[] = [];
  const wd = ["Mo", "Di", "Mi", "Do", "Fr"];
  for (let w = 0; w < weeks; w++) {
    const plan: Channel[] = ["instagram", "tiktok", "reel", w % 2 ? "instagram" : "tiktok", w % 2 ? "reel" : "carousel"];
    plan.forEach((ch, d) => {
      const item = q[ch].shift();
      if (!item) return;
      const date = new Date(startMonday);
      date.setDate(date.getDate() + w * 7 + d);
      out.push({ date: date.toISOString().slice(0, 10), weekday: wd[d], item });
    });
  }
  return out;
}
