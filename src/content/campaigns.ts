/**
 * 5 Werbekampagnen + 5 Landingpage-Varianten.
 * ⚠️ Keine Kampagne startet automatisch. Budgets sind Platzhalter, die du festlegst.
 * Hinweis Meta: Werbung für Finanzprodukte/Kredite fällt in der EU unter die „Special Ad Category
 * Financial products and services“ – Targeting nach Alter, Geschlecht und PLZ ist dann eingeschränkt.
 * Google Ads: Richtlinie „Finanzdienstleistungen“ beachten (ggf. Verifizierung erforderlich).
 */

export type LandingVariant = {
  slug: string;
  audience: string;
  title: string;
  metaDescription: string;
  headline: string;
  subline: string;
  bullets: string[];
  ctaLabel: string;
  faq: { q: string; a: string }[];
};

export const landingVariants: LandingVariant[] = [
  {
    slug: "berufseinsteiger",
    audience: "Berufseinsteiger:innen 20–28",
    title: "Erste Immobilie als Berufseinsteiger:in in Kassel",
    metaDescription: "Gerade im Job gestartet und schon an die eigene Wohnung denken? Mit dem Startklar-Check siehst du, wo du stehst.",
    headline: "Gerade im Job gestartet? Perfekter Zeitpunkt für deinen Immobilien-Plan.",
    subline: "Wer früh plant, hat Zeit: Eigenkapital aufbauen, Finanzen ordnen, entspannt entscheiden.",
    bullets: ["In 3 Minuten zur ersten Einschätzung", "Eigenkapital-Prognose für 3, 5 und 10 Jahre", "Klare nächste Schritte, ohne Verkaufsdruck"],
    ctaLabel: "Startklar-Check starten",
    faq: [
      { q: "Ich bin noch in der Probezeit – macht der Check Sinn?", a: "Ja. Gerade jetzt kannst du die Zeit nutzen, um Eigenkapital aufzubauen und deine Zahlen zu kennen." },
      { q: "Kostet der Check etwas?", a: "Nein. Der Check ist kostenlos und unverbindlich. Deine Angaben werden nur gespeichert, wenn du freiwillig eine Anfrage sendest." },
    ],
  },
  {
    slug: "paare",
    audience: "Paare 25–35 mit Kauf-/Familienwunsch",
    title: "Gemeinsam die erste Immobilie planen – für Paare in Kassel",
    metaDescription: "Zwei Einkommen, ein Ziel: Plant eure erste gemeinsame Immobilie Schritt für Schritt.",
    headline: "Zwei Einkommen. Ein Ziel. Euer gemeinsamer Plan.",
    subline: "Findet heraus, wo ihr gemeinsam steht und welche Fragen ihr vor dem Kauf klären solltet.",
    bullets: ["Haushaltsnetto, Fixkosten und Eigenkapital gemeinsam erfassen", "Offene Fragen für Paare auf einen Blick", "Unverbindliches Gespräch – gemeinsam per Video oder vor Ort"],
    ctaLabel: "Gemeinsam den Check machen",
    faq: [
      { q: "Wir sind nicht verheiratet – ist das ein Problem?", a: "Nein, aber Eigentumsanteile und Absicherung sollten gut geregelt sein. Rechtliche Fragen klärt ihr am besten mit Notar:in oder Anwält:in." },
      { q: "Können wir das Gespräch gemeinsam führen?", a: "Ja, gerne – per Video, Telefon oder persönlich." },
    ],
  },
  {
    slug: "eigenkapital",
    audience: "Sparer:innen mit Ziel Eigenkapital",
    title: "Eigenkapital aufbauen für die erste Immobilie – Kassel",
    metaDescription: "Wie viel Eigenkapital kannst du bis zum Kauf aufbauen? Rechne es aus – kostenlos.",
    headline: "Wie viel Eigenkapital hast du in 5 Jahren?",
    subline: "Rechne es mit deinen Zahlen aus und finde die Sparrate, die zu deinem Ziel passt.",
    bullets: ["Eigenkapitalrechner mit Diagramm", "Vergleich verschiedener Sparraten", "Kaufnebenkosten für Hessen gleich mitrechnen"],
    ctaLabel: "Jetzt Eigenkapital berechnen",
    faq: [
      { q: "Rechnet der Rechner mit Zinsen?", a: "Standardmäßig nicht. Optional kannst du einen Zins als ausdrücklich gekennzeichnete Modellannahme eingeben." },
      { q: "Wie viel Eigenkapital brauche ich?", a: "Eine häufig genannte Faustregel: mindestens die Kaufnebenkosten. Eine feste Grenze für alle gibt es nicht." },
    ],
  },
  {
    slug: "mieten-oder-kaufen",
    audience: "Mieter:innen, die über Eigentum nachdenken",
    title: "Mieten oder kaufen? Entscheidungshilfe für Kassel",
    metaDescription: "Mieten oder kaufen – eine ehrliche Entscheidungshilfe ohne pauschale Versprechen.",
    headline: "Mieten oder kaufen? Die ehrliche Antwort: Kommt drauf an.",
    subline: "Finde heraus, worauf es in deiner Situation ankommt – mit Zahlen statt Bauchgefühl.",
    bullets: ["Die 5 entscheidenden Fragen", "Deine finanzielle Ausgangslage im Check", "Persönliche Einordnung im Gespräch"],
    ctaLabel: "Meine Ausgangslage prüfen",
    faq: [
      { q: "Ist Kaufen nicht immer besser?", a: "Nein. Es hängt von Bleibedauer, Lebenssituation, Kosten und Finanzen ab. Mieten kann je nach Lebensphase die passendere Wahl sein." },
    ],
  },
  {
    slug: "kaufnebenkosten-hessen",
    audience: "Suchende mit konkretem Kaufinteresse",
    title: "Kaufnebenkosten Hessen berechnen – Kassel",
    metaDescription: "Grunderwerbsteuer, Notar, Grundbuch, Makler: Kaufnebenkosten in Hessen mit einem Klick berechnen.",
    headline: "Was kostet der Kauf wirklich? Kaufnebenkosten in Hessen.",
    subline: "6 % Grunderwerbsteuer, Notar, Grundbuch und ggf. Makler – rechne mit deinem Kaufpreis.",
    bullets: ["Kaufnebenkostenrechner mit anpassbaren Annahmen", "Stand und Quellen transparent", "Eigenkapital-Check im Anschluss"],
    ctaLabel: "Nebenkosten berechnen",
    faq: [
      { q: "Wie hoch ist die Grunderwerbsteuer in Hessen?", a: "6 % des Kaufpreises (Stand 16.12.2026 – vor Veröffentlichung prüfen)." },
      { q: "Muss ich die Maklerprovision zahlen?", a: "Beim Kauf von Wohnungen/Einfamilienhäusern durch Verbraucher gilt seit Ende 2020 meist die Halbteilung. Die Höhe ist verhandelbar." },
    ],
  },
];

export const getLanding = (slug: string) => landingVariants.find((l) => l.slug === slug);

export type Campaign = {
  id: string;
  name: string;
  goal: string;
  channels: string[];
  audience: string;
  landing: string;
  duration: string;
  budget: string;
  adCopies: { headline: string; text: string; cta: string }[];
  creatives: string[];
  kpis: string[];
  compliance: string[];
};

export const campaigns: Campaign[] = [
  {
    id: "k1",
    name: "Startklar-Check Launch",
    goal: "Bekanntheit der Marke + erste Check-Abschlüsse in Kassel und Umgebung",
    channels: ["Instagram/Facebook (Meta)", "TikTok"],
    audience: "Region Kassel (Umkreis lt. Plattformvorgaben); bei Meta Special Ad Category „Financial products and services“ – kein Alters-/PLZ-Targeting; Ansprache über Inhalte (Erste Immobilie, Eigenkapital).",
    landing: "/lp/berufseinsteiger",
    duration: "4 Wochen",
    budget: "[PLATZHALTER: Tagesbudget – deine Entscheidung]",
    adCopies: [
      { headline: "Bist du startklar für die erste Immobilie?", text: "Finde in 3 Minuten heraus, wo du stehst. Kostenlos & unverbindlich – für Kassel und Umgebung.", cta: "Check starten" },
      { headline: "Erst der Plan, dann das Exposé.", text: "Eigenkapital, Sparrate, Nebenkosten: Dein persönlicher Überblick in wenigen Minuten.", cta: "Mehr erfahren" },
    ],
    creatives: ["Reel reel-01 (POV-Format)", "Brand-Visual ig-30", "TikTok tt-01"],
    kpis: ["Klickrate", "Check-Abschlüsse (Ereignis, ohne personenbezogenes Tracking)", "Anfragen über Formular"],
    compliance: ["tecis-Werbemittelfreigabe", "Keine Finanzierungsversprechen", "Impressum auf Landingpage erreichbar", "Pixel/Conversion-Tracking nur mit Einwilligung (TDDDG)"],
  },
  {
    id: "k2",
    name: "Eigenkapital-Rechner",
    goal: "Interessent:innen mit längerem Zeithorizont gewinnen (Sparen/Eigenkapital)",
    channels: ["Instagram/Facebook (Meta)", "Google Search"],
    audience: "Suchbegriffe: „Eigenkapital aufbauen“, „Eigenkapital Immobilie berechnen“ + Region Kassel.",
    landing: "/lp/eigenkapital",
    duration: "6 Wochen",
    budget: "[PLATZHALTER]",
    adCopies: [
      { headline: "Wie viel Eigenkapital hast du in 5 Jahren?", text: "Rechne es mit deinen Zahlen aus – inkl. Vergleich verschiedener Sparraten.", cta: "Jetzt berechnen" },
      { headline: "50 € mehr im Monat = 3.000 € in 5 Jahren*", text: "*Beispielrechnung ohne Zinsen. Probier’s mit deinen Zahlen.", cta: "Rechner öffnen" },
    ],
    creatives: ["Reel reel-02", "Karussell car-03", "Reel reel-30"],
    kpis: ["Rechner-Nutzungen", "Weiterklicks zum Check", "Anfragen"],
    compliance: ["Beispielrechnungen kennzeichnen", "Keine Renditeversprechen"],
  },
  {
    id: "k3",
    name: "Kaufnebenkosten Hessen",
    goal: "Suchende mit konkretem Kaufinteresse erreichen (hohe Kaufnähe)",
    channels: ["Google Search", "Google Business Profile (Beiträge, sofern eingerichtet)"],
    audience: "Suchbegriffe: „Kaufnebenkosten Hessen“, „Grunderwerbsteuer Hessen“, „Baufinanzierung Kassel“.",
    landing: "/lp/kaufnebenkosten-hessen",
    duration: "laufend, monatliche Auswertung",
    budget: "[PLATZHALTER]",
    adCopies: [
      { headline: "Kaufnebenkosten Hessen berechnen", text: "6 % Grunderwerbsteuer, Notar, Grundbuch, Makler – mit deinem Kaufpreis.", cta: "Rechner öffnen" },
      { headline: "Immobilie in Kassel? Nebenkosten zuerst.", text: "Kostenloser Rechner + persönliches Gespräch auf Wunsch.", cta: "Jetzt rechnen" },
    ],
    creatives: ["Text-Anzeigen (Responsive Search Ads)"],
    kpis: ["Klickrate", "Kosten pro Anfrage", "Gesprächsquote"],
    compliance: ["Google-Richtlinie Finanzdienstleistungen", "Standdatum der Steuersätze aktuell halten"],
  },
  {
    id: "k4",
    name: "Gemeinsam startklar (Paare)",
    goal: "Paare mit Kaufwunsch in 1–3 Jahren",
    channels: ["Instagram/Facebook (Meta)"],
    audience: "Interessen-/inhaltsbasiert (Wohnen, Familie, Einrichtung) innerhalb der Plattformgrenzen für Finanz-Anzeigen.",
    landing: "/lp/paare",
    duration: "4 Wochen",
    budget: "[PLATZHALTER]",
    adCopies: [
      { headline: "Zwei Einkommen. Ein Ziel.", text: "Plant eure erste gemeinsame Immobilie – Schritt für Schritt und unverbindlich.", cta: "Check starten" },
    ],
    creatives: ["Karussell car-09", "Reel reel-17"],
    kpis: ["Check-Abschlüsse „gemeinsam“", "Terminanfragen"],
    compliance: ["Keine Stockfotos als „echte Kunden“ ausgeben", "Bildrechte dokumentieren"],
  },
  {
    id: "k5",
    name: "Mieten oder kaufen? (Content-Kampagne)",
    goal: "Reichweite + Vertrauen durch ehrliche Inhalte; Retargeting nur mit Einwilligung",
    channels: ["TikTok", "Instagram Reels"],
    audience: "Region Kassel; inhaltsbasiert.",
    landing: "/lp/mieten-oder-kaufen",
    duration: "8 Wochen",
    budget: "[PLATZHALTER]",
    adCopies: [
      { headline: "Mieten ist kein Scheitern.", text: "Ob Kaufen für dich passt, hängt von deinen Zahlen ab – nicht von Sprüchen.", cta: "Ausgangslage prüfen" },
    ],
    creatives: ["TikTok tt-04", "Reel reel-04", "Reel reel-24"],
    kpis: ["Video-Views (3s/ThruPlay)", "Profilbesuche", "Check-Abschlüsse"],
    compliance: ["Keine Herabsetzung von Mitbewerbern (UWG)", "Werbung als solche kennzeichnen"],
  },
];
