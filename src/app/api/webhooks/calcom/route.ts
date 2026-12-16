import { z } from "zod";
import type { AppointmentType } from "@prisma/client";
import { prisma } from "@/lib/db";
import { hmacSha256Hex, randomToken, safeEqualHex, sha256 } from "@/lib/crypto";
import { notifyInternal } from "@/lib/notify";
import { audit } from "@/lib/audit";

/**
 * Cal.com-Webhook: synchronisiert Buchung, Umbuchung und Stornierung ins CRM.
 * Bestätigungs- und Erinnerungs-E-Mails versendet Cal.com selbst (Workflows im Cal.com-Konto).
 * Signatur: Header "X-Cal-Signature-256" = HMAC-SHA256(rawBody, CALCOM_WEBHOOK_SECRET) als Hex.
 * ⚠️ Mit echtem Cal.com-Konto testen (Settings → Developer → Webhooks → "Ping test").
 */
const payloadSchema = z.object({
  triggerEvent: z.string(),
  payload: z
    .object({
      uid: z.string().optional(),
      type: z.string().optional(), // Event-Type-Slug
      title: z.string().optional(),
      startTime: z.string().optional(),
      endTime: z.string().optional(),
      rescheduleUid: z.string().optional(),
      fromReschedule: z.string().optional(),
      attendees: z.array(z.object({ email: z.string(), name: z.string().optional() })).optional(),
    })
    .loose(),
});

function typeFrom(slugOrTitle: string): AppointmentType {
  const s = slugOrTitle.toLowerCase();
  if (s.includes("telefon") || s.includes("phone")) return "TELEFON";
  if (s.includes("persoenlich") || s.includes("persönlich") || s.includes("vor-ort") || s.includes("in-person"))
    return "PERSOENLICH";
  return "VIDEO";
}

export async function POST(req: Request) {
  const secret = process.env.CALCOM_WEBHOOK_SECRET;
  if (!secret) return Response.json({ error: "Webhook nicht konfiguriert" }, { status: 503 });

  const raw = await req.text();
  const sig = req.headers.get("x-cal-signature-256") ?? "";
  if (!sig || !safeEqualHex(hmacSha256Hex(secret, raw), sig)) {
    return Response.json({ error: "Ungültige Signatur" }, { status: 401 });
  }

  const parsed = payloadSchema.safeParse(JSON.parse(raw || "{}"));
  if (!parsed.success) return Response.json({ error: "Unerwartetes Format" }, { status: 400 });
  const { triggerEvent, payload } = parsed.data;
  if (triggerEvent === "PING") return Response.json({ ok: true });

  const uid = payload.uid;
  const attendee = payload.attendees?.[0];
  const startAt = payload.startTime ? new Date(payload.startTime) : null;
  const endAt = payload.endTime ? new Date(payload.endTime) : null;
  const type = typeFrom(`${payload.type ?? ""} ${payload.title ?? ""}`);

  switch (triggerEvent) {
    case "BOOKING_CREATED":
    case "BOOKING_RESCHEDULED": {
      if (!uid || !attendee) break;
      const oldUid = payload.rescheduleUid ?? payload.fromReschedule;
      if (triggerEvent === "BOOKING_RESCHEDULED" && oldUid) {
        await prisma.appointment.updateMany({ where: { externalId: oldUid }, data: { status: "UMGEBUCHT" } });
      }
      const email = attendee.email.toLowerCase();
      let lead = await prisma.lead.findFirst({ where: { email }, orderBy: { createdAt: "desc" } });
      if (!lead) {
        // Buchung direkt über Cal.com: Rechtsgrundlage Anbahnung auf Anfrage (Art. 6 Abs. 1 lit. b DSGVO)
        lead = await prisma.lead.create({
          data: {
            firstName: (attendee.name ?? "").split(" ")[0] || "Unbekannt",
            email,
            preferredChannel: type === "TELEFON" ? "TELEFON" : type === "VIDEO" ? "VIDEO" : "EMAIL",
            preferredTime: startAt ? startAt.toISOString() : "laut Buchung",
            source: "termin:calcom",
            status: "TERMIN_BESTAETIGT",
            manageTokenHash: sha256(randomToken()),
          },
        });
      } else {
        await prisma.lead.update({ where: { id: lead.id }, data: { status: "TERMIN_BESTAETIGT" } });
      }
      await prisma.appointment.upsert({
        where: { externalId: uid },
        create: { leadId: lead.id, provider: "calcom", externalId: uid, type, status: triggerEvent === "BOOKING_RESCHEDULED" ? "UMGEBUCHT" : "GEBUCHT", startAt, endAt },
        update: { startAt, endAt, status: "GEBUCHT" },
      });
      await notifyInternal({
        type: triggerEvent === "BOOKING_CREATED" ? "termin.gebucht" : "termin.umgebucht",
        title: triggerEvent === "BOOKING_CREATED" ? "Neuer Termin gebucht" : "Termin umgebucht",
        body: `${lead.firstName} · ${startAt?.toLocaleString("de-DE", { timeZone: "Europe/Berlin" }) ?? "Zeit unbekannt"}`,
        leadId: lead.id,
      });
      break;
    }
    case "BOOKING_CANCELLED": {
      if (!uid) break;
      const appt = await prisma.appointment.findUnique({ where: { externalId: uid } });
      if (appt) {
        await prisma.appointment.update({ where: { id: appt.id }, data: { status: "STORNIERT" } });
        await notifyInternal({ type: "termin.storniert", title: "Termin storniert", body: "Ein Termin wurde über Cal.com storniert.", leadId: appt.leadId ?? undefined });
      }
      break;
    }
    case "MEETING_ENDED": {
      if (!uid) break;
      const appt = await prisma.appointment.findUnique({ where: { externalId: uid } });
      if (appt) {
        await prisma.appointment.update({ where: { id: appt.id }, data: { status: "ABGESCHLOSSEN" } });
        if (appt.leadId) await prisma.lead.update({ where: { id: appt.leadId }, data: { status: "ERSTGESPRAECH_GEFUEHRT" } });
      }
      break;
    }
  }
  await audit("system", `calcom.${triggerEvent.toLowerCase()}`, "Appointment", uid ?? null);
  return Response.json({ ok: true });
}
