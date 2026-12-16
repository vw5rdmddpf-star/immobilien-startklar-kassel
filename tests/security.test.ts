import { describe, expect, it } from "vitest";
import { leadSchema, isLikelySpam } from "@/lib/lead-schema";
import { hashIp, hmacSha256Hex, safeEqualHex, sha256 } from "@/lib/crypto";
import { signSession, verifySession } from "@/lib/session";

const valid = {
  firstName: "Alex",
  email: "alex@example.org",
  preferredChannel: "EMAIL",
  preferredTime: "Flexibel",
  consents: { KONTAKTAUFNAHME: true, CHECK_DATEN: false, NEWSLETTER: false },
  source: "kontakt",
};

describe("Lead-Formular-Validierung", () => {
  it("akzeptiert gültige Anfrage", () => {
    expect(leadSchema.safeParse(valid).success).toBe(true);
  });
  it("verlangt die Pflicht-Einwilligung (keine Vorauswahl)", () => {
    expect(leadSchema.safeParse({ ...valid, consents: { KONTAKTAUFNAHME: false } }).success).toBe(false);
  });
  it("Newsletter-Einwilligung ist standardmäßig aus", () => {
    const r = leadSchema.parse({ ...valid, consents: { KONTAKTAUFNAHME: true } });
    expect(r.consents.NEWSLETTER).toBe(false);
    expect(r.consents.CHECK_DATEN).toBe(false);
  });
  it("lehnt ungültige E-Mail, Telefon und Quelle ab", () => {
    expect(leadSchema.safeParse({ ...valid, email: "keine-mail" }).success).toBe(false);
    expect(leadSchema.safeParse({ ...valid, phone: "<script>" }).success).toBe(false);
    expect(leadSchema.safeParse({ ...valid, source: "x y<>" }).success).toBe(false);
  });
  it("erkennt Honeypot und zu schnelles Absenden", () => {
    expect(isLikelySpam({ website: "http://spam" })).toBe(true);
    expect(isLikelySpam({ startedAt: Date.now() - 500 })).toBe(true);
    expect(isLikelySpam({ startedAt: Date.now() - 10_000 })).toBe(false);
  });
});

describe("Kryptografie & Sessions", () => {
  it("hasht IPs gesalzen und gekürzt", () => {
    const h = hashIp("203.0.113.7");
    expect(h).toHaveLength(32);
    expect(h).not.toContain("203.0.113.7");
  });
  it("prüft HMAC-Signaturen zeitkonstant", () => {
    const sig = hmacSha256Hex("secret", '{"a":1}');
    expect(safeEqualHex(sig, hmacSha256Hex("secret", '{"a":1}'))).toBe(true);
    expect(safeEqualHex(sig, hmacSha256Hex("other", '{"a":1}'))).toBe(false);
    expect(sha256("x")).toHaveLength(64);
  });
  it("signiert und verifiziert Sessions, lehnt manipulierte Tokens ab", async () => {
    process.env.SESSION_SECRET = "a".repeat(64);
    const t = await signSession({ sub: "u1", role: "BERATER", name: "Test", sv: 3 });
    expect(await verifySession(t)).toMatchObject({ sub: "u1", role: "BERATER", sv: 3 });
    const [h, p, s] = t.split(".");
    const forged = Buffer.from(JSON.stringify({ ...JSON.parse(Buffer.from(p, "base64url").toString()), role: "ADMIN" })).toString("base64url");
    expect(await verifySession(`${h}.${forged}.${s}`)).toBeNull();
    expect(await verifySession(undefined)).toBeNull();
  });
});
