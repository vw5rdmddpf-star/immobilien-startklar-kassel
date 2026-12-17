import { describe, expect, it } from "vitest";
import { readFileSync, readdirSync } from "node:fs";
import { join } from "node:path";
import { buildCaption, selectDue, todayBerlin } from "../scripts/instagram-autopost.mjs";
import { parseScripts, spoken } from "../scripts/social-videos.mjs";

const plan = {
  posts: [
    { date: "2027-01-06", id: "reel-01", approved: true },
    { date: "2027-01-06", id: "reel-02", approved: false },
    { date: "2027-01-13", id: "reel-03", approved: true },
  ],
};

describe("Instagram-Autopost", () => {
  it("postet nur freigegebene Einträge des Tages", () => {
    expect(selectDue(plan, [], { today: "2027-01-06" }).map((p: { id: string }) => p.id)).toEqual(["reel-01"]);
  });
  it("postet nichts doppelt", () => {
    expect(selectDue(plan, [{ id: "reel-01" }], { today: "2027-01-06" })).toEqual([]);
  });
  it("manuelle Auswahl per ID braucht trotzdem Freigabe", () => {
    expect(selectDue(plan, [], { id: "reel-02" })).toEqual([]);
    expect(selectDue(plan, [], { id: "reel-03" })).toHaveLength(1);
  });
  it("rechnet das Datum in deutscher Zeit", () => {
    expect(todayBerlin(new Date("2027-01-05T23:30:00Z"))).toBe("2027-01-06");
  });
  it("blockiert Beratungs-/Terminformulierungen in Phase 1", () => {
    expect(() => buildCaption({ id: "x", caption: "Jetzt Termin buchen", hashtags: "#a" })).toThrow();
  });
  it("alle Drehbuch-Captions sind Phase-1-tauglich", () => {
    const dir = join(process.cwd(), "docs", "social");
    const videos = readdirSync(dir)
      .filter((f) => /^DREHBUECHER-PHASE-1.*\.md$/.test(f))
      .flatMap((f) => parseScripts(readFileSync(join(dir, f), "utf8")));
    expect(videos.length).toBe(40);
    for (const v of videos) expect(() => buildCaption(v)).not.toThrow();
  });
  it("Captions enthalten den Hinweis auf die KI-Stimme", () => {
    expect(buildCaption({ id: "x", caption: "Text", hashtags: "#a" })).toContain("KI-generiert");
  });
  it("Sprechtext wird für die Sprachausgabe aufbereitet", () => {
    expect(spoken("Schick das an deine:n Partner:in.")).toBe("Schick das an deinen Partner oder deine Partnerin.");
    expect(spoken("Als Mieter:in zahlen Mieter:innen")).toBe("Als Mieterin oder Mieter zahlen Mieterinnen und Mieter");
    expect(spoken("Kaffee für 3,40 Euro – z. B. 6 %")).toBe("Kaffee für 3 Euro 40 – zum Beispiel 6 Prozent");
    expect(spoken("„Das passt schon irgendwie.“")).toBe("Das passt schon irgendwie.");
  });
});
