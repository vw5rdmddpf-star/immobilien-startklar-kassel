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

## Weg B – Vollautomatisch per Schnittstelle (aufwendig, mit Einschränkungen)

| | Instagram | TikTok |
|---|---|---|
| Schnittstelle | Instagram Graph API (Content Publishing) | TikTok Content Posting API |
| Voraussetzungen | Professional-Konto, Meta-Developer-App, Zugriffstoken | TikTok-Developer-App, **Prüfung (Audit) durch TikTok** |
| Einschränkung | Video muss unter einer öffentlichen URL liegen (z. B. auf der Website nach Go-live) | Ohne bestandenes Audit werden Videos nur **privat** veröffentlicht |
| Ablauf | Täglicher Job (z. B. GitHub Actions) postet das fällige Video | wie Instagram, aber erst nach Audit sinnvoll |

Weg B lohnt sich erst, wenn die Website live ist (für die Video-URLs) und regelmäßig gepostet wird. Für die ersten Wochen ist Weg A schneller und sicherer, weil du jedes Video beim Einplanen noch einmal siehst.

## Nach dem Posten

- Kommentare beantworten: nur allgemeines Wissen, keine individuelle Beratung (Antwortvorlage in `PROFILE.md`).
- Fragen aus Kommentaren sammeln – daraus werden neue Videos.
