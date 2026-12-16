import { runMaintenance } from "@/lib/maintenance";

/**
 * Täglicher Wartungsjob (Vercel Cron, siehe vercel.json):
 * Erinnerungen an offene Leads, fällige Wiedervorlagen, Löschfristen.
 */
export async function GET(req: Request) {
  const secret = process.env.CRON_SECRET;
  if (!secret || req.headers.get("authorization") !== `Bearer ${secret}`) {
    return Response.json({ error: "Nicht autorisiert" }, { status: 401 });
  }
  const result = await runMaintenance();
  return Response.json({ ok: true, ...result });
}
