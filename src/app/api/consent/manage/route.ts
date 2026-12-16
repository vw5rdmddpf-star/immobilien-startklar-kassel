import { z } from "zod";
import { applyManageAction } from "@/lib/data-rights";
import { hashIp } from "@/lib/crypto";
import { ipFromHeaders } from "@/lib/request";
import { rateLimit } from "@/lib/rate-limit";

const schema = z.object({
  token: z.string().min(20).max(100),
  action: z.enum(["newsletter", "checkdaten", "alles"]),
});

export async function POST(req: Request) {
  const rl = await rateLimit(`manage:ip:${hashIp(ipFromHeaders(req.headers))}`, 20, 3600);
  if (!rl.ok) return Response.json({ ok: false, message: "Zu viele Versuche." }, { status: 429 });
  const parsed = schema.safeParse(await req.json().catch(() => null));
  if (!parsed.success) return Response.json({ ok: false, message: "Ungültige Anfrage." }, { status: 400 });
  const r = await applyManageAction(parsed.data.token, parsed.data.action);
  if (!r.ok) return Response.json({ ok: false, message: "Link ungültig oder Daten bereits gelöscht." }, { status: 404 });
  return Response.json(r);
}
