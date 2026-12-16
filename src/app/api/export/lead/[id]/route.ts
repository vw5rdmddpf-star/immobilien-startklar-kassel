import { getCurrentUser } from "@/lib/auth";
import { audit } from "@/lib/audit";
import { exportFileName, exportLeadData } from "@/lib/data-rights";

/** Auskunft für eine betroffene Person aus dem Dashboard (z. B. bei Anfrage per E-Mail). */
export async function GET(_req: Request, ctx: RouteContext<"/api/export/lead/[id]">) {
  const user = await getCurrentUser();
  if (!user) return new Response("Nicht autorisiert", { status: 401 });
  const { id } = await ctx.params;
  const data = await exportLeadData(id);
  if (!data) return new Response("Nicht gefunden", { status: 404 });
  await audit(user.id, "auskunft.export", "Lead", id);
  return new Response(JSON.stringify(data, null, 2), {
    headers: {
      "Content-Type": "application/json; charset=utf-8",
      "Content-Disposition": `attachment; filename="${exportFileName(data.kontaktdaten.vorname)}"`,
      "Cache-Control": "no-store",
    },
  });
}
