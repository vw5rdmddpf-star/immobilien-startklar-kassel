import { z } from "zod";
import { requestManageLink } from "@/lib/data-rights";
import { hashIp } from "@/lib/crypto";
import { ipFromHeaders } from "@/lib/request";
import { rateLimit } from "@/lib/rate-limit";

const schema = z.object({ email: z.email().max(160), website: z.string().max(0).optional() });

/** Anforderung eines neuen Verwaltungslinks. Antwort ist immer gleich (keine Auskunft, ob Daten existieren). */
export async function POST(req: Request) {
  const rl = await rateLimit(`datareq:ip:${hashIp(ipFromHeaders(req.headers))}`, 3, 3600);
  if (!rl.ok) return Response.json({ ok: false, message: "Zu viele Anfragen." }, { status: 429 });
  const parsed = schema.safeParse(await req.json().catch(() => null));
  if (!parsed.success) return Response.json({ ok: false, message: "Bitte gib eine gültige E-Mail-Adresse an." }, { status: 400 });
  await requestManageLink(parsed.data.email);
  return Response.json({ ok: true });
}
