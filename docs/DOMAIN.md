# Domain: immobilien-startklar-kassel.de

**Status: vorbereitet, NICHT registriert.** Eine Registrierung erfolgt nur nach ausdrücklicher Zustimmung des Betreibers.

## Verfügbarkeitsprüfung (16.12.2026)

Abfrage über den offiziellen RDAP-Dienst der DENIC (`https://rdap.denic.de/domain/<name>`).
Antwort `404 Not Found` = keine Registrierung gefunden → voraussichtlich frei.
Gegenproben `denic.de` und `kassel.de` lieferten `200` (registriert), die Abfrage funktioniert also.

| Domain | Ergebnis |
|---|---|
| immobilien-startklar-kassel.de | voraussichtlich frei (404) |
| immobilien-startklar.de | voraussichtlich frei (404) |
| immobilienstartklar-kassel.de | voraussichtlich frei (404) |
| startklar-immobilie-kassel.de | voraussichtlich frei (404) |
| erste-immobilie-kassel.de | voraussichtlich frei (404) |

Verfügbarkeit kann sich jederzeit ändern – direkt vor der Registrierung erneut prüfen:

```bash
curl -s -o /dev/null -w "%{http_code}\n" https://rdap.denic.de/domain/immobilien-startklar-kassel.de
```

## Empfehlung

- Hauptdomain: **immobilien-startklar-kassel.de**.
- Optional zusätzlich **immobilien-startklar.de** (Schutz der Marke, Weiterleitung per 301 auf die Hauptdomain).
- Vor Registrierung Markenrecherche (DPMA/EUIPO) zu „Immobilien-Startklar“ durchführen, um Konflikte zu vermeiden.

## Registrierung (nach Zustimmung)

1. Registrar wählen (z. B. deutscher Anbieter mit AVV, DNSSEC). Kosten: laufende Jahresgebühr des Registrars – **Vertrag nur durch den Betreiber**.
2. Domain-Inhaber: der Betreiber persönlich (nicht eine Agentur), Daten identisch mit Impressum.
3. DNS bei Vercel-Hosting:
   - A-Eintrag für `@` und CNAME für `www` exakt mit den Werten, die Vercel unter Project → Settings → Domains anzeigt.
4. E-Mail: MX-Einträge des Mailanbieters, SPF (`v=spf1 include:<anbieter> -all`), DKIM, DMARC (`v=DMARC1; p=quarantine; rua=mailto:...`).
5. `NEXT_PUBLIC_SITE_URL` und `MAIL_FROM` auf die Domain setzen.
6. Google Search Console: Domain-Property per DNS-TXT bestätigen – erst nach Veröffentlichungsfreigabe.
