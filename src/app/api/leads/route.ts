import { z } from "zod";
import { createLead, isLikelySpam, leadSchema } from "@/lib/leads";
import { hashIp } from "@/lib/crypto";
import { ipFromHeaders, userAgentShort } from "@/lib/request";
import { rateLimit } from "@/lib/rate-limit";

export async function POST(req: Request) {
  const ip = ipFromHeaders(req.headers);
  const rl = await rateLimit(`lead:ip:${hashIp(ip)}`, 5, 3600);
  if (!rl.ok) return Response.json({ ok: false, message: "Zu viele Anfragen. Bitte später erneut versuchen." }, { status: 429 });

  let raw: unknown;
  try {
    raw = await req.json();
  } catch {
    return Response.json({ ok: false, message: "Ungültige Anfrage." }, { status: 400 });
  }
  const parsed = leadSchema.safeParse(raw);
  if (!parsed.success) {
    return Response.json(
      { ok: false, message: "Bitte prüfe deine Eingaben.", fieldErrors: z.flattenError(parsed.error).fieldErrors },
      { status: 400 },
    );
  }
  // Honeypot / zu schnelles Absenden: still verwerfen (Bots erhalten keinen Hinweis)
  if (isLikelySpam(parsed.data)) return Response.json({ ok: true, manageUrl: null });

  const result = await createLead(parsed.data, { ip, userAgent: userAgentShort(req.headers) });
  return Response.json({ ok: true, manageUrl: result.manageUrl, mailSent: result.mail === "SENT" });
}
