# Phasenbericht – Immobilien-Startklar Kassel

Stand: 16.12.2026 · Status: **Phasen 1–8 umgesetzt und lokal getestet. Phase 9 (Veröffentlichung) wartet auf Freigabe.**

---

## Phase 1 – Konzept, Struktur, Marke

**Ergebnisse**
- Seitenstruktur: Start, Startklar-Check, Eigenkapitalrechner (inkl. Kaufnebenkosten Hessen), Finanzierungswissen, Ratgeber, Über das Projekt, Termin, Kontakt, Impressum, Datenschutz, Widerruf/Daten löschen, 5 Kampagnen-Landingpages (`/lp/...`, noindex).
- Corporate Design als Tailwind-Tokens (Navy #102B46, Sky #1680BE, Hellgrau #F1F4F6, Weiß, dezentes Grün), Schriften Plus Jakarta Sans + Inter (selbst gehostet über next/font).
- Logo: Wortmarke IMMOBILIEN-STARTKLAR + Signet (Dach + Schlüssel) als SVG.
- Anonyme Markenführung: keine Personen, Bewertungen oder Referenzen; tecis nur als Platzhalter-Hinweis bis zur Compliance-Freigabe.

**Dateien:** `src/config/site.ts`, `src/app/globals.css`, `src/components/Logo.tsx`, `public/logo*.svg`, `src/app/icon.svg`

## Phase 2 – Website & Design

**Ergebnisse:** Alle Seiten responsiv (Mobile First), Startseite mit Hero, CTAs, Check-Teaser, Sparrechner, Vorteilen, Finanzierungswissen, Regionalbezug, Ratgeber, FAQ und wiederholten CTAs. Barrierearm: Skip-Link, semantische Überschriften, Fokuszustände, `aria`-Attribute.
**Dateien:** `src/app/(site)/**`, `src/components/ui.tsx`, `Header.tsx`, `Footer.tsx`, `HeroVisual.tsx`, `CtaBand.tsx`, `Faq.tsx`

## Phase 3 – Check, Rechner, Lead-System

**Ergebnisse**
- Startklar-Check mit 11 Fragen, Ampel-Auswertung, Eigenkapital nach 3/5/10 Jahren, Sparpotenzial, offene Fragen, nächste Schritte, Nebenkostenhinweis; Auswertung im Browser, Speicherung nur bei Anfrage.
- Sparrechner (Diagramm, Sparratenvergleich, Zins nur optional als Modellannahme) und Kaufnebenkostenrechner Hessen (anpassbare Sätze, Stand-Datum).
- Lead-Formulare mit Vorname, E-Mail, optional Telefon, Kontaktweg, Zeitfenster; Einwilligungen ohne Vorauswahl, Nachweis mit Version, Text-Hash, Zeitstempel, IP-Hash; Newsletter per Double-Opt-in; Widerruf und Löschung über persönlichen Link.
- Spam-Schutz: Honeypot, Mindest-Ausfüllzeit, Rate-Limits.

**Nachtrag:** Auskunft nach Art. 15/20 DSGVO: Betroffene laden ihre Daten über den persönlichen Link selbst als JSON herunter; im Dashboard gibt es pro Lead einen protokollierten Auskunfts-Export.
**Dateien:** `src/lib/check.ts`, `calc.ts`, `leads.ts`, `lead-schema.ts`, `consent-texts*.ts`, `data-rights.ts`, `src/components/check/*`, `calculators/*`, `LeadForm.tsx`, `ManageData.tsx`, `src/app/api/leads|consent|data-request`, `prisma/schema.prisma`

## Phase 4 – KI-Assistent

**Ergebnisse:** „Dein Immobilien-Startklar-Assistent“ mit Claude API ausschließlich serverseitig (Streaming), Leitplanken im System-Prompt, Übergabe an Erstgespräch, Transparenzhinweis vor Nutzung, Limits pro Sitzung/IP/Eingabelänge, Fehlerbehandlung (Rate-Limit, Auth, Verbindung, Ablehnung), Verlauf 30 Tage, jederzeit löschbar.
**Dateien:** `src/lib/ai.ts`, `src/app/api/chat/route.ts`, `src/components/ChatWidget.tsx`
**Einschränkung:** Ohne `ANTHROPIC_API_KEY` **nicht live getestet**. Getestet sind Typprüfung, die Antwort „nicht eingerichtet“ (503) und die Oberfläche.

## Phase 5 – CRM-Dashboard & Automationen

**Ergebnisse:** Login mit Rollen (ADMIN/BERATER), Lead-Liste mit Filtern und Suche, Detailansicht mit allen sieben Status, Notizen, Wiedervorlagen, Zuweisung, Einwilligungsstatus, Quelle/UTM, Region, Zeithorizont, Check-Zusammenfassung; Benachrichtigungen; Benutzerverwaltung; Systemstatus der Integrationen mit E-Mail-Protokoll; Audit-Log. Täglicher Cron: Terminerinnerungen, fällige Wiedervorlagen, Tagesübersicht, automatische Löschfristen.
**Nachtrag WhatsApp:** WhatsApp-Kontakt auf Kontakt- und Terminseite (Zwei-Klick, standardmäßig aus, Schalter `NEXT_PUBLIC_WHATSAPP_NUMBER`), Leads manuell anlegen (WhatsApp/DM/Telefon) mit Nachweis und Datenschutz-Link, E-Mail für Leads optional, Anleitung und Vorlagen in `docs/social/WHATSAPP.md`.
**Nachtrag:** „Mein Konto“ mit Passwortänderung (Pflicht nach Start-/Reset-Passwort), Admin-Reset, Abmeldung aller anderen Sitzungen bei Änderung, Login-Limit zusätzlich pro Konto.
**Dateien:** `src/app/dashboard/**`, `src/proxy.ts`, `src/lib/auth.ts`, `session.ts`, `notify.ts`, `mail.ts`, `maintenance.ts`, `src/app/api/cron/maintenance`, `vercel.json`

## Phase 6 – Terminbuchung

**Ergebnisse:** Auswahl Video/Telefon/persönlich; mit Cal.com-Links echter Kalender (Zwei-Klick-Einbettung, nur echte Verfügbarkeiten); ohne Links deutlich gekennzeichneter **DEMO-MODUS** (Terminanfrage statt Buchung). Signierter Webhook für Buchung, Verschiebung, Absage und Termin-Ende, Zuordnung zum Lead.
**Dateien:** `src/components/BookingWidget.tsx`, `src/app/api/webhooks/calcom`, `src/app/api/appointments/request`
**Einschränkung:** Ohne Cal.com-Konto **nicht live getestet**. Der Webhook ist mit simulierten, korrekt signierten Anfragen getestet.

## Phase 7 – Content-System

**Ergebnisse:** 30 Instagram-Posts, 30 Reels, 30 TikToks und 10 Karussells (jeweils Hook, Inhalt, CTA, Bildidee, Hashtags), 10 Ratgeber-Artikel, 5 Kampagnen (Budget als Platzhalter), 5 Landingpages, 12-Wochen-Redaktionsplan. Freigabe-Workflow im Dashboard; **nichts wird automatisch veröffentlicht**. Export: `npm run content:export` → `docs/content/`.
**Nachtrag (Social-First-Start):** Phase-1-Schlusssätze (nur Wissen, ohne Beratungsangebot) für alle 100 Beiträge, 10 drehfertige Drehbücher (`docs/social/DREHBUECHER-PHASE-1.md`), Profil-Texte inkl. Impressum (`docs/social/PROFILE.md`).
**Dateien:** `src/content/*.ts`, `src/app/dashboard/(app)/content`, `kampagnen`, `scripts/export-content.ts`, `docs/content/*`

## Phase 8 – SEO, Domain, Sicherheit, Tests

**Ergebnisse:** Metadaten pro Seite, Open-Graph-Bild, JSON-LD (Organisation/WebSite, FAQ, Artikel), Sitemap, robots.txt (Indexierung bis Freigabe gesperrt), Search-Console-Vorbereitung, cookielose Reichweitenmessung optional. CSP und Security-Header. Domain per DENIC-RDAP geprüft (voraussichtlich frei, **nicht registriert**, siehe `docs/DOMAIN.md`). Compliance-Checkliste: `docs/COMPLIANCE-CHECKLISTE.md`.

**Testergebnisse (lokal, PostgreSQL 16)**

| Prüfung | Ergebnis |
|---|---|
| `npm run typecheck` | ✅ fehlerfrei |
| `npm run lint` | ✅ fehlerfrei |
| `npm test` (Vitest) | ✅ 28/28 |
| `npm run build` | ✅ erfolgreich |
| `npm run test:e2e` (Playwright, Produktions-Build) | ✅ 40/40 – Seiten, Header, Check → Lead mit Einwilligungsnachweis, Pflicht-Einwilligung, Honeypot, Rate-Limit, Login-Limit pro Konto, Chat-Transparenz, Demo-Termin, Dashboard-Login/Notiz/Status/Wiedervorlage, Content-Freigabe, CSV-Export, Webhook-Signatur, Cron, Barrierefreiheit (axe, WCAG 2.2 AA, 19 Seiten), Passwortänderung/-reset mit Sitzungsabmeldung, Selbstauskunft und Dashboard-Auskunft (Art. 15/20 DSGVO), Widerruf und Löschung, keine Konsolenfehler |
| Visuelle Kontrolle (Desktop 1366 px, Mobil 390 px) | ✅ |
| Barrierefreiheit (axe-core, WCAG 2.2 AA, automatisierbarer Teil) | ✅ 0 Verstöße – behoben: Kontrast Sky/Weiß, Warn- und Erfolgsfarbe, Name des Logo-Links, Tastaturzugang zur Vergleichstabelle |

**Nicht getestet (fehlende Zugangsdaten):** echte Claude-API-Antworten, echter E-Mail-Versand, echtes Cal.com-Konto, Produktions-Hosting.

## Phase 9 – Veröffentlichung

**Wartet auf deine ausdrückliche Freigabe.** Voraussetzungen:
1. Alle `[PLATZHALTER]` in `src/config/site.ts` ersetzt; Impressum und Datenschutz rechtlich geprüft.
2. tecis-Compliance-Freigabe (Außendarstellung, Werbemittel, KI-Einsatz, Datenhaltung).
3. Entscheidung und Vertrag Hosting, Datenbank, Domain (kostenpflichtig – nur durch dich).
4. Zugangsdaten eingetragen und Integrationen live getestet.
5. Danach: Indexierung freischalten, Search Console, Social-Beiträge einzeln freigeben.

---

## Benötigte Zugangsdaten und Entscheidungen

| Was | Wofür | Variable / Ort |
|---|---|---|
| Claude-API-Schlüssel | KI-Assistent | `ANTHROPIC_API_KEY` |
| SMTP-Zugang + interne Empfängeradresse | Bestätigungen, DOI, Erinnerungen | `SMTP_*`, `MAIL_FROM`, `NOTIFY_EMAIL` |
| Cal.com-Links (3 Ereignistypen) + Webhook-Secret | Echte Terminbuchung | `NEXT_PUBLIC_CALCOM_LINK_*`, `CALCOM_WEBHOOK_SECRET` |
| Produktionsdatenbank (EU) | Betrieb | `DATABASE_URL` |
| Betreiberangaben, Erlaubnisse, Registernummern, IHK | Impressum, Erstinformation | `src/config/site.ts` |
| tecis-Compliance-Freigabe + freigegebene Formulierung | Außendarstellung | `src/config/site.ts → affiliationNotice` |
| Hosting- und Domainentscheidung | Veröffentlichung | `docs/DOMAIN.md` |
| Optional: Analytics-Anbieter, Search-Console-Code | Reichweite/SEO | `NEXT_PUBLIC_ANALYTICS_*`, `NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION` |
