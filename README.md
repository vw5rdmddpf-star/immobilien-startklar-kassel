# Immobilien-Startklar Kassel

Lead-Plattform für junge Menschen (20–35) in Kassel und Umgebung auf dem Weg zur ersten eigenen Immobilie.
Claim: **„Dein Weg zur ersten eigenen Immobilie beginnt mit einem guten Plan.“**

> ⚠️ **Nicht veröffentlichen, bevor** alle `[PLATZHALTER]` ersetzt, Impressum/Datenschutz rechtlich geprüft
> und die Freigaben aus [`docs/COMPLIANCE-CHECKLISTE.md`](docs/COMPLIANCE-CHECKLISTE.md) vorliegen.
> Bis dahin blockiert `robots.txt` die Indexierung (`NEXT_PUBLIC_ALLOW_INDEXING` nicht gesetzt).

## Funktionsumfang

| Bereich | Wo | Status ohne Zugangsdaten |
|---|---|---|
| Website (Start, Check, Rechner, Wissen, Ratgeber, Über, Termin, Kontakt, Impressum, Datenschutz, Widerruf) | `src/app/(site)` | voll funktionsfähig |
| Startklar-Check (11 Fragen, Auswertung, 3/5/10-Jahres-Prognose) | `src/components/check`, `src/lib/check.ts` | voll funktionsfähig |
| Eigenkapital- und Kaufnebenkostenrechner (Hessen) | `src/components/calculators`, `src/config/finance.ts` | voll funktionsfähig |
| Lead-Formulare mit Einwilligungsnachweis, Double-Opt-in, Widerruf/Löschung | `src/lib/leads.ts`, `/widerruf` | funktionsfähig, E-Mails nur mit SMTP |
| KI-Assistent (Claude API, serverseitig, Rate-Limits, Löschung) | `src/app/api/chat`, `src/lib/ai.ts` | zeigt „noch nicht eingerichtet“ |
| Terminbuchung (Cal.com, Webhook) | `src/components/BookingWidget.tsx`, `/api/webhooks/calcom` | **Demo-Modus**: nur Terminanfrage |
| CRM-Dashboard (Leads, Status, Notizen, Wiedervorlagen, Rollen ADMIN/BERATER, Passwortverwaltung) | `/dashboard` | voll funktionsfähig |
| Automationen (Erinnerungen, Wiedervorlagen, Tagesübersicht, Löschfristen) | `/api/cron/maintenance` | funktionsfähig, E-Mails nur mit SMTP |
| Content-System (100 Social-Beiträge, 10 Artikel, 5 Kampagnen, 5 Landingpages, Redaktionsplan) | `src/content`, `/dashboard/content` | Entwürfe, Freigabe im Dashboard |
| SEO (Metadaten, JSON-LD, Sitemap, robots) | `src/app/sitemap.ts`, `robots.ts` | Indexierung bis zur Freigabe gesperrt |

## Tech-Stack

Next.js 16 (App Router, TypeScript), Tailwind CSS 4, PostgreSQL + Prisma, Anthropic SDK (Claude), jose (Sessions), bcryptjs, nodemailer, zod, Vitest, Playwright.

## Lokale Einrichtung

Voraussetzungen: Node.js ≥ 20.9, PostgreSQL ≥ 14.

```bash
npm install
cp .env.example .env          # Werte eintragen (mindestens DATABASE_URL, SESSION_SECRET, IP_HASH_SALT, CRON_SECRET)
npm run db:migrate            # Tabellen anlegen
ADMIN_EMAIL=... ADMIN_PASSWORD=... npm run db:seed   # ersten Admin anlegen (idempotent)
npm run dev                   # http://localhost:3000
```

Geheimnisse erzeugen: `openssl rand -hex 32` (SESSION_SECRET, CRON_SECRET), `openssl rand -hex 16` (IP_HASH_SALT).
Das Dashboard ist unter `/dashboard` erreichbar. Beim ersten Login mit dem Seed-Passwort führt das Dashboard direkt zu **„Mein Konto“**, um ein eigenes Passwort zu setzen. Neue Benutzer:innen erhalten ein Startpasswort und müssen es ebenfalls ändern. Admins können Passwörter unter „Benutzer“ zurücksetzen; jede Änderung meldet alle anderen Sitzungen des Kontos ab.

## Tests

```bash
npm run typecheck     # TypeScript
npm run lint          # ESLint
npm test              # Unit-Tests (Rechner, Check, Spam-/Einwilligungslogik)
npm run build && npm start -- -p 3100 &   # Produktions-Build starten
CALCOM_WEBHOOK_SECRET=e2e-secret npm run test:e2e   # End-to-End-Test gegen http://localhost:3100 (inkl. axe-Barrierefreiheitsprüfung)
```

Auf GitHub laufen alle diese Prüfungen automatisch bei jedem Push (`.github/workflows/ci.yml`, mit eigener Test-Datenbank und reinen Testwerten).

Der E2E-Test legt Testdaten an (Leads mit Vorname „E2E“). Nicht gegen die Produktionsdatenbank laufen lassen.

## Integrationen einrichten

### KI-Assistent (Claude API)
1. API-Schlüssel in der Claude Console erstellen, Ausgabenlimit setzen.
2. `ANTHROPIC_API_KEY` **nur serverseitig** setzen (nie mit `NEXT_PUBLIC_`). Modell über `ANTHROPIC_MODEL` (Standard `claude-opus-5-5`).
3. Limits über `CHAT_MAX_*` anpassen. Leitplanken stehen im System-Prompt in `src/lib/ai.ts`.
4. Datenschutz: Auftragsverarbeitung/Datenübermittlung mit Anthropic prüfen und in der Datenschutzerklärung nennen (siehe Compliance-Checkliste).

### E-Mail (SMTP)
`SMTP_HOST`, `SMTP_PORT`, `SMTP_USER`, `SMTP_PASSWORD`, `MAIL_FROM`, `NOTIFY_EMAIL` setzen. Ohne SMTP werden E-Mails im Dashboard unter „System“ als `SKIPPED_NOT_CONFIGURED` protokolliert. Empfehlung: EU-Anbieter mit AVV; SPF, DKIM und DMARC für die Absenderdomain einrichten.

### Terminbuchung (Cal.com)
1. Drei Ereignistypen anlegen (Video, Telefon, persönlich) – Verfügbarkeiten pflegt Cal.com, die Website zeigt nur echte freie Zeiten.
2. Links in `NEXT_PUBLIC_CALCOM_LINK_VIDEO|TELEFON|PERSOENLICH` eintragen. Der Kalender wird erst nach Klick (Zwei-Klick-Lösung) geladen.
3. Webhook in Cal.com → Settings → Developer → Webhooks: URL `https://<domain>/api/webhooks/calcom`, Ereignisse *Booking created, rescheduled, cancelled, meeting ended*, Secret = `CALCOM_WEBHOOK_SECRET`.
4. Buchungen werden über die E-Mail-Adresse einem Lead zugeordnet bzw. als neuer Lead angelegt.

### Reichweitenmessung (optional)
Nur cookielose Lösung (z. B. Plausible, EU-Hosting) über `NEXT_PUBLIC_ANALYTICS_SCRIPT`/`_DOMAIN`. Die CSP in `next.config.ts` muss dann um die Script-Domain ergänzt werden.

## Deployment (Vorschlag: Vercel + EU-Datenbank)

1. Repository bei Vercel importieren, Region `fra1` (in `vercel.json` gesetzt).
2. Managed PostgreSQL in der EU (z. B. Neon Frankfurt oder Supabase Frankfurt), `DATABASE_URL` setzen.
3. Alle Variablen aus `.env.example` in Vercel hinterlegen, `NEXT_PUBLIC_SITE_URL` auf die echte Domain.
4. Build-Befehl: `npm run build`; vor dem ersten Start `npm run db:deploy` und `npm run db:seed` gegen die Produktions-DB ausführen.
5. Cron: `vercel.json` ruft täglich `/api/cron/maintenance` auf (Vercel sendet `Authorization: Bearer $CRON_SECRET`).
6. Domain verbinden (siehe [`docs/DOMAIN.md`](docs/DOMAIN.md)), HTTPS erzwingt Vercel automatisch.
7. **Erst nach Freigabe**: `NEXT_PUBLIC_ALLOW_INDEXING=true`, Google Search Console einrichten (`NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION`), Sitemap `https://<domain>/sitemap.xml` einreichen.

AVVs mit Hoster, Datenbankanbieter, SMTP, Cal.com, Anthropic und ggf. Analytics abschließen.

## Inhalte pflegen

- Betreiberdaten, Erlaubnisse, Registernummern: `src/config/site.ts` (`[PLATZHALTER]` ersetzen).
- Kaufnebenkosten-Annahmen und Stand-Datum: `src/config/finance.ts` – vor Veröffentlichung und danach regelmäßig prüfen.
- Artikel: `src/content/articles.ts`, FAQ: `src/content/faq.ts`, Social/Kampagnen: `src/content/social.ts`, `campaigns.ts`.
- Export für Abstimmung/Compliance: `npm run content:export [YYYY-MM-DD]` → `docs/content/` (CSV mit `;` für Excel, Markdown).
- Bilder: Aktuell eigene SVG-Illustrationen. Für Fotos nur lizenzierte Bilder mit dokumentierten Nutzungsrechten verwenden.
- Einwilligungstexte: `src/lib/consent-texts-client.ts`. **Bei Textänderung Version erhöhen** – Nachweise speichern Version + Hash.

## Sicherheit & Datenschutz (Kurzüberblick)

- API-Schlüssel ausschließlich serverseitig; CSP und Security-Header in `next.config.ts`.
- Dashboard per Login (bcrypt, signierte HttpOnly-Session, Rollen ADMIN/BERATER), Audit-Log.
- IP-Adressen nur gesalzen gehasht; Rate-Limits auf allen öffentlichen Endpunkten; Honeypot und Mindest-Ausfüllzeit.
- Login und Passwortänderung zusätzlich pro Konto begrenzt. IP-Limits verlassen sich auf `x-forwarded-for` – nur hinter einem Proxy betreiben, der diesen Header selbst setzt (Vercel tut das).
- Barrierefreiheit: automatische Prüfung nach WCAG 2.2 AA (axe-core) im E2E-Test. Für Text und Buttons wird ein minimal dunklerer Sky-Ton (`#1374AE`) genutzt, die Markenfarbe `#1680BE` bleibt für Logo und Grafiken.
- Einwilligungen ohne Vorauswahl, mit Zweck, Version, Text-Hash und Zeitstempel; Newsletter per Double-Opt-in.
- Betroffene können über `/widerruf` (Link in jeder Bestätigung) ihre Daten herunterladen (Art. 15/20 DSGVO), widerrufen und löschen. Im Dashboard gibt es pro Lead einen protokollierten Auskunfts-Export.
- Automatische Löschfristen: `src/config/retention.ts`.
