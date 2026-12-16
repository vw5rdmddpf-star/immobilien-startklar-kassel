# Compliance-Checkliste vor Veröffentlichung

> Diese Liste ist eine **technische und organisatorische Arbeitshilfe, keine Rechtsberatung**.
> Rechtsgrundlagen und Pflichten bitte durch eine Rechtsanwältin/einen Rechtsanwalt bzw. die
> zuständige Compliance-Abteilung prüfen lassen. Stand der Liste: 16.12.2026.

Legende: ☐ offen · Verantwortlich: **B** = Betreiber, **R** = Rechtsberatung, **C** = tecis-Compliance, **T** = Technik

## 1. Betreiber- und Pflichtangaben

| ☐ | Prüfpunkt | Wer | Wo im Projekt |
|---|---|---|---|
| ☐ | Impressum nach § 5 DDG: Name, Anschrift, E-Mail, Telefon eingetragen (keine USt-IdNr.) – Anschrift der IHK Kassel-Marburg und Schlichtungsstellen gegen offizielle Quellen prüfen | B, R | `src/config/site.ts`, `/impressum` |
| ☐ | Verantwortlicher nach § 18 Abs. 2 MStV für redaktionelle Inhalte (Ratgeber, Social) | B, R | `site.ts → responsibleForContent` |
| ☐ | **Registrierung im Vermittlerregister liegt laut Betreiber noch nicht vor (Stand 16.12.2026). Ohne Registrierung keine Vermittlungstätigkeit und keine Veröffentlichung.** Danach Registrierungsnummer eintragen; prüfen, ob neben Versicherungsvermittlung weitere Tätigkeiten (z. B. Immobiliardarlehen) eingetragen sind – nur diese nennen | B, R |
| ☑ | Angabe zu Beteiligungen: laut Betreiber keine – im Impressum eingetragen | B | `site.ts → permits` |
| ☐ | Registernummern im Vermittlerregister (DIHK) korrekt, zuständige IHK/Erlaubnisbehörde genannt | B | `site.ts` |
| ☐ | Statusangaben/Erstinformation nach § 15 VersVermV und § 15 ImmVermV (bzw. geltende Fassung): Bereitstellung beim ersten Geschäftskontakt sicherstellen | B, C | Prozess im Erstgespräch |
| ☐ | Schlichtungsstellen (z. B. Versicherungsombudsmann/Ombudsmann Private Kranken- und Pflegeversicherung) und Hinweis zu Verbraucherstreitbeilegung (§ 36 VSBG) prüfen | R | `/impressum` |
| ☐ | Hinweis auf OS-Plattform: Die Pflicht zur Verlinkung ist nach unserem Kenntnisstand mit Abschaltung der EU-OS-Plattform 2025 entfallen – **aktuellen Stand prüfen** | R | `/impressum` |

## 2. Verhältnis zu tecis

| ☐ | Prüfpunkt | Wer |
|---|---|---|
| ☐ | Ist eine eigene Marke/Website eines tecis-Beraters zulässig? Interne Richtlinien zu Eigenwerbung, Websites und Social Media einholen | C |
| ☐ | **Status geklärt: gebundener Vermittler.** Auf Wunsch des Betreibers wird tecis nicht genannt. Als gebundener Vermittler ist aber in der Regel anzugeben, für welches Unternehmen vermittelt wird bzw. wer die Haftung übernimmt (Impressum/Erstinformation). Mit tecis-Compliance klären, welche Angabe Pflicht ist – Platzhalter `liabilityNotice` in `src/config/site.ts` | C, R |
| ☐ | Bezeichnung „Makler“ wurde überall entfernt (gebundener Vermittler ≠ Makler) – Texte vor Veröffentlichung nochmals darauf prüfen | B |
| ☐ | Werbemittelfreigabe für Website-Texte, Ratgeber, Social-Beiträge, Kampagnen und Landingpages | C |
| ☐ | Klären, ob Leads/Gesprächsnotizen in eigenen Systemen gespeichert werden dürfen oder in tecis-Systeme gehören (Datenhoheit, Auftragsverhältnis) | C, R |
| ☐ | Klären, ob der KI-Assistent im Rahmen der tecis-Vorgaben zulässig ist | C |

## 3. Datenschutz (DSGVO, BDSG, TDDDG)

| ☐ | Prüfpunkt | Wer | Wo im Projekt |
|---|---|---|---|
| ☐ | Datenschutzerklärung (Entwurf) rechtlich prüfen und vervollständigen (Verantwortlicher, Zwecke, Rechtsgrundlagen, Empfänger, Drittlandübermittlung, Speicherdauer, Betroffenenrechte, Beschwerderecht HBDI) | R | `/datenschutz` |
| ☐ | Verzeichnis von Verarbeitungstätigkeiten (Art. 30 DSGVO) anlegen: Website, Check, Leads, CRM, Chat, Termin, E-Mail, Newsletter | B | – |
| ☐ | AVV (Art. 28 DSGVO) mit: Vercel, Neon, E-Mail-Anbieter, Anthropic (Cal.com entfällt vorerst) | B | – |
| ☐ | **E-Mail über Gmail:** Für privates Gmail gibt es keinen Auftragsverarbeitungsvertrag. Für Kundenkommunikation Google Workspace (mit AVV) oder einen anderen Anbieter mit AVV nutzen | B, R | `.env.example` |
| ☐ | Drittlandübermittlung (USA) prüfen: EU-US Data Privacy Framework/Standardvertragsklauseln je Anbieter | R | – |
| ☐ | Einwilligungstexte freigeben (Kontakt, Check-Daten, Newsletter) – Versionen in `consent-texts-client.ts` | R | `src/lib/consent-texts-client.ts` |
| ☐ | Rechtsgrundlage für Kontaktaufnahme nach Anfrage (Art. 6 Abs. 1 lit. b/a DSGVO) und für Werbung (Einwilligung, § 7 UWG) bestätigen | R | – |
| ☐ | Newsletter nur mit Double-Opt-in (umgesetzt) – Abmeldelink in jeder Mail sicherstellen, sobald Newsletter-Versand eingerichtet ist | T | `/api/consent/confirm` |
| ☐ | Löschfristen in `src/config/retention.ts` fachlich bestätigen (Lead inaktiv 365 Tage, Chat 30 Tage, Audit-Log 3 Jahre) und mit gesetzlichen Aufbewahrungspflichten (z. B. Beratungsdokumentation) abgleichen | R, B | `src/config/retention.ts` |
| ☐ | § 25 TDDDG: Website setzt nur technisch notwendige Speicherung (Session-Cookie Dashboard, Chat-Sitzung, sessionStorage für UTM/Hinweise) – prüfen, ob das jeweils „unbedingt erforderlich“ ist; Cal.com-Einbettung erst nach Klick | R | `UtmCapture`, `ChatWidget`, `BookingWidget` |
| ☐ | Analytics nur cookielos oder mit Einwilligungsbanner; ohne Prüfung deaktiviert lassen | R | `.env` |
| ☐ | Prozess für Auskunft, Berichtigung, Löschung (Art. 15–17 DSGVO) festlegen; Selbstauskunft/Download, Widerruf und Löschung über `/widerruf`, Auskunfts-Export und Löschung im Dashboard vorhanden | B | Dashboard, `/widerruf` |
| ☐ | Datenpannen-Prozess (Art. 33/34 DSGVO) festlegen | B | – |
| ☐ | Datenschutz-Folgenabschätzung: Erforderlichkeit prüfen (Finanzdaten + KI) | R | – |

## 4. KI-Assistent

| ☐ | Prüfpunkt | Wer |
|---|---|---|
| ☐ | Transparenz nach Art. 50 KI-Verordnung: Nutzer erkennen, dass sie mit einer KI interagieren (umgesetzt: Hinweis vor erster Nutzung und im Chatfenster) – Formulierung prüfen | R |
| ☐ | Hinweis im Chat, keine sensiblen Daten einzugeben (umgesetzt) – prüfen | R |
| ☐ | Leitplanken im System-Prompt (`src/lib/ai.ts`) fachlich prüfen: keine Kreditentscheidung, keine Produktempfehlung, keine Rechts-/Steuerberatung, keine erfundenen Förderprogramme | B, C |
| ☐ | Vor Livegang mit echten Testfragen prüfen (inkl. Versuchen, die Leitplanken zu umgehen), Ergebnis dokumentieren | B, T |
| ☐ | Ausgabenlimit in der Claude Console setzen | B |

## 5. Werbung und Inhalte (UWG, Finanzwerbung)

| ☐ | Prüfpunkt | Wer |
|---|---|---|
| ☐ | Keine Finanzierungs-, Zins- oder Renditeversprechen; alle Rechenbeispiele als unverbindlich gekennzeichnet (umgesetzt) – Texte final prüfen | C, R |
| ☐ | Kaufnebenkosten-Annahmen (Grunderwerbsteuer Hessen 6,0 %, Notar/Grundbuch, Makler) vor Veröffentlichung und danach regelmäßig verifizieren, Stand-Datum in `src/config/finance.ts` anpassen | B |
| ☐ | Keine erfundenen Bewertungen, Personen oder Referenzen (eingehalten) – bei späterer Nutzung echter Kundenstimmen schriftliche Einwilligung | B |
| ☐ | Bilder/Grafiken: nur eigene oder lizenzierte Werke, Lizenznachweise ablegen | B |
| ☐ | Social Media: Impressum in allen Profilen verlinken; Werbekennzeichnung bei bezahlten Beiträgen | B |
| ☐ | **Phase 1 (vor Registrierung):** nur Wissensinhalte – keine Beratungs-/Terminangebote, keine Kontaktdaten per DM sammeln, keine Anzeigen (siehe `docs/social/PROFILE.md`). Prüfen lassen, ob das Profil-Impressum bereits Vermittlerangaben braucht | B, R |
| ☐ | Instagram/TikTok-Profile: gemeinsame Verantwortlichkeit mit der Plattform (Art. 26 DSGVO) – Datenschutzhinweis für die Profile ergänzen | R |
| ☐ | **WhatsApp (nach Registrierung):** Adressbuch-Zugriff aus, eigenes Gerät/Nummer, verschlüsselte Backups, Datenschutzerklärung-Abschnitt prüfen (erscheint automatisch bei Aktivierung) – siehe `docs/social/WHATSAPP.md` | B, R |
| ☐ | Manuell erfasste Leads (WhatsApp/DM/Telefon): Nachweistext in `src/lib/manual-lead.ts` rechtlich prüfen | R |
| ☐ | Meta-Anzeigen: Special Ad Category „Financial products and services“ beachten (eingeschränktes Alters-/Standort-Targeting) | B |
| ☐ | Tracking-Pixel (Meta/TikTok) nur mit Einwilligung; derzeit nicht eingebaut | R, T |

## 6. Technik und Betrieb

| ☐ | Prüfpunkt | Wer |
|---|---|---|
| ☐ | Barrierefreiheit: Prüfen, ob das Barrierefreiheitsstärkungsgesetz (BFSG) anwendbar ist (Ausnahme für Kleinstunternehmen bei Dienstleistungen prüfen). Automatische Prüfung nach WCAG 2.2 AA ist bestanden; eine manuelle Prüfung (Screenreader, Tastatur) wird trotzdem empfohlen | R, T |
| ☐ | Hosting hinter einem Proxy, der `x-forwarded-for` selbst setzt (Vercel: ja) – sonst IP-basierte Limits anpassen | T |
| ☐ | Alle `[PLATZHALTER]` ersetzt (`grep -rn "PLATZHALTER" src`) | B, T |
| ☐ | Produktions-Secrets neu erzeugt, Seed-Admin-Passwort geändert, Zwei-Personen-Prinzip für Admin-Rollen geklärt | B |
| ☐ | Backups der Datenbank (Anbieterfunktion) aktiviert und Wiederherstellung getestet | T |
| ☐ | SMTP mit SPF/DKIM/DMARC, Testversand aller Mailtypen (Bestätigung, DOI, Erinnerung, Tagesübersicht) | T |
| ☐ | Cal.com-Webhook mit echter Buchung getestet | T |
| ☐ | E2E-Test gegen Staging erfolgreich | T |
| ☐ | Nach Freigabe: `NEXT_PUBLIC_ALLOW_INDEXING=true`, Search Console einrichten | T |

## 7. Freigabe

| Freigabe | Name | Datum |
|---|---|---|
| Betreiber | | |
| Rechtsberatung (Impressum, Datenschutz, Einwilligungen) | | |
| tecis-Compliance (Werbemittel, Außendarstellung) | | |

Die Veröffentlichung (Phase 9) erfolgt erst nach allen drei Freigaben.
