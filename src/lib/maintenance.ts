import "server-only";
import { prisma } from "@/lib/db";
import { retention } from "@/config/retention";
import { notifyInternal } from "@/lib/notify";
import { audit } from "@/lib/audit";
import { site } from "@/config/site";

const daysAgo = (d: number) => new Date(Date.now() - d * 86_400_000);

/**
 * Erinnerungen + Löschfristen. Idempotent: mehrfaches Ausführen am selben Tag erzeugt
 * keine doppelten Erinnerungen (Prüfung auf bestehende Benachrichtigung der letzten 24 h).
 */
export async function runMaintenance() {
  const since24h = daysAgo(1);

  // 1) Offene Leads ohne Kontakt seit > 2 Tagen
  const openLeads = await prisma.lead.findMany({
    where: {
      status: { in: ["NEU", "CHECK_ABGESCHLOSSEN", "TERMIN_ANGEFRAGT"] },
      lastContactAt: null,
      createdAt: { lt: daysAgo(2) },
    },
    select: { id: true, firstName: true, createdAt: true },
    take: 200,
  });
  let reminders = 0;
  for (const l of openLeads) {
    const exists = await prisma.notification.findFirst({
      where: { leadId: l.id, type: "erinnerung.offen", createdAt: { gte: since24h } },
    });
    if (exists) continue;
    await notifyInternal({
      type: "erinnerung.offen",
      title: "Offener Lead wartet auf Rückmeldung",
      body: `${l.firstName} – Anfrage vom ${l.createdAt.toLocaleDateString("de-DE")} noch ohne Kontakt.`,
      leadId: l.id,
    });
    reminders++;
  }

  // 2) Fällige Wiedervorlagen
  const due = await prisma.followUp.findMany({
    where: { doneAt: null, dueAt: { lte: new Date() } },
    include: { lead: { select: { firstName: true } } },
    take: 200,
  });
  for (const f of due) {
    const exists = await prisma.notification.findFirst({
      where: { leadId: f.leadId, type: "wiedervorlage.faellig", createdAt: { gte: since24h } },
    });
    if (exists) continue;
    await notifyInternal({
      type: "wiedervorlage.faellig",
      title: "Wiedervorlage fällig",
      body: `${f.lead.firstName}: ${f.title}`,
      leadId: f.leadId,
    });
    reminders++;
  }

  // Tägliche Zusammenfassung per E-Mail (falls SMTP + NOTIFY_EMAIL konfiguriert)
  if (reminders > 0) {
    await notifyInternal({
      type: "zusammenfassung",
      title: `${reminders} Erinnerung(en) heute`,
      body: "Offene Leads und fällige Wiedervorlagen im Dashboard prüfen.",
      mail: {
        subject: `Immobilien-Startklar: ${reminders} offene Aufgabe(n)`,
        text: `Heute gibt es ${reminders} offene Erinnerung(en).\n${site.url}/dashboard`,
      },
    });
  }

  // 3) Löschfristen
  const chats = await prisma.chatSession.deleteMany({ where: { lastActiveAt: { lt: daysAgo(retention.chatDays) } } });
  const leads = await prisma.lead.deleteMany({
    // Gilt für alle Status: Kundendaten gehören nach Mandatierung in das offizielle Bestandssystem.
    where: { updatedAt: { lt: daysAgo(retention.leadInactiveDays) } },
  });
  const doi = await prisma.consent.deleteMany({
    where: { state: "AUSSTEHEND_DOI", grantedAt: { lt: daysAgo(retention.pendingDoiDays) } },
  });
  const rl = await prisma.rateLimit.deleteMany({ where: { windowStart: { lt: daysAgo(retention.rateLimitDays) } } });
  const notes = await prisma.notification.deleteMany({ where: { readAt: { lt: daysAgo(90) } } });
  const logs = await prisma.auditLog.deleteMany({ where: { createdAt: { lt: daysAgo(retention.auditDays) } } });
  await prisma.emailLog.deleteMany({ where: { createdAt: { lt: daysAgo(180) } } });

  const result = {
    reminders,
    deleted: {
      chatSessions: chats.count,
      inactiveLeads: leads.count,
      pendingDoi: doi.count,
      rateLimits: rl.count,
      readNotifications: notes.count,
      auditLogs: logs.count,
    },
  };
  await audit("system", "wartung.ausgefuehrt", "System", null, result);
  return result;
}
