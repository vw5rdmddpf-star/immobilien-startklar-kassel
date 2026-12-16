import { describe, expect, it } from "vitest";
import { normalizePhone, waLink } from "@/lib/whatsapp";
import { manualProofText } from "@/lib/manual-lead";

describe("WhatsApp-Hilfen", () => {
  it("normalisiert deutsche Nummern ins internationale Format", () => {
    expect(normalizePhone("0176 72461837")).toBe("4917672461837");
    expect(normalizePhone("+49 176 7246-1837")).toBe("4917672461837");
    expect(normalizePhone("0049 (176) 72461837")).toBe("4917672461837");
    expect(normalizePhone("0561/123456")).toBe("49561123456");
  });
  it("lehnt Unsinn ab", () => {
    expect(normalizePhone("abc")).toBeNull();
    expect(normalizePhone("123")).toBeNull();
    expect(normalizePhone("+49 176 72461837 99999999")).toBeNull();
  });
  it("baut Click-to-Chat-Links mit kodiertem Text", () => {
    expect(waLink("4917672461837")).toBe("https://wa.me/4917672461837");
    expect(waLink("4917672461837", "Hallo & tschüss?")).toBe("https://wa.me/4917672461837?text=Hallo%20%26%20tsch%C3%BCss%3F");
  });
  it("Nachweistext enthält Kanal und Datum", () => {
    const t = manualProofText("whatsapp", "16.12.2026");
    expect(t).toContain("16.12.2026");
    expect(t).toContain("WhatsApp");
    expect(t).toContain("selbst");
  });
});
