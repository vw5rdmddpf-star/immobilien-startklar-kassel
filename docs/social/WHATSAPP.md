# WhatsApp Business – Einrichtung für den Start nach der Registrierung

> **Erst aktivieren, wenn die Registrierung als Vermittler vorliegt.** Bis dahin bleibt der
> WhatsApp-Button auf der Website aus (`NEXT_PUBLIC_WHATSAPP_NUMBER` leer).

## 1. Website einschalten

In den Umgebungsvariablen des Hostings (z. B. Vercel) setzen und neu bauen:
```
NEXT_PUBLIC_WHATSAPP_NUMBER=4917672461837
```
Danach erscheint auf **Kontakt** und **Termin** „Per WhatsApp schreiben“. WhatsApp öffnet sich erst nach einem Datenschutzhinweis (Zwei-Klick-Lösung); die Datenschutzerklärung bekommt automatisch den Abschnitt „Kontakt per WhatsApp“. Im Dashboard unter **Systemstatus** sieht man, ob WhatsApp aktiv ist.

## 2. WhatsApp Business App einrichten (Datenschutz)

- **Adressbuch-Zugriff für WhatsApp Business ausschalten** (Handy-Einstellungen → Apps → WhatsApp Business → Kontakte: aus). Sonst überträgt die App Nummern aus deinem Adressbuch an Meta.
- Am besten ein **eigenes Gerät oder eigene Nummer** für das Geschäft – keine privaten Kontakte in derselben App.
- Unternehmensprofil: Name „Immobilien-Startklar Kassel“, Beschreibung (unten), Website, E-Mail, Anschrift wie im Impressum.
- Chat-Backups: nur verschlüsselt (Einstellungen → Chats → Chat-Backup → Ende-zu-Ende-verschlüsseltes Backup).
- Chats nach Abschluss bzw. nach den Löschfristen (siehe Datenschutzerklärung) auch in WhatsApp löschen.

**Profilbeschreibung:**
```
Immobilien-Startklar Kassel – dein Weg zur ersten eigenen Immobilie beginnt mit einem guten Plan.
Unverbindliches Erstgespräch zu Eigenkapital, Nebenkosten & Finanzierung. Impressum & Datenschutz: immobilien-startklar-kassel.de
```

## 3. Nachrichten-Vorlagen

**Begrüßungsnachricht** (Unternehmenstools → Begrüßungsnachricht):
```
Hallo und danke für deine Nachricht! 👋
Ich melde mich so schnell wie möglich – meist innerhalb eines Werktags.

Kurz zum Datenschutz: Deine Nachricht wird über WhatsApp (Meta) übertragen. Bitte schick hier keine Gehaltsnachweise, Kontoauszüge oder andere sensible Unterlagen – die besprechen wir im Gespräch.
Datenschutzerklärung: https://immobilien-startklar-kassel.de/datenschutz
```

**Abwesenheitsnachricht:**
```
Danke für deine Nachricht! Ich bin gerade nicht erreichbar und melde mich am nächsten Werktag.
Bis dahin: Mit dem kostenlosen Startklar-Check siehst du in 3 Minuten, wo du stehst 👉 https://immobilien-startklar-kassel.de/immobilien-check
```

**Schnellantworten** (Unternehmenstools → Schnellantworten, Kürzel in Klammern):

- **/check**
  ```
  Hier kannst du in 3 Minuten deine Ausgangslage checken – kostenlos und unverbindlich: https://immobilien-startklar-kassel.de/immobilien-check
  ```
- **/termin**
  ```
  Gern! Wann passt es dir am besten – lieber Video, Telefon oder persönlich in Kassel? Nenn mir gern 2–3 Zeitfenster, dann bestätige ich dir einen Termin.
  ```
- **/nebenkosten**
  ```
  Was beim Kauf zusätzlich zum Kaufpreis anfällt, kannst du hier mit deinen Zahlen durchrechnen: https://immobilien-startklar-kassel.de/eigenkapitalrechner#nebenkosten
  ```
- **/datenschutz** (nach dem Anlegen im Dashboard – Link wird dort erzeugt)
  ```
  Danke! Ich habe deine Anfrage aufgenommen. Über diesen persönlichen Link kannst du deine gespeicherten Daten jederzeit einsehen, herunterladen oder löschen: [LINK AUS DEM DASHBOARD]
  ```
- **/keine-unterlagen**
  ```
  Danke dir! Bitte schick mir Unterlagen wie Gehaltsnachweise oder Kontoauszüge nicht per WhatsApp. Die schauen wir uns – falls nötig – gemeinsam im Gespräch an.
  ```

## 4. Ablauf pro Anfrage

1. Person schreibt per WhatsApp (oder Instagram-/TikTok-Nachricht).
2. Im Dashboard **Leads → „+ Lead manuell anlegen“**: Vorname, Nummer, Quelle, Anliegen, Datum; bestätigen, dass die Person selbst Kontakt aufgenommen hat.
3. Nach dem Speichern: Button **„Antwort mit Datenschutz-Link in WhatsApp öffnen“** – öffnet den Chat mit vorbereiteter Nachricht inklusive persönlichem Datenschutz-Link.
4. Ab dann wie jeder Lead: Status, Notizen, Wiedervorlagen, automatische Löschfrist.
