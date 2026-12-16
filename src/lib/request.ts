import { headers } from "next/headers";

/**
 * Client-IP aus Proxy-Headern.
 * ⚠️ Nur hinter einem Proxy verlässlich, der x-forwarded-for selbst setzt/überschreibt (Vercel tut das).
 * Bei anderem Hosting prüfen – sonst kann ein Client den Header fälschen und IP-basierte Limits umgehen.
 * Login und Passwortänderung sind deshalb zusätzlich pro Konto begrenzt.
 */
export function ipFromHeaders(h: Headers): string {
  const fwd = h.get("x-forwarded-for");
  if (fwd) return fwd.split(",")[0].trim();
  return h.get("x-real-ip") ?? "unknown";
}

export async function currentIp(): Promise<string> {
  return ipFromHeaders(await headers());
}

export function userAgentShort(h: Headers): string | null {
  const ua = h.get("user-agent");
  return ua ? ua.slice(0, 160) : null;
}
