import "server-only";
import { Prisma } from "@prisma/client";
import { prisma } from "@/lib/db";
import { randomToken, sha256 } from "@/lib/crypto";
import { audit } from "@/lib/audit";
import { sendMail } from "@/lib/mail";
import { notifyInternal } from "@/lib/notify";
import { site } from "@/config/site";

export type ManageAction = "newsletter" | "checkdaten" | "alles";

export async function findLeadByManageToken(token: string) {
  if (!token || token.length < 20 || token.length > 100) return null;
  return prisma.lead.findUnique({
    where: { manageTokenHash: sha256(token) },
    select: {
      id: true,
      firstName: true,
      createdAt: true,
      checkResult: true,
      consents: { select: { purpose: true, state: true, grantedAt: true, revokedAt: true } },
    },
  });
}

/** Widerruf / Löschung durch die betroffene Person selbst (per Token-Link). */
export async function applyManageAction(token: string, action: ManageAction) {
  const lead = await findLeadByManageToken(token);
  if (!lead) return { ok: false as const };
  const now = new Date();

  if (action === "alles") {
    await prisma.lead.delete({ where: { id: lead.id } }); // Cascade: Consents, Notizen, Termine …
    await audit("betroffene-person", "lead.geloescht.selbst", "Lead", sha256(lead.id).slice(0, 16));
    await notifyInternal({
      type: "datenschutz.loeschung",
      title: "Anfrage zurückgezogen und gelöscht",
      body: "Eine Person hat ihre Anfrage per Link zurückgezogen. Alle Daten wurden automatisch gelöscht. Bitte ggf. auch Kopien außerhalb des Systems (Kalender, Postfach) löschen.",
    });
    return { ok: true as const, deleted: true };
  }

  if (action === "checkdaten") {
    await prisma.$transaction([
      prisma.lead.update({ where: { id: lead.id }, data: { checkResult: Prisma.DbNull } }),
      prisma.consent.updateMany({
        where: { leadId: lead.id, purpose: "CHECK_DATEN", revokedAt: null },
        data: { state: "WIDERRUFEN", revokedAt: now },
      }),
    ]);
    await audit("betroffene-person", "einwilligung.widerrufen.checkdaten", "Lead", lead.id);
  }

  if (action === "newsletter") {
    await prisma.consent.updateMany({
      where: { leadId: lead.id, purpose: "NEWSLETTER", revokedAt: null },
      data: { state: "WIDERRUFEN", revokedAt: now, doiTokenHash: null },
    });
    await audit("betroffene-person", "einwilligung.widerrufen.newsletter", "Lead", lead.id);
  }
  return { ok: true as const, deleted: false };
}

/** Löschanfrage ohne Token: sendet – falls ein Datensatz existiert – einen neuen Verwaltungslink. */
export async function requestManageLink(email: string) {
  const leads = await prisma.lead.findMany({ where: { email: email.toLowerCase() }, select: { id: true, firstName: true } });
  for (const l of leads) {
    const token = randomToken();
    await prisma.lead.update({ where: { id: l.id }, data: { manageTokenHash: sha256(token) } });
    await sendMail({
      to: email,
      subject: "Deine Daten bei Immobilien-Startklar Kassel",
      text: `Hallo ${l.firstName},\n\nüber diesen Link kannst du deine Einwilligungen widerrufen oder deine Daten löschen:\n${site.url}/widerruf?token=${token}\n\nWenn du das nicht angefordert hast, kannst du diese E-Mail ignorieren.`,
      template: "datenschutz.link",
    });
  }
  await notifyInternal({
    type: "datenschutz.anfrage",
    title: "Datenschutz-Anfrage per Formular",
    body: `Eine Person hat einen Verwaltungslink angefordert (${leads.length} passende Datensätze). Bei Rückfragen innerhalb eines Monats antworten (Art. 12 DSGVO).`,
  });
}
