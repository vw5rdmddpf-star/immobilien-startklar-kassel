# Videos posten & planen

Die Videos entstehen mit `node scripts/social-videos.mjs` in `docs/social/videos/`.
Zu jedem Video gehört eine `<id>.txt` mit Caption und Hashtags, das Titelbild liegt in `docs/social/titelbilder/<id>.png`.

> **Freigabe:** Jedes Video vor dem Einplanen einmal ansehen. Eingeplante Beiträge gelten als von dir freigegeben.
> Phase-1-Regeln (nur Wissen, keine Beratung, keine Termine) siehe `PROFILE.md`.

## Weg A – Planen in den offiziellen Apps (sofort möglich, kostenlos, empfohlen)

Du lädst einmal pro Woche oder alle zwei Wochen die nächsten Videos hoch. Die Apps veröffentlichen sie dann automatisch zum geplanten Zeitpunkt.

**Instagram (Reels):** Meta Business Suite (Web oder App) → *Erstellen* → *Reel*
1. Video hochladen (`reel-XX.mp4`), Titelbild `titelbilder/reel-XX.png` als Cover wählen.
2. Caption und Hashtags aus `reel-XX.txt` einfügen.
3. Musik in der App aus der Musikbibliothek wählen (die Videos haben bewusst keine Musik – nur lizenzierte Musik aus der App verwenden).
4. *Planen* → Datum und Uhrzeit laut Redaktionsplan (`docs/content/redaktionsplan.csv`).
   Voraussetzung: Instagram-Konto als Professional-Konto (Business oder Creator).

**TikTok:** TikTok Studio im Browser (tiktok.com → *Hochladen*)
1. Video hochladen (`tt-XX.mp4`), Cover aus dem Titelbild wählen.
2. Caption und Hashtags aus `tt-XX.txt` einfügen.
3. Unter *Planen* Datum und Uhrzeit festlegen (TikTok erlaubt Planung nur einige Tage im Voraus).
4. Sound in der TikTok-App ergänzen ist nur beim direkten Posten möglich – alternativ ohne Musik posten.

**Gute Zeiten zum Start:** abends zwischen 18 und 21 Uhr. Nach 4–6 Wochen in den Statistiken nachsehen, wann deine Zielgruppe aktiv ist, und anpassen.

## Weg B – Instagram vollautomatisch (GitHub Actions)

Ein täglicher Job auf GitHub (`.github/workflows/instagram-autopost.yml`) veröffentlicht das Reel, das laut
`docs/social/autopost-instagram.json` für den Tag geplant ist – **nur wenn du es freigegeben hast** (`"approved": true`).
Das Video wird direkt hochgeladen, es muss nicht öffentlich im Netz liegen. Jede Veröffentlichung wird in
`docs/social/autopost-log.json` protokolliert, nichts wird doppelt gepostet.

> **Ungetestet:** Die Anbindung ist nach bestem Wissen gebaut, konnte aber noch nicht gegen Instagram getestet werden.
> Deshalb erst Schritt 4 (Zugangsprüfung), dann der Testlauf, dann ein einzelner Post.

**Schutzmechanismen**
- Ohne `"approved": true` wird nichts veröffentlicht – auch nicht bei manuellem Start.
- Steht in `autopost-instagram.json` `"enabled": false` (oder ist die GitHub-Variable `IG_AUTOPOST` = `false`), läuft der tägliche Job nur als Testlauf.
- Captions mit „Termin“, „Beratungsgespräch“, „Link in der Bio“ u. Ä. werden in Phase 1 blockiert.
- Der Zugriffsschlüssel liegt nur in den GitHub-Secrets und wird nie ausgegeben.

**Einrichtung (einmalig, ca. 30 Minuten)**
1. **Instagram** auf ein Professional-Konto (Business oder Creator) umstellen.
2. **Meta-App anlegen:** developers.facebook.com → *Meine Apps* → *App erstellen* → Anwendungsfall für Instagram
   (Inhalte verwalten/veröffentlichen) wählen → *API-Einrichtung mit Instagram-Login*.
   Dort dein Instagram-Konto hinzufügen und einen **Zugriffsschlüssel (Access Token)** erzeugen.
   Berechtigungen: `instagram_business_basic` und `instagram_business_content_publish`.
   Solange die App nur für dein eigenes Konto genutzt wird, ist keine App-Prüfung durch Meta nötig.
   Notiere die angezeigte **Instagram-User-ID**. (Menünamen können leicht abweichen.)
3. **GitHub:** Repository → *Settings* → *Secrets and variables* → *Actions*
   - *Secrets* → `IG_ACCESS_TOKEN` (der Schlüssel) und `IG_USER_ID` (die ID) anlegen.
   - Den Schlüssel **nie** in den Chat, eine Datei oder eine E-Mail kopieren.
4. **Zugang prüfen:** *Actions* → *Instagram-Autopost* → *Run workflow* → Modus `check`.
   Erfolgreich, wenn im Log „Zugang ok: @deinname“ steht.
5. **Testlauf:** in `autopost-instagram.json` bei `reel-01` `"approved": true` setzen (direkt auf GitHub bearbeiten),
   dann *Run workflow* → Modus `testlauf`, ID `reel-01`. Im Log steht die Caption, veröffentlicht wird nichts.
6. **Erster echter Post:** *Run workflow* → Modus `posten`, ID `reel-01`. Danach auf Instagram prüfen (Video, Cover, Caption).
   Das Cover wird aus dem Video gewählt (bei 1,5 s); in der Instagram-App kannst du es nachträglich durch das Titelbild ersetzen.
7. **Automatik einschalten:** in `autopost-instagram.json` `"enabled": true` setzen. Ab dann postet der Job täglich gegen 18:17 Uhr
   (Sommerzeit 19:17 Uhr), was für den Tag geplant **und** freigegeben ist.

**Laufender Betrieb**
- **Freigeben:** Video ansehen, dann in `autopost-instagram.json` `"approved": true` setzen. Termine kannst du dort ändern.
- **Stoppen:** in `autopost-instagram.json` `"enabled": false` setzen – oder auf GitHub unter *Settings → Secrets and variables → Actions → Variables* die Variable `IG_AUTOPOST` mit Wert `false` anlegen.
- **Schlüssel erneuern:** Der Zugriffsschlüssel läuft nach etwa 60 Tagen ab. Rechtzeitig in der Meta-App neu erzeugen
  und das Secret `IG_ACCESS_TOKEN` ersetzen. Schlägt ein Lauf fehl, schickt GitHub dir automatisch eine E-Mail.
- **Musik:** Per Schnittstelle kann keine Musik aus der Instagram-Bibliothek hinzugefügt werden – die Reels laufen ohne Ton.

## Tägliche Storys (automatisch)

- Jeden Tag gegen **12:17 Uhr** eine Story **„Tipp des Tages“** (30 Stück, `docs/social/story-tipps/`, Plan `autopost-stories.json`).
- Inhalt: die Phase-1-Texte der 30 Instagram-Beiträge als Story-Karte mit leiser Musik (7 Sekunden).
- Not-Aus nur für Storys: in `autopost-stories.json` `"enabled": false`. Not-Aus für alles: GitHub-Variable `IG_AUTOPOST` = `false`.
- **Umfrage-/Quiz-Storys** (`STORIES-PHASE-1.md`) zusätzlich von Hand posten – Sticker gehen nicht per Schnittstelle.
- Manuell starten: *Actions → Instagram-Autopost → Run workflow* → Art `story`.

## Weg B für TikTok

Über die TikTok-Schnittstelle werden Videos erst nach einer Prüfung (Audit) der App durch TikTok öffentlich veröffentlicht,
vorher nur privat. Bis dahin TikTok über Weg A planen.

## Stimme & Musik

Die Videos haben eine **synthetische Stimme**, die den Sprechtext aus dem Drehbuch vorliest, und **leise Hintergrundmusik**.

- **Stimme:** Piper (Open-Source-Sprachausgabe, läuft lokal) mit der Stimme „Thorsten“ (Lizenz CC0, frei nutzbar).
  Modell: `voice-de-thorsten-low.tar.gz` aus den GitHub-Releases von `rhasspy/piper` (v0.0.2), Python-Paket `piper-tts`.
- **Musik:** selbst komponiert per Skript (`python3 scripts/social-music.py` → `docs/social/audio/musik-*.wav`) – keine fremden Samples, keine Lizenzkosten.
- **Mischung:** Stimme auf ca. −15 LUFS normalisiert, Musik deutlich leiser und beim Sprechen automatisch abgesenkt.
- **Transparenz:** Jede Caption enthält „🔊 Stimme: KI-generiert (Text-to-Speech) · Musik: eigene Komposition“.
  Beim Posten in der App zusätzlich das Label **„KI-Info“** setzen, wenn Instagram/TikTok es anbietet.

Videos mit Stimme erzeugen:
```
PIPER_PY=<venv>/bin/python PIPER_MODEL=<pfad>/de-thorsten-low.onnx node scripts/social-videos.mjs [ids]
```
Ohne `PIPER_PY`/`PIPER_MODEL` entstehen Videos ohne Ton (wie bisher).

## Nach dem Posten

- Kommentare beantworten: nur allgemeines Wissen, keine individuelle Beratung (Antwortvorlage in `PROFILE.md`).
- Fragen aus Kommentaren sammeln – daraus werden neue Videos.
