"use server";

import bcrypt from "bcryptjs";
import { revalidatePath } from "next/cache";
import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { z } from "zod";
import { prisma } from "@/lib/db";
import { requireUser } from "@/lib/auth";
import { audit } from "@/lib/audit";
import { rateLimit } from "@/lib/rate-limit";
import { SESSION_COOKIE, SESSION_MAX_AGE, signSession } from "@/lib/session";
import { allSocial } from "@/content/social";
import { site } from "@/config/site";
import { randomToken, sha256 } from "@/lib/crypto";
import { normalizePhone, waLink } from "@/lib/whatsapp";
import { MANUAL_PROOF_VERSION, manualProofText, manualSources, type ManualSource } from "@/lib/manual-lead";

const leadStatus = z.enum([
  "NEU",
  "CHECK_ABGESCHLOSSEN",
  "TERMIN_ANGEFRAGT",
  "TERMIN_BESTAETIGT",
  "ERSTGESPRAECH_GEFUEHRT",
  "NACHBEARBEITUNG",
  "ABGESCHLOSSEN",
]);
const apptStatus = z.enum(["ANGEFRAGT", "GEBUCHT", "UMGEBUCHT", "STORNIERT", "ABGESCHLOSSEN"]);
const id = z.string().min(1).max(40);

export async function updateLeadStatus(fd: FormData) {
  const user = await requireUser();
  const data = z.object({ leadId: id, status: leadStatus }).parse({ leadId: fd.get("leadId"), status: fd.get("status") });
  await prisma.lead.update({ where: { id: data.leadId }, data: { status: data.status } });
  await audit(user.id, "lead.status", "Lead", data.leadId, { status: data.status });
  revalidatePath(`/dashboard/leads/${data.leadId}`);
}

export async function markContacted(fd: FormData) {
  const user = await requireUser();
  const leadId = id.parse(fd.get("leadId"));
  await prisma.lead.update({ where: { id: leadId }, data: { lastContactAt: new Date() } });
  await audit(user.id, "lead.kontaktiert", "Lead", leadId);
  revalidatePath(`/dashboard/leads/${leadId}`);
}

export async function assignLead(fd: FormData) {
  const user = await requireUser();
  const leadId = id.parse(fd.get("leadId"));
  const assignee = String(fd.get("assignedToId") ?? "");
  await prisma.lead.update({ where: { id: leadId }, data: { assignedToId: assignee || null } });
  await audit(user.id, "lead.zugewiesen", "Lead", leadId, { assignee });
  revalidatePath(`/dashboard/leads/${leadId}`);
}

export async function addNote(fd: FormData) {
  const user = await requireUser();
  const d = z.object({ leadId: id, body: z.string().trim().min(1).max(5000) }).parse({ leadId: fd.get("leadId"), body: fd.get("body") });
  await prisma.note.create({ data: { leadId: d.leadId, body: d.body, authorId: user.id } });
  revalidatePath(`/dashboard/leads/${d.leadId}`);
}

export async function addFollowUp(fd: FormData) {
  const user = await requireUser();
  const d = z
    .object({ leadId: id, title: z.string().trim().min(1).max(200), dueAt: z.coerce.date() })
    .parse({ leadId: fd.get("leadId"), title: fd.get("title"), dueAt: fd.get("dueAt") });
  await prisma.followUp.create({ data: { ...d, assignedToId: user.id } });
  revalidatePath(`/dashboard/leads/${d.leadId}`);
}

export async function completeFollowUp(fd: FormData) {
  await requireUser();
  const fid = id.parse(fd.get("followUpId"));
  const f = await prisma.followUp.update({ where: { id: fid }, data: { doneAt: new Date() } });
  revalidatePath(`/dashboard/leads/${f.leadId}`);
}

export async function updateAppointment(fd: FormData) {
  const user = await requireUser();
  const d = z
    .object({ appointmentId: id, status: apptStatus, startAt: z.string().optional() })
    .parse({ appointmentId: fd.get("appointmentId"), status: fd.get("status"), startAt: fd.get("startAt") || undefined });
  const appt = await prisma.appointment.update({
    where: { id: d.appointmentId },
    data: { status: d.status, startAt: d.startAt ? new Date(d.startAt) : undefined },
  });
  if (appt.leadId && d.status === "GEBUCHT")
    await prisma.lead.update({ where: { id: appt.leadId }, data: { status: "TERMIN_BESTAETIGT" } });
  await audit(user.id, "termin.status", "Appointment", appt.id, { status: d.status });
  if (appt.leadId) revalidatePath(`/dashboard/leads/${appt.leadId}`);
}

/** Löschen nur für ADMIN (z. B. auf Löschersuchen). */
export async function deleteLead(fd: FormData) {
  const user = await requireUser(["ADMIN"]);
  const leadId = id.parse(fd.get("leadId"));
  await prisma.lead.delete({ where: { id: leadId } });
  await audit(user.id, "lead.geloescht", "Lead", leadId);
  redirect("/dashboard?geloescht=1");
}

export async function markNotificationsRead() {
  await requireUser();
  await prisma.notification.updateMany({ where: { readAt: null }, data: { readAt: new Date() } });
  revalidatePath("/dashboard/benachrichtigungen");
}

const contentStatus = z.enum(["ENTWURF", "FREIGEGEBEN", "ABGELEHNT", "VEROEFFENTLICHT"]);

/** Freigabe-Workflow: Es wird nichts automatisch veröffentlicht. */
export async function setContentStatus(fd: FormData) {
  const user = await requireUser(["ADMIN"]);
  const d = z
    .object({ contentId: z.string().max(20), status: contentStatus, note: z.string().max(500).optional() })
    .parse({ contentId: fd.get("contentId"), status: fd.get("status"), note: fd.get("note") || undefined });
  if (!allSocial.some((s) => s.id === d.contentId)) throw new Error("Unbekannter Beitrag");
  await prisma.contentApproval.upsert({
    where: { contentId: d.contentId },
    create: { contentId: d.contentId, status: d.status, note: d.note, decidedBy: user.name, decidedAt: new Date() },
    update: { status: d.status, note: d.note, decidedBy: user.name, decidedAt: new Date() },
  });
  await audit(user.id, "content.status", "Content", d.contentId, { status: d.status });
  revalidatePath("/dashboard/content");
}

export async function createUser(fd: FormData) {
  const admin = await requireUser(["ADMIN"]);
  const d = z
    .object({
      name: z.string().trim().min(1).max(80),
      email: z.email().max(160),
      role: z.enum(["ADMIN", "BERATER"]),
      password: z.string().min(12, "Mindestens 12 Zeichen").max(200),
    })
    .parse({ name: fd.get("name"), email: fd.get("email"), role: fd.get("role"), password: fd.get("password") });
  const u = await prisma.user.create({
    data: { name: d.name, email: d.email.toLowerCase(), role: d.role, mustChangePassword: true, passwordHash: await bcrypt.hash(d.password, 12) },
  });
  await audit(admin.id, "benutzer.angelegt", "User", u.id, { role: d.role });
  revalidatePath("/dashboard/benutzer");
}

export async function toggleUserActive(fd: FormData) {
  const admin = await requireUser(["ADMIN"]);
  const uid = id.parse(fd.get("userId"));
  if (uid === admin.id) throw new Error("Eigenes Konto kann nicht deaktiviert werden.");
  const u = await prisma.user.findUniqueOrThrow({ where: { id: uid } });
  await prisma.user.update({ where: { id: uid }, data: { active: !u.active } });
  await audit(admin.id, u.active ? "benutzer.deaktiviert" : "benutzer.aktiviert", "User", uid);
  revalidatePath("/dashboard/benutzer");
}

// ---------------------------------------------------------------------------
// Passwörter
// ---------------------------------------------------------------------------

export type PasswordState = { ok: boolean; message: string } | null;

const newPassword = z
  .string()
  .min(12, "Das neue Passwort braucht mindestens 12 Zeichen.")
  .max(200, "Das neue Passwort ist zu lang.");

/** Eigenes Passwort ändern. Beendet alle anderen Sitzungen dieses Kontos. */
export async function changeOwnPassword(_prev: PasswordState, fd: FormData): Promise<PasswordState> {
  const me = await requireUser();
  const rl = await rateLimit(`pwchange:${me.id}`, 5, 900);
  if (!rl.ok) return { ok: false, message: "Zu viele Versuche. Bitte 15 Minuten warten." };

  const parsed = z
    .object({ current: z.string().min(1).max(200), next: newPassword, repeat: z.string() })
    .safeParse({ current: fd.get("current"), next: fd.get("next"), repeat: fd.get("repeat") });
  if (!parsed.success) return { ok: false, message: parsed.error.issues[0]?.message ?? "Eingaben prüfen." };
  const d = parsed.data;
  if (d.next !== d.repeat) return { ok: false, message: "Die beiden neuen Passwörter stimmen nicht überein." };
  if (d.next === d.current) return { ok: false, message: "Das neue Passwort muss sich vom aktuellen unterscheiden." };
  if (d.next.toLowerCase().includes(me.email.split("@")[0].toLowerCase())) {
    return { ok: false, message: "Das Passwort darf nicht deine E-Mail-Adresse enthalten." };
  }

  const user = await prisma.user.findUniqueOrThrow({ where: { id: me.id } });
  if (!(await bcrypt.compare(d.current, user.passwordHash))) {
    await audit(me.id, "passwort.aenderung_fehlgeschlagen", "User", me.id);
    return { ok: false, message: "Das aktuelle Passwort ist falsch." };
  }

  const updated = await prisma.user.update({
    where: { id: me.id },
    data: { passwordHash: await bcrypt.hash(d.next, 12), mustChangePassword: false, sessionVersion: { increment: 1 } },
  });
  // Aktuelle Sitzung mit neuer Version weiterführen – alle anderen sind ab jetzt ungültig.
  const token = await signSession({ sub: updated.id, role: updated.role, name: updated.name, sv: updated.sessionVersion });
  (await cookies()).set(SESSION_COOKIE, token, {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "strict",
    path: "/",
    maxAge: SESSION_MAX_AGE,
  });
  await audit(me.id, "passwort.geaendert", "User", me.id);
  revalidatePath("/dashboard", "layout");
  return { ok: true, message: "Passwort geändert. Andere Sitzungen wurden abgemeldet." };
}

/** Admin setzt ein Startpasswort für ein anderes Konto (z. B. vergessenes Passwort). */
export async function resetUserPassword(fd: FormData) {
  const admin = await requireUser(["ADMIN"]);
  const uid = id.parse(fd.get("userId"));
  if (uid === admin.id) throw new Error("Eigenes Passwort bitte unter „Mein Konto“ ändern.");
  const pw = newPassword.parse(fd.get("password"));
  await prisma.user.update({
    where: { id: uid },
    data: { passwordHash: await bcrypt.hash(pw, 12), mustChangePassword: true, sessionVersion: { increment: 1 } },
  });
  await audit(admin.id, "passwort.zurueckgesetzt", "User", uid);
  revalidatePath("/dashboard/benutzer");
}

// ---------------------------------------------------------------------------
// Lead manuell anlegen (WhatsApp, Social-Media-Nachricht, Telefon …)
// ---------------------------------------------------------------------------

export type ManualLeadState =
  | { ok: true; leadId: string; manageUrl: string; whatsappUrl: string | null }
  | { ok: false; message: string }
  | null;

export async function createManualLead(_prev: ManualLeadState, fd: FormData): Promise<ManualLeadState> {
  const user = await requireUser();
  const parsed = z
    .object({
      firstName: z.string().trim().min(1, "Vorname fehlt.").max(60),
      phone: z.string().trim().max(40).optional(),
      email: z.union([z.literal(""), z.email("E-Mail-Adresse ist ungültig.").max(160)]).optional(),
      source: z.enum(Object.keys(manualSources) as [ManualSource, ...ManualSource[]]),
      preferredChannel: z.enum(["WHATSAPP", "TELEFON", "EMAIL", "VIDEO"]),
      preferredTime: z.string().trim().max(60).optional(),
      region: z.string().trim().max(60).optional(),
      purchaseTimeframe: z.string().trim().max(60).optional(),
      message: z.string().trim().max(2000).optional(),
      contactDate: z.iso.date("Datum der Kontaktaufnahme fehlt."),
      selfInitiated: z.literal("on", { error: "Bitte bestätigen, dass die Person selbst Kontakt aufgenommen hat." }),
    })
    .safeParse(Object.fromEntries(fd));
  if (!parsed.success) return { ok: false, message: parsed.error.issues[0]?.message ?? "Eingaben prüfen." };
  const d = parsed.data;

  const phoneNorm = d.phone ? normalizePhone(d.phone) : null;
  if (d.phone && !phoneNorm) return { ok: false, message: "Telefonnummer ist ungültig." };
  if (!phoneNorm && !d.email) return { ok: false, message: "Bitte Telefonnummer oder E-Mail-Adresse angeben." };
  if (d.preferredChannel === "WHATSAPP" && !phoneNorm) return { ok: false, message: "Für WhatsApp wird eine Telefonnummer benötigt." };
  const contactAt = new Date(`${d.contactDate}T12:00:00`);
  if (contactAt.getTime() > Date.now() + 86_400_000) return { ok: false, message: "Datum der Kontaktaufnahme liegt in der Zukunft." };

  const manageToken = randomToken();
  const proof = manualProofText(d.source, contactAt.toLocaleDateString("de-DE"));
  const lead = await prisma.lead.create({
    data: {
      firstName: d.firstName,
      email: d.email ? d.email.toLowerCase() : null,
      phone: phoneNorm ? `+${phoneNorm}` : null,
      preferredChannel: d.preferredChannel,
      preferredTime: d.preferredTime || "Flexibel",
      region: d.region || null,
      purchaseTimeframe: d.purchaseTimeframe || null,
      message: d.message || null,
      source: `manuell:${d.source}`,
      manageTokenHash: sha256(manageToken),
      assignedToId: user.id,
      consents: {
        create: {
          purpose: "KONTAKTAUFNAHME",
          state: "ERTEILT",
          textVersion: MANUAL_PROOF_VERSION,
          textHash: sha256(proof),
          grantedAt: contactAt,
          userAgent: `manuell erfasst von ${user.name}`.slice(0, 160),
        },
      },
      notes: { create: { authorId: user.id, body: `Manuell erfasst. Nachweis: ${proof}` } },
    },
  });
  await audit(user.id, "lead.manuell.angelegt", "Lead", lead.id, { source: d.source });
  revalidatePath("/dashboard");

  const manageUrl = `${site.url}/widerruf?token=${manageToken}`;
  const whatsappUrl =
    phoneNorm && d.preferredChannel === "WHATSAPP"
      ? waLink(
          phoneNorm,
          `Hallo ${d.firstName}, danke für deine Nachricht! Infos zum Datenschutz: ${site.url}/datenschutz – ` +
            `über diesen persönlichen Link kannst du deine Daten jederzeit einsehen oder löschen: ${manageUrl}`,
        )
      : null;
  return { ok: true, leadId: lead.id, manageUrl, whatsappUrl };
}
