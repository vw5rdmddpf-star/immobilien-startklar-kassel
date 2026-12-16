import { z } from "zod";
import { exportFileName, exportLeadData, findLeadByManageToken } from "@/lib/data-rights";
import { audit } from "@/lib/audit";
import { hashIp } from "@/lib/crypto";
import { ipFromHeaders } from "@/lib/request";
import { rateLimit } from "@/lib/rate-limit";

const schema = z.object({ token: z.string().min(20).max(100) });

/** Selbstauskunft per Verwaltungslink: liefert alle gespeicherten Daten als JSON-Datei. */
export async function POST(req: Request) {
  const rl = await rateLimit(`export:ip:${hashIp(ipFromHeaders(req.headers))}`, 10, 3600);
  if (!rl.ok) return Response.json({ ok: false, message: "Zu viele Anfragen." }, { status: 429 });
  const parsed = schema.safeParse(await req.json().catch(() => null));
  if (!parsed.success) return Response.json({ ok: false, message: "Ungültige Anfrage." }, { status: 400 });
  const lead = await findLeadByManageToken(parsed.data.token);
  if (!lead) return Response.json({ ok: false, message: "Link ungültig oder Daten bereits gelöscht." }, { status: 404 });
  const data = await exportLeadData(lead.id);
  if (!data) return Response.json({ ok: false, message: "Link ungültig oder Daten bereits gelöscht." }, { status: 404 });
  await audit("betroffene-person", "auskunft.selbst", "Lead", lead.id);
  return new Response(JSON.stringify(data, null, 2), {
    headers: {
      "Content-Type": "application/json; charset=utf-8",
      "Content-Disposition": `attachment; filename="${exportFileName(lead.firstName)}"`,
      "Cache-Control": "no-store",
    },
  });
}
