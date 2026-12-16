import { prisma } from "@/lib/db";

/**
 * Datenbankbasiertes Fixed-Window-Rate-Limit (funktioniert auch bei mehreren
 * Serverless-Instanzen). Schlüssel enthalten nur gehashte Werte.
 */
export async function rateLimit(
  key: string,
  limit: number,
  windowSeconds: number,
): Promise<{ ok: boolean; remaining: number; retryAfter: number }> {
  const now = Date.now();
  const windowMs = windowSeconds * 1000;
  const windowStart = new Date(Math.floor(now / windowMs) * windowMs);
  const row = await prisma.rateLimit.upsert({
    where: { key_windowStart: { key, windowStart } },
    create: { key, windowStart, count: 1 },
    update: { count: { increment: 1 } },
  });
  const retryAfter = Math.ceil((windowStart.getTime() + windowMs - now) / 1000);
  return { ok: row.count <= limit, remaining: Math.max(0, limit - row.count), retryAfter };
}
