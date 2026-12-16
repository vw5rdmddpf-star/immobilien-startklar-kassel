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
      text: `Hallo ${l.firstName},\n\nüber diesen Link kannst du deine gespeicherten Daten herunterladen, Einwilligungen widerrufen oder deine Daten löschen:\n${site.url}/widerruf?token=${token}\n\nWenn du das nicht angefordert hast, kannst du diese E-Mail ignorieren.`,
      template: "datenschutz.link",
    });
  }
  await notifyInternal({
    type: "datenschutz.anfrage",
    title: "Datenschutz-Anfrage per Formular",
    body: `Eine Person hat einen Verwaltungslink angefordert (${leads.length} passende Datensätze). Bei Rückfragen innerhalb eines Monats antworten (Art. 12 DSGVO).`,
  });
}

/**
 * Auskunft/Datenübertragbarkeit (Art. 15, 20 DSGVO): alle zu einem Lead gespeicherten Daten
 * in maschinenlesbarer Form. Interne Sicherheitswerte (Token-Hashes) werden nicht ausgegeben;
 * IP-Adressen liegen nur gesalzen gehasht vor und werden als solche gekennzeichnet.
 */
export async function exportLeadData(leadId: string) {
  const lead = await prisma.lead.findUnique({
    where: { id: leadId },
    include: {
      consents: { orderBy: { grantedAt: "asc" } },
      notes: { orderBy: { createdAt: "asc" }, include: { author: { select: { name: true } } } },
      followUps: { orderBy: { dueAt: "asc" } },
      appointments: { orderBy: { createdAt: "asc" } },
    },
  });
  if (!lead) return null;
  return {
    hinweis:
      "Auskunft nach Art. 15 DSGVO / Datenkopie nach Art. 20 DSGVO. Verantwortlicher und Zwecke: siehe Datenschutzerklärung. " +
      "IP-Adressen werden nicht im Klartext gespeichert, sondern nur als gesalzener Hash (nicht rückrechenbar).",
    erstelltAm: new Date().toISOString(),
    verantwortlicher: `${site.url}/impressum`,
    datenschutzerklaerung: `${site.url}/datenschutz`,
    kontaktdaten: {
      vorname: lead.firstName,
      email: lead.email,
      telefon: lead.phone,
      gewuenschterKontaktweg: lead.preferredChannel,
      bevorzugteZeit: lead.preferredTime,
      nachricht: lead.message,
    },
    anfrage: {
      angelegtAm: lead.createdAt.toISOString(),
      zuletztGeaendert: lead.updatedAt.toISOString(),
      quelle: lead.source,
      kampagne: { utmSource: lead.utmSource, utmMedium: lead.utmMedium, utmCampaign: lead.utmCampaign },
      region: lead.region,
      zeithorizont: lead.purchaseTimeframe,
      bearbeitungsstatus: lead.status,
      letzterKontakt: lead.lastContactAt?.toISOString() ?? null,
    },
    checkAngaben: lead.checkResult ?? null,
    einwilligungen: lead.consents.map((c) => ({
      zweck: c.purpose,
      status: c.state,
      textVersion: c.textVersion,
      textPruefsumme: c.textHash,
      erteiltAm: c.grantedAt.toISOString(),
      bestaetigtAm: c.confirmedAt?.toISOString() ?? null,
      widerrufenAm: c.revokedAt?.toISOString() ?? null,
      ipHashGesalzen: c.ipHash,
      browser: c.userAgent,
    })),
    termine: lead.appointments.map((a) => ({
      art: a.type,
      status: a.status,
      anbieter: a.provider,
      beginn: a.startAt?.toISOString() ?? null,
      ende: a.endAt?.toISOString() ?? null,
      wunschzeitraum: a.wishText,
      angelegtAm: a.createdAt.toISOString(),
    })),
    notizen: lead.notes.map((n) => ({ am: n.createdAt.toISOString(), von: n.author?.name ?? "—", text: n.body })),
    wiedervorlagen: lead.followUps.map((f) => ({
      titel: f.title,
      faelligAm: f.dueAt.toISOString(),
      erledigtAm: f.doneAt?.toISOString() ?? null,
    })),
  };
}

export function exportFileName(firstName: string) {
  const safe = firstName.normalize("NFKD").replace(/[^a-zA-Z0-9]+/g, "-").replace(/^-|-$/g, "").slice(0, 30) || "daten";
  return `immobilien-startklar-auskunft-${safe}-${new Date().toISOString().slice(0, 10)}.json`;
}
