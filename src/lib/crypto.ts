import { createHash, createHmac, randomBytes, timingSafeEqual } from "node:crypto";

export const sha256 = (s: string) => createHash("sha256").update(s, "utf8").digest("hex");

/** Gesalzener, gekürzter IP-Hash – keine Speicherung von Klar-IPs. */
export function hashIp(ip: string | null | undefined): string {
  const salt = process.env.IP_HASH_SALT ?? "dev-salt";
  return sha256(`${salt}:${ip ?? "unknown"}`).slice(0, 32);
}

export const randomToken = (bytes = 32) => randomBytes(bytes).toString("base64url");

export function hmacSha256Hex(secret: string, payload: string): string {
  return createHmac("sha256", secret).update(payload, "utf8").digest("hex");
}

export function safeEqualHex(a: string, b: string): boolean {
  const ab = Buffer.from(a, "utf8");
  const bb = Buffer.from(b, "utf8");
  return ab.length === bb.length && timingSafeEqual(ab, bb);
}
