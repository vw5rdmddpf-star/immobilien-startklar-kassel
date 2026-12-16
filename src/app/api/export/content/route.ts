import { prisma } from "@/lib/db";
import { getCurrentUser } from "@/lib/auth";
import { channelLabel, editorialCalendar, themes } from "@/content/social";

const csv = (v: string) => `"${v.replace(/"/g, '""')}"`;

/** CSV-Export des Redaktionskalenders (nur eingeloggt). */
export async function GET(req: Request) {
  const user = await getCurrentUser();
  if (!user) return new Response("Nicht autorisiert", { status: 401 });
  const startParam = new URL(req.url).searchParams.get("start");
  const start = startParam && /^\d{4}-\d{2}-\d{2}$/.test(startParam) ? new Date(`${startParam}T12:00:00`) : new Date();
  const approvals = await prisma.contentApproval.findMany();
  const rows = editorialCalendar(start).map((c) =>
    [c.date, c.weekday, channelLabel[c.item.channel], themes[c.item.theme].label, c.item.id, c.item.hook, c.item.content, c.item.cta, c.item.imageIdea, c.item.hashtags.join(" "), approvals.find((a) => a.contentId === c.item.id)?.status ?? "ENTWURF"]
      .map((x) => csv(String(x)))
      .join(";"),
  );
  const header = ["Datum", "Tag", "Kanal", "Thema", "ID", "Hook", "Inhalt", "CTA", "Bildidee", "Hashtags", "Status"].join(";");
  return new Response("﻿" + [header, ...rows].join("\n"), {
    headers: { "Content-Type": "text/csv; charset=utf-8", "Content-Disposition": 'attachment; filename="redaktionskalender.csv"' },
  });
}
