/**
 * 10 ausführliche Ratgeberartikel.
 * Format: einfaches Markdown (## Überschrift, ### Unterüberschrift, "- " Liste, Leerzeile = Absatz, **fett**).
 * Inhalte sind allgemeine Informationen ohne erfundene Markt- oder Preisdaten. Vor Veröffentlichung
 * fachlich und rechtlich prüfen (siehe docs/COMPLIANCE-CHECKLISTE.md).
 */
export type Article = {
  slug: string;
  title: string;
  description: string;
  theme: string;
  keywords: string[];
  readingMinutes: number;
  updated: string;
  body: string;
};

export const articles: Article[] = [
  {
    slug: "erste-eigene-immobilie-kassel-fahrplan",
    title: "Die erste eigene Immobilie in Kassel: Dein Fahrplan in 7 Schritten",
    description:
      "Vom ersten Gedanken bis zum Notartermin: Welche Schritte auf dem Weg zur ersten eigenen Wohnung oder zum ersten Haus in Kassel und Umgebung wichtig sind.",
    theme: "Erste eigene Immobilie",
    keywords: ["Erste Immobilie Kassel", "Immobilien kaufen Kassel", "Immobilienkauf Ablauf"],
    readingMinutes: 7,
    updated: "2026-12-16",
    body: `Der Wunsch nach den eigenen vier Wänden entsteht oft lange bevor ein konkretes Objekt in Sicht ist. Genau das ist ein Vorteil: Wer früh plant, hat mehr Zeit, Eigenkapital aufzubauen, die eigenen Finanzen zu ordnen und Entscheidungen ohne Zeitdruck zu treffen. Dieser Fahrplan zeigt dir, in welcher Reihenfolge du vorgehen kannst.

## Schritt 1: Kläre dein Warum und deinen Zeitrahmen

Bevor es um Zahlen geht, lohnt sich eine ehrliche Bestandsaufnahme: Warum möchtest du kaufen? Geht es um mehr Platz, um Unabhängigkeit vom Mietmarkt, um Altersvorsorge oder um einen festen Ort für die Familienplanung? Und wann soll es so weit sein: in einem Jahr, in drei oder in fünf Jahren?

Dein Zeitrahmen bestimmt, wie viel Eigenkapital du bis dahin realistisch aufbauen kannst und wie du deine Sparstrategie ausrichtest.

## Schritt 2: Verschaffe dir einen Überblick über deine Finanzen

Erstelle einen einfachen Haushaltsplan: Was kommt monatlich rein, was geht fest raus, was bleibt übrig? Banken schauen bei einer Finanzierung genau auf diese Zahlen. Wer sie selbst kennt, ist besser vorbereitet.

- Nettoeinkommen (bei Paaren: beide Einkommen)
- Fixkosten wie Miete, Versicherungen, Mobilität, Verträge
- Laufende Kredite und Ratenkäufe
- Aktuelle Sparrate und vorhandene Ersparnisse

Unser [Immobilien-Startklar-Check](/immobilien-check) hilft dir, diese Punkte in wenigen Minuten strukturiert zu erfassen.

## Schritt 3: Baue Eigenkapital auf, aber nicht auf Kosten deiner Reserve

Eigenkapital ist das Fundament jeder Finanzierung. Eine häufig genannte Faustregel lautet: Mindestens die Kaufnebenkosten sollten aus eigenen Mitteln bezahlt werden. Das ist keine feste Bankregel, aber ein sinnvoller Orientierungswert.

Wichtig: Halte zusätzlich einen Notgroschen für unvorhergesehene Ausgaben getrennt vom Eigenkapital. Mit dem [Eigenkapitalrechner](/eigenkapitalrechner) siehst du, wie sich deine Ersparnisse mit einer festen Sparrate entwickeln können.

## Schritt 4: Verstehe die Kaufnebenkosten

In Hessen fallen beim Kauf einer Immobilie unter anderem 6 % Grunderwerbsteuer an. Dazu kommen Notar- und Grundbuchkosten und, falls ein Makler beteiligt ist, eine Maklerprovision. Zusammen kann das schnell einen fünfstelligen Betrag ausmachen. Rechne diese Kosten von Anfang an mit ein.

## Schritt 5: Lass deine Situation individuell einordnen

Wie viel Immobilie zu dir passt, hängt von vielen Faktoren ab: Einkommen, Ausgaben, Eigenkapital, Beschäftigungssituation, Zinsniveau und deinen persönlichen Plänen. Ein unverbindliches Gespräch hilft, diese Faktoren zusammenzubringen und offene Fragen zu klären, bevor du dich auf ein Objekt festlegst.

## Schritt 6: Die Suche in Kassel und Umgebung

Ob Kassel selbst oder Orte wie Baunatal, Vellmar, Lohfelden, Fuldatal oder Kaufungen: Überlege dir, welche Kriterien dir wichtig sind. Typische Fragen sind Arbeitsweg, Anbindung an Bus und Tram, Kita und Schule, Einkaufsmöglichkeiten und ob es eher Wohnung oder Haus sein soll. Informationen zur Preisentwicklung bietet zum Beispiel der Grundstücksmarktbericht des zuständigen Gutachterausschusses.

## Schritt 7: Finanzierung, Kaufvertrag und Notar

Hast du ein passendes Objekt gefunden, geht es um die konkrete Finanzierung. Erst danach folgt der notarielle Kaufvertrag. Lass dir den Vertragsentwurf rechtzeitig zuschicken und kläre Fragen vorab mit dem Notar oder der Notarin.

## Fazit

Die erste eigene Immobilie ist ein großer Schritt, aber kein Sprung ins Ungewisse, wenn du ihn gut vorbereitest. Fang mit einem klaren Überblick an. Der Rest folgt Schritt für Schritt.`,
  },
  {
    slug: "eigenkapital-aufbauen-strategien",
    title: "Eigenkapital aufbauen: 8 praxisnahe Strategien für junge Berufstätige",
    description:
      "Wie du Schritt für Schritt Eigenkapital für die erste Immobilie aufbaust – mit Sparrate, Haushaltsplan und klaren Zielen.",
    theme: "Eigenkapital aufbauen",
    keywords: ["Eigenkapital aufbauen Kassel", "Eigenkapital Immobilie", "Sparen für Immobilie"],
    readingMinutes: 6,
    updated: "2026-12-16",
    body: `Eigenkapital ist für viele der größte Hebel auf dem Weg zur eigenen Immobilie. Je mehr eigene Mittel du einbringst, desto weniger musst du finanzieren. Doch wie baut man Eigenkapital auf, wenn man gerade erst ins Berufsleben gestartet ist? Hier sind acht Strategien, die sich im Alltag bewährt haben.

## 1. Setze dir ein konkretes Ziel

"Irgendwann eine Wohnung" ist kein Plan. Ein Ziel wie "In fünf Jahren mindestens die Kaufnebenkosten plus einen Puffer angespart" ist greifbar. Mit dem [Eigenkapitalrechner](/eigenkapitalrechner) kannst du ausrechnen, welche Sparrate dafür nötig wäre.

## 2. Spare zuerst, nicht zuletzt

Richte einen Dauerauftrag ein, der direkt nach Gehaltseingang ausgeführt wird. Was gar nicht erst auf dem Girokonto liegen bleibt, wird auch nicht nebenbei ausgegeben.

## 3. Trenne Notgroschen und Eigenkapital

Ein Notgroschen für Reparaturen, Waschmaschine oder Jobwechsel gehört auf ein separates Konto. So musst du nicht auf dein Eigenkapital zurückgreifen, wenn etwas Unerwartetes passiert.

## 4. Durchforste deine Fixkosten

Verträge, Abos, Handytarife und Versicherungen summieren sich. Ein jährlicher Check deckt oft Einsparpotenzial auf, ohne dass du auf Lebensqualität verzichten musst. Achte bei Versicherungen aber darauf, wichtigen Schutz nicht vorschnell zu kündigen.

## 5. Nutze Gehaltserhöhungen bewusst

Wenn dein Einkommen steigt, erhöhe deine Sparrate gleich mit, zum Beispiel um die Hälfte der Erhöhung. So wächst dein Eigenkapital, ohne dass du dich einschränken musst.

## 6. Baue Konsumkredite ab

Laufende Ratenkredite oder ein dauerhaft genutzter Dispo schmälern deinen finanziellen Spielraum und werden bei einer späteren Finanzierung berücksichtigt. Ein Abbauplan kann ein wichtiger Zwischenschritt sein.

## 7. Prüfe staatliche Unterstützung

Je nach Einkommen und Situation kommen staatliche Leistungen wie Arbeitnehmersparzulage oder Wohnungsbauprämie infrage, ebenso Förderprogramme beim späteren Kauf. Die Voraussetzungen ändern sich regelmäßig. Lass sie deshalb immer individuell und aktuell prüfen.

## 8. Wähle einen Sparweg, der zu deinem Zeitrahmen passt

Wer in einem Jahr kaufen will, braucht andere Lösungen als jemand mit zehn Jahren Vorlauf. Je kürzer der Zeitraum, desto wichtiger ist es, dass das Geld zum Kaufzeitpunkt verlässlich verfügbar ist. Welche Lösung zu dir passt, ist eine individuelle Frage für ein Beratungsgespräch.

## Ein Rechenbeispiel (unverbindlich)

Wer heute 5.000 € angespart hat und monatlich 300 € zurücklegt, kommt ohne Zinsen nach fünf Jahren auf 23.000 €. Mit 400 € im Monat wären es 29.000 €. Kleine Unterschiede in der Sparrate machen über die Jahre einen spürbaren Unterschied.

*Modellrechnung ohne Zinsen, Steuern und Kosten. Keine Renditezusage.*

## Fazit

Eigenkapital entsteht nicht über Nacht, aber mit System. Ein klares Ziel, eine feste Sparrate und ein getrennter Notgroschen sind die wichtigsten Bausteine.`,
  },
  {
    slug: "kaufnebenkosten-hessen-erklaert",
    title: "Kaufnebenkosten in Hessen: Womit du beim Immobilienkauf rechnen musst",
    description:
      "Grunderwerbsteuer, Notar, Grundbuch und Makler: So setzen sich die Kaufnebenkosten in Hessen zusammen – mit Rechenbeispiel.",
    theme: "Kaufnebenkosten",
    keywords: ["Kaufnebenkosten Hessen", "Grunderwerbsteuer Hessen", "Baufinanzierung Kassel"],
    readingMinutes: 6,
    updated: "2026-12-16",
    body: `Der Kaufpreis ist nur ein Teil der Rechnung. Beim Kauf einer Immobilie kommen Kaufnebenkosten hinzu, die in der Regel aus eigenen Mitteln bezahlt werden sollten. Wer sie unterschätzt, gerät schnell unter Druck.

## Die Grunderwerbsteuer

Die Grunderwerbsteuer wird vom Bundesland festgelegt. In **Hessen beträgt sie 6 %** des Kaufpreises. Bei 300.000 € Kaufpreis sind das 18.000 €. Die Steuer wird nach dem Kauf vom Finanzamt per Bescheid festgesetzt. Erst nach Zahlung kann die Eigentumsumschreibung im Grundbuch erfolgen.

## Notar und Grundbuch

Ein Immobilienkauf in Deutschland muss notariell beurkundet werden. Die Gebühren richten sich nach dem Gerichts- und Notarkostengesetz (GNotKG) und hängen unter anderem vom Kaufpreis und von der Grundschuld für die Finanzierung ab. Als grober Erfahrungswert werden für Notar und Grundbuch zusammen häufig rund 2 % des Kaufpreises genannt.

## Maklerprovision

Ist ein Makler beteiligt, fällt eine Provision an. Seit dem 23.12.2020 gilt beim Kauf von Wohnungen und Einfamilienhäusern durch Verbraucher die Teilung nach §§ 656a ff. BGB: Hat der Verkäufer den Makler beauftragt, darf der Käufer höchstens die Hälfte der Provision tragen. Die Höhe ist verhandelbar und steht im Exposé.

## Rechenbeispiel (unverbindlich)

Annahmen für eine Eigentumswohnung mit 300.000 € Kaufpreis:

- Grunderwerbsteuer Hessen 6 %: 18.000 €
- Notar ca. 1,5 %: 4.500 €
- Grundbuch ca. 0,5 %: 1.500 €
- Makler Käuferanteil im Modell 2,975 %: 8.925 €

Summe im Modell: rund 32.925 €, also knapp 11 % des Kaufpreises. Ohne Makler wären es im Beispiel 24.000 €.

*Unverbindliches Beispiel, Stand 16.12.2026. Tatsächliche Kosten hängen vom Einzelfall ab.*

Mit unserem [Kaufnebenkostenrechner](/eigenkapitalrechner#nebenkosten) kannst du eigene Werte eingeben.

## Weitere Kosten, an die du denken solltest

- Kosten für ein Gutachten oder eine baufachliche Begleitung
- Umzug, Renovierung, Küche, Möbel
- Bei Wohnungen: Prüfung von Hausgeld, Rücklagen und Protokollen der Eigentümerversammlungen
- Ein finanzieller Puffer für die ersten Monate

## Warum Nebenkosten meist aus Eigenkapital bezahlt werden

Die Nebenkosten schaffen keinen Gegenwert in der Immobilie selbst. Viele Banken erwarten deshalb, dass sie aus eigenen Mitteln getragen werden. Wie das im Einzelfall aussieht, ist von Bank zu Bank unterschiedlich.

## Fazit

Plane die Kaufnebenkosten von Anfang an ein. In Hessen kommen dabei schnell rund 8 bis 11 % des Kaufpreises zusammen, je nachdem, ob ein Makler beteiligt ist.`,
  },
  {
    slug: "mieten-oder-kaufen-entscheidungshilfe",
    title: "Mieten oder kaufen? Eine ehrliche Entscheidungshilfe",
    description:
      "Kaufen ist nicht automatisch besser als mieten. Welche Fragen bei der Entscheidung wirklich zählen.",
    theme: "Mieten oder Kaufen",
    keywords: ["Mieten oder kaufen", "Immobilien kaufen Kassel", "Wohneigentum"],
    readingMinutes: 6,
    updated: "2026-12-16",
    body: `"Miete ist rausgeworfenes Geld." Diesen Satz hört man oft, und er ist zu einfach. Ob Kaufen oder Mieten für dich die bessere Wahl ist, hängt von deiner Lebenssituation, deinen Finanzen und deinen Plänen ab. Hier sind die Fragen, die wirklich zählen.

## Wie lange möchtest du bleiben?

Ein Immobilienkauf verursacht hohe einmalige Kosten (Grunderwerbsteuer, Notar, ggf. Makler). Diese Kosten verteilen sich besser, je länger du in der Immobilie wohnst. Wer in wenigen Jahren beruflich umziehen könnte, sollte das in die Entscheidung einbeziehen.

## Wie stabil ist deine Lebenssituation?

Jobwechsel, Familienplanung, Trennung: Das Leben verändert sich. Eigentum bindet. Mieten bietet mehr Flexibilität. Kaufen bietet mehr Gestaltungsfreiheit und Unabhängigkeit von Mieterhöhungen und Eigenbedarfskündigungen.

## Welche Kosten kommen beim Eigentum hinzu?

Neben der Kreditrate fallen Instandhaltung, Reparaturen und bei Wohnungen Hausgeld an. Vermieter tragen viele dieser Kosten. Als Eigentümer:in trägst du sie selbst. Ein Vergleich nur von "Miete vs. Kreditrate" greift deshalb zu kurz.

## Was passiert mit dem Geld, das du nicht in die Immobilie steckst?

Mieter:innen, die die Differenz zur Eigentumsbelastung konsequent sparen, können ebenfalls Vermögen aufbauen. Entscheidend ist die Disziplin: Das Abbezahlen eines Kredits ist eine Art Zwangssparen, das vielen leichter fällt.

## Emotionale Faktoren zählen auch

Ein eigener Garten, Wände, die man selbst gestalten darf, das Gefühl von Sicherheit: Das sind legitime Gründe. Sie sollten aber nicht dazu führen, dass man sich finanziell übernimmt.

## Eine Checkliste für deine Entscheidung

- Plane ich, mindestens 10 Jahre in der Region zu bleiben?
- Habe ich genug Eigenkapital für die Nebenkosten und einen Puffer?
- Ist mein Einkommen stabil (z. B. Probezeit beendet)?
- Kann ich auch höhere Kosten (Reparaturen, Zinsänderung nach der Zinsbindung) tragen?
- Passt die Immobilie auch zu meinen Plänen in einigen Jahren?

## Fazit

Es gibt keine pauschale Antwort. Wer langfristig plant, ein stabiles Einkommen hat und gut vorbereitet ist, für den kann Eigentum ein sinnvoller Weg sein. Unser [Startklar-Check](/immobilien-check) hilft dir, deine Ausgangslage einzuschätzen.`,
  },
  {
    slug: "immobilienfinanzierung-verstehen-grundbegriffe",
    title: "Immobilienfinanzierung verstehen: Die wichtigsten Begriffe einfach erklärt",
    description:
      "Zinsbindung, Tilgung, Annuität, Beleihungsauslauf: Die zentralen Begriffe der Baufinanzierung verständlich erklärt.",
    theme: "Immobilienfinanzierung verstehen",
    keywords: ["Immobilienfinanzierung Kassel", "Baufinanzierung Kassel", "Annuitätendarlehen"],
    readingMinutes: 8,
    updated: "2026-12-16",
    body: `Wer sich zum ersten Mal mit einer Immobilienfinanzierung beschäftigt, stößt auf viele Fachbegriffe. Hier erklären wir die wichtigsten, damit du in Gesprächen mit Banken und Berater:innen mitreden kannst.

## Annuitätendarlehen

Die häufigste Form der Baufinanzierung. Du zahlst eine gleichbleibende monatliche Rate (Annuität), die aus Zins und Tilgung besteht. Mit jeder Rate sinkt die Restschuld. Dadurch wird der Zinsanteil kleiner und der Tilgungsanteil größer.

## Sollzins und effektiver Jahreszins

Der Sollzins ist der vereinbarte Zinssatz auf das Darlehen. Der effektive Jahreszins enthält zusätzlich bestimmte Kosten und ist deshalb besser geeignet, um Angebote zu vergleichen.

## Zinsbindung

Für diesen Zeitraum ist der Zinssatz fest vereinbart, zum Beispiel 10 oder 15 Jahre. Danach wird die Restschuld zu dann aktuellen Konditionen weiterfinanziert (Anschlussfinanzierung). Eine längere Zinsbindung bietet Planungssicherheit, kann aber einen höheren Zins bedeuten.

## Tilgung

Der Teil der Rate, mit dem du das Darlehen zurückzahlst. Die anfängliche Tilgung wird in Prozent angegeben. Eine höhere Tilgung bedeutet eine höhere Rate, aber eine schnellere Entschuldung und weniger Zinskosten insgesamt.

## Sondertilgung

Viele Verträge erlauben zusätzliche Rückzahlungen pro Jahr, etwa aus Bonuszahlungen. Das kann die Laufzeit verkürzen. Ob und in welcher Höhe Sondertilgungen möglich sind, wird im Vertrag geregelt.

## Restschuld

Der Betrag, der nach Ablauf der Zinsbindung noch offen ist. Er ist wichtig, um das Risiko einer Anschlussfinanzierung einzuschätzen.

## Beleihungswert und Beleihungsauslauf

Die Bank ermittelt einen eigenen, meist vorsichtigen Wert der Immobilie (Beleihungswert). Der Beleihungsauslauf gibt an, wie viel Prozent davon finanziert werden. Je niedriger der Auslauf, desto geringer ist in der Regel das Risiko aus Sicht der Bank.

## Grundschuld

Die Sicherheit für die Bank, eingetragen im Grundbuch. Sie wird beim Notar bestellt und verursacht Notar- und Grundbuchkosten.

## Haushaltsrechnung

Die Bank prüft, ob die monatliche Rate zu deinem Einkommen und deinen Ausgaben passt. Bestehende Kredite fließen dabei mit ein. Jede Bank hat eigene Kriterien.

## Bereitstellungszinsen

Bei Neubauten wird das Darlehen oft in Teilbeträgen abgerufen. Für noch nicht abgerufene Beträge können nach einer Frist Bereitstellungszinsen anfallen.

## Ein einfaches Beispiel (unverbindlich)

Bei einem Darlehen von 200.000 €, einem angenommenen Sollzins von 3,5 % und einer anfänglichen Tilgung von 2 % ergibt sich eine Monatsrate von (3,5 % + 2 %) × 200.000 € / 12 = rund 917 €. *Der Zinssatz ist eine reine Beispielannahme und keine Aussage über aktuelle Konditionen.*

## Fazit

Wer die Grundbegriffe versteht, kann Angebote besser vergleichen und die richtigen Fragen stellen. Für deine individuelle Situation empfiehlt sich ein [persönliches Gespräch](/termin).`,
  },
  {
    slug: "immobilien-kassel-umgebung-orientierung",
    title: "Wohnen in Kassel und Umgebung: Worauf du bei der Ortswahl achten solltest",
    description:
      "Kassel, Baunatal, Vellmar, Lohfelden, Fuldatal oder Kaufungen? Kriterien für die Wahl des richtigen Wohnorts – ohne erfundene Preise.",
    theme: "Immobilien in Kassel",
    keywords: ["Immobilien kaufen Kassel", "Wohnung kaufen Kassel", "Haus kaufen Landkreis Kassel"],
    readingMinutes: 6,
    updated: "2026-12-16",
    body: `Die Lage ist bei einer Immobilie eines der wichtigsten Kriterien. Sie lässt sich später nicht ändern. Rund um Kassel gibt es sehr unterschiedliche Wohnlagen: urbane Stadtteile, gut angebundene Umlandgemeinden und ländlich geprägte Orte im Landkreis. Dieser Artikel gibt dir Kriterien an die Hand, mit denen du die Orte für dich vergleichen kannst.

## Kriterium 1: Dein Alltag

Wo arbeitest du, wo deine Partnerin oder dein Partner? Wie willst du pendeln: mit Auto, Rad, Bus, Tram oder Regionalbahn? Ein Wohnort, der auf dem Papier günstiger ist, kann durch lange Wege im Alltag Zeit und Geld kosten.

## Kriterium 2: Infrastruktur

- Einkaufsmöglichkeiten und Ärzte in der Nähe
- Kita- und Schulangebot, falls Familienplanung ein Thema ist
- Freizeit, Natur, Vereine
- Internetanbindung, gerade bei Homeoffice

## Kriterium 3: Wohnform

In der Stadt Kassel ist das Angebot an Eigentumswohnungen größer, in Umlandgemeinden wie Baunatal, Vellmar, Lohfelden, Fuldatal oder Kaufungen finden sich häufiger Reihen-, Doppel- und Einfamilienhäuser. Prüfe, welche Wohnform zu deinem Budget und deinen Plänen passt.

## Kriterium 4: Zukunftsperspektive

Gibt es Bebauungspläne für die Nachbarschaft? Wie entwickelt sich die Infrastruktur? Informationen findest du bei der jeweiligen Stadt- oder Gemeindeverwaltung.

## Woher bekommst du verlässliche Preisinformationen?

Wir nennen bewusst keine Quadratmeterpreise. Preise unterscheiden sich stark nach Lage, Zustand und Zeitpunkt, und veraltete Zahlen führen schnell zu falschen Erwartungen. Verlässliche Quellen sind zum Beispiel:

- der Grundstücksmarktbericht des zuständigen Gutachterausschusses
- die Bodenrichtwerte (in Hessen öffentlich abrufbar)
- aktuelle Angebote auf Immobilienportalen. Beachte aber: Angebotspreise sind keine tatsächlichen Kaufpreise.

## Kriterium 5: Der Zustand der Immobilie

Gerade bei älteren Gebäuden können Sanierungen anstehen (Dach, Heizung, Fenster, Dämmung). Diese Kosten solltest du vor dem Kauf einschätzen lassen, zum Beispiel durch eine Bausachverständige oder einen Bausachverständigen.

## Fazit

Die "beste" Lage gibt es nicht, nur die beste Lage für dich. Lege deine Kriterien fest, bevor du dich in ein Objekt verliebst. Wenn du wissen möchtest, welcher Rahmen finanziell zu dir passt, starte mit dem [Startklar-Check](/immobilien-check).`,
  },
  {
    slug: "finanzielle-vorbereitung-checkliste-unterlagen",
    title: "Finanziell startklar: Checkliste und Unterlagen für deine Finanzierung",
    description:
      "Welche Unterlagen Banken typischerweise sehen wollen und wie du dich Schritt für Schritt finanziell auf den Immobilienkauf vorbereitest.",
    theme: "Finanzielle Vorbereitung",
    keywords: ["Unterlagen Baufinanzierung", "Finanzierungsberatung Kassel", "Selbstauskunft"],
    readingMinutes: 6,
    updated: "2026-12-16",
    body: `Gute Vorbereitung spart Zeit und Nerven, gerade wenn es bei einem passenden Objekt schnell gehen muss. Diese Checkliste hilft dir, finanziell "startklar" zu sein.

## Teil 1: Deine Finanzen im Griff

- Haushaltsplan mit Einnahmen und Ausgaben der letzten drei Monate
- Übersicht über alle laufenden Verträge und Kredite
- Notgroschen auf einem separaten Konto
- Klare Sparrate und ein Eigenkapitalziel
- Bonität: Bezahle Rechnungen pünktlich und vermeide unnötige Kreditanfragen

Tipp: Du kannst einmal jährlich eine kostenlose Selbstauskunft bei der SCHUFA anfordern (Datenkopie nach Art. 15 DSGVO) und so prüfen, ob die gespeicherten Daten korrekt sind.

## Teil 2: Typische Unterlagen für die Finanzierung

Welche Unterlagen genau benötigt werden, legt jede Bank selbst fest. Häufig angefragt werden:

- Personalausweis
- Gehaltsabrechnungen der letzten Monate und die Dezember-Abrechnung des Vorjahres
- Arbeitsvertrag (vor allem bei kürzlich begonnenem Job)
- Kontoauszüge
- Nachweise über Eigenkapital
- Übersicht über bestehende Kredite
- Bei Selbstständigen: Jahresabschlüsse bzw. Einnahmen-Überschuss-Rechnungen und Steuerbescheide mehrerer Jahre

## Teil 3: Unterlagen zur Immobilie

- Exposé und Fotos
- Grundbuchauszug
- Flurkarte / Lageplan
- Grundrisse, Wohnflächenberechnung, Baubeschreibung
- Energieausweis
- Bei Eigentumswohnungen: Teilungserklärung, Wirtschaftsplan, Protokolle der letzten Eigentümerversammlungen

## Teil 4: Fragen, die du für dich klären solltest

- Wie hoch darf die monatliche Belastung höchstens sein, damit noch Luft bleibt?
- Wie lange soll die Zinsbindung sein?
- Brauche ich Flexibilität für Sondertilgungen?
- Wie bin ich abgesichert, falls mein Einkommen ausfällt?

## Fazit

Wer seine Unterlagen und Zahlen kennt, wirkt in Gesprächen souverän und kann schneller entscheiden. Mit dem [Startklar-Check](/immobilien-check) bekommst du einen ersten strukturierten Überblick.`,
  },
  {
    slug: "haeufige-finanzierungsfehler-vermeiden",
    title: "7 häufige Fehler bei der ersten Immobilienfinanzierung und wie du sie vermeidest",
    description:
      "Zu knappe Kalkulation, fehlender Puffer, falsche Zinsbindung: Typische Stolperfallen beim ersten Immobilienkauf.",
    theme: "Häufige Finanzierungsfehler",
    keywords: ["Fehler Baufinanzierung", "Baufinanzierung Kassel", "Immobilienfinanzierung Tipps"],
    readingMinutes: 6,
    updated: "2026-12-16",
    body: `Beim ersten Immobilienkauf ist vieles neu. Manche Fehler passieren besonders häufig. Die gute Nachricht: Die meisten lassen sich mit etwas Vorbereitung vermeiden.

## Fehler 1: Kaufnebenkosten unterschätzen

In Hessen fallen allein 6 % Grunderwerbsteuer an, dazu Notar, Grundbuch und gegebenenfalls Makler. Wer nur auf den Kaufpreis schaut, erlebt schnell eine böse Überraschung. Rechne die Nebenkosten mit dem [Rechner](/eigenkapitalrechner#nebenkosten) vorab durch.

## Fehler 2: Den gesamten Puffer ins Eigenkapital stecken

Wer jeden Euro in den Kauf steckt, hat bei der ersten Reparatur ein Problem. Ein Notgroschen gehört nicht ins Eigenkapital.

## Fehler 3: Die Rate zu knapp kalkulieren

Die Rate muss nicht nur heute, sondern auch in einigen Jahren tragbar sein: bei Elternzeit, Jobwechsel oder steigenden Lebenshaltungskosten. Plane Spielraum ein.

## Fehler 4: Instandhaltung vergessen

Eigentümer:innen zahlen Reparaturen selbst. Bei Wohnungen kommt das Hausgeld hinzu, bei Häusern sind Rücklagen für Dach, Heizung und Co. sinnvoll.

## Fehler 5: Die Zinsbindung nicht zur eigenen Planung passend wählen

Eine kurze Zinsbindung kann günstiger wirken. Nach ihrem Ablauf ist aber offen, zu welchem Zins die Restschuld weiterfinanziert wird. Überlege, wie viel Planungssicherheit du brauchst.

## Fehler 6: Nur auf den Zins schauen

Flexibilität (Sondertilgungen, Tilgungssatzwechsel), Bereitstellungszinsen und die Gesamtkosten über die Laufzeit sind ebenso wichtig wie der Zinssatz.

## Fehler 7: Zu spät mit der Vorbereitung anfangen

Wer erst mit der Planung beginnt, wenn das Traumobjekt gefunden ist, steht unter Zeitdruck. Besser: Finanzen frühzeitig ordnen und Eigenkapital aufbauen.

## Fazit

Die meisten Fehler entstehen aus Zeitdruck und fehlender Übersicht. Ein strukturierter Plan und eine ehrliche Einschätzung deiner Situation helfen, sie zu vermeiden. Starte mit dem [Startklar-Check](/immobilien-check) oder buche ein [unverbindliches Gespräch](/termin).`,
  },
  {
    slug: "gemeinsam-kaufen-paare",
    title: "Gemeinsam kaufen: Was Paare vor der ersten Immobilie klären sollten",
    description:
      "Einkommen, Eigenkapital, Eigentumsverhältnisse: Welche Fragen Paare vor einem gemeinsamen Immobilienkauf besprechen sollten.",
    theme: "Erste eigene Immobilie",
    keywords: ["Immobilie kaufen als Paar", "Erste Immobilie Kassel", "gemeinsam Immobilie kaufen"],
    readingMinutes: 6,
    updated: "2026-12-16",
    body: `Für viele Paare ist die erste gemeinsame Immobilie ein großes Ziel. Zwei Einkommen können die Finanzierung erleichtern, bringen aber auch Fragen mit sich, die man besser vorher klärt.

## Offen über Geld sprechen

Wie viel verdient jede:r? Welche Ausgaben, Schulden oder Verpflichtungen gibt es? Wie hoch ist das Eigenkapital auf beiden Seiten? Ehrlichkeit ist hier die Grundlage für einen tragfähigen Plan.

## Gemeinsame Ziele festlegen

- Wo wollt ihr wohnen, in der Stadt oder im Umland?
- Wohnung oder Haus?
- Ist Familienplanung ein Thema, und was bedeutet das für das Einkommen (z. B. Elternzeit, Teilzeit)?
- Wie viel monatliche Belastung fühlt sich für beide gut an?

## Eigentumsverhältnisse klären

Wer wird im Grundbuch eingetragen und zu welchen Anteilen? Wenn ihr unterschiedlich viel Eigenkapital einbringt, kann eine Regelung sinnvoll sein, die das berücksichtigt. Bei unverheirateten Paaren ist das besonders wichtig. Lass dich hierzu rechtlich beraten, zum Beispiel durch den Notar oder eine Rechtsanwältin.

## Absicherung bedenken

Eine gemeinsame Finanzierung bedeutet in der Regel, dass beide für das Darlehen haften. Was passiert, wenn ein Einkommen ausfällt? Absicherung ist ein wichtiges Thema für ein persönliches Gespräch.

## Gemeinsam sparen

Ein Gemeinschaftskonto für das Eigenkapital kann helfen, den Überblick zu behalten. Legt fest, wer wie viel einzahlt, und haltet das schriftlich fest.

## Fazit

Ein gemeinsamer Kauf ist nicht nur eine finanzielle, sondern auch eine partnerschaftliche Entscheidung. Wer die wichtigen Fragen früh klärt, startet entspannter in das Projekt. Im [Startklar-Check](/immobilien-check) könnt ihr eure gemeinsamen Zahlen eingeben.`,
  },
  {
    slug: "sparrate-berechnen-eigenkapitalziel",
    title: "Wie viel muss ich sparen? So berechnest du deine Sparrate fürs Eigenkapitalziel",
    description:
      "Mit einer einfachen Rechnung vom Eigenkapitalziel zur passenden monatlichen Sparrate – inklusive Beispielen.",
    theme: "Eigenkapital aufbauen",
    keywords: ["Sparrate berechnen", "Eigenkapital aufbauen Kassel", "Eigenkapitalrechner"],
    readingMinutes: 5,
    updated: "2026-12-16",
    body: `"Wie viel muss ich eigentlich sparen?" Die Antwort hängt von drei Faktoren ab: deinem Ziel, deinem Zeitraum und dem, was du schon hast. Mit einer einfachen Rechnung findest du deine persönliche Sparrate.

## Schritt 1: Das Ziel festlegen

Ein sinnvoller Startpunkt ist der Betrag für die Kaufnebenkosten, denn diese sollten in der Regel aus Eigenkapital bezahlt werden. Bei einem angenommenen Kaufpreis von 300.000 € und rund 8 % Nebenkosten (ohne Makler) wären das 24.000 €. Viele planen darüber hinaus zusätzliches Eigenkapital ein.

## Schritt 2: Den Zeitraum bestimmen

Wann möchtest du kaufen? In 3 Jahren sind das 36 Monate, in 5 Jahren 60 Monate.

## Schritt 3: Die Lücke berechnen

Ziel minus vorhandenes Eigenkapital ergibt die Lücke. Teile sie durch die Anzahl der Monate:

- Ziel 30.000 €, vorhanden 6.000 €, Zeitraum 4 Jahre (48 Monate)
- Lücke: 24.000 €
- Sparrate: 24.000 € / 48 = 500 € pro Monat

*Unverbindliches Rechenbeispiel ohne Zinsen.*

## Was, wenn die Sparrate zu hoch ist?

Dann gibt es drei Stellschrauben: Den Zeitraum verlängern, das Ziel anpassen oder Ausgaben reduzieren, um mehr sparen zu können. Oft ist eine Kombination sinnvoll.

## Und Zinsen?

Zinsen können das Sparen beschleunigen, sind aber nicht garantiert und hängen vom gewählten Sparweg ab. Unser [Eigenkapitalrechner](/eigenkapitalrechner) rechnet standardmäßig ohne Zinsen und lässt dich optional eine Modellannahme eingeben.

## Fazit

Mit Ziel, Zeitraum und Ausgangsbetrag wird aus dem vagen Wunsch ein konkreter Plan. Probiere verschiedene Sparraten im Rechner aus und vergleiche, wie sich kleine Unterschiede über die Jahre auswirken.`,
  },
];

export const getArticle = (slug: string) => articles.find((a) => a.slug === slug);
