import "server-only";
import { Prisma, type LeadStatus } from "@prisma/client";
import { prisma } from "@/lib/db";
import { evaluateCheck, labelOf, regionOptions, timeframeOptions } from "@/lib/check";
import type { LeadInput } from "@/lib/lead-schema";
export { leadSchema, isLikelySpam, MIN_FILL_MS, type LeadInput } from "@/lib/lead-schema";
import { consentHash, consentTexts } from "@/lib/consent-texts";
import { hashIp, randomToken, sha256 } from "@/lib/crypto";
import { doiMail, internalNewLeadMail, requestReceivedMail, sendMail } from "@/lib/mail";
import { notifyInternal } from "@/lib/notify";
import { site } from "@/config/site";

export async function createLead(
  input: LeadInput,
  ctx: { ip: string; userAgent: string | null },
): Promise<{ leadId: string; manageUrl: string; mail: string }> {
  const manageToken = randomToken();
  const ipHash = hashIp(ctx.ip);

  const storeCheck = Boolean(input.check && input.consents.CHECK_DATEN);
  const evaluation = storeCheck && input.check ? evaluateCheck(input.check) : null;

  const status: LeadStatus = input.appointment
    ? "TERMIN_ANGEFRAGT"
    : input.check
      ? "CHECK_ABGESCHLOSSEN"
      : "NEU";

  const doiToken = input.consents.NEWSLETTER ? randomToken() : null;

  const consents: Prisma.ConsentCreateWithoutLeadInput[] = [
    {
      purpose: "KONTAKTAUFNAHME",
      state: "ERTEILT",
      textVersion: consentTexts.KONTAKTAUFNAHME.version,
      textHash: consentHash("KONTAKTAUFNAHME"),
      ipHash,
      userAgent: ctx.userAgent,
    },
  ];
  if (storeCheck)
    consents.push({
      purpose: "CHECK_DATEN",
      state: "ERTEILT",
      textVersion: consentTexts.CHECK_DATEN.version,
      textHash: consentHash("CHECK_DATEN"),
      ipHash,
      userAgent: ctx.userAgent,
    });
  if (doiToken)
    consents.push({
      purpose: "NEWSLETTER",
      state: "AUSSTEHEND_DOI",
      textVersion: consentTexts.NEWSLETTER.version,
      textHash: consentHash("NEWSLETTER"),
      ipHash,
      userAgent: ctx.userAgent,
      doiTokenHash: sha256(doiToken),
    });

  const lead = await prisma.lead.create({
    data: {
      firstName: input.firstName,
      email: input.email.toLowerCase(),
      phone: input.phone,
      preferredChannel: input.preferredChannel,
      preferredTime: input.preferredTime,
      message: input.message,
      region: input.check ? labelOf(regionOptions, input.check.region) : undefined,
      purchaseTimeframe: input.check ? labelOf(timeframeOptions, input.check.timeframe) : undefined,
      checkResult: evaluation
        ? ({ input: input.check, summary: evaluation.summaryForAdvisor, projections: evaluation.projections } as Prisma.InputJsonValue)
        : undefined,
      source: input.source,
      utmSource: input.utm?.source,
      utmMedium: input.utm?.medium,
      utmCampaign: input.utm?.campaign,
      status,
      manageTokenHash: sha256(manageToken),
      consents: { create: consents },
      appointments: input.appointment
        ? {
            create: {
              provider: "demo",
              type: input.appointment.type,
              status: "ANGEFRAGT",
              wishText: input.appointment.wish,
            },
          }
        : undefined,
    },
  });

  const manageUrl = `${site.url}/widerruf?token=${manageToken}`;

  await notifyInternal({
    type: input.appointment ? "termin.angefragt" : "lead.neu",
    title: input.appointment ? "Neue Terminanfrage" : "Neue Anfrage",
    body: `${input.firstName} · Quelle: ${input.source}${input.check ? " · mit Check" : ""}`,
    leadId: lead.id,
    mail: internalNewLeadMail(input.firstName, input.source, `${site.url}/dashboard/leads/${lead.id}`),
  });

  const confirm = requestReceivedMail(input.firstName, manageUrl);
  const mail = await sendMail({ to: input.email, ...confirm, template: "anfrage.eingang" });
  if (doiToken) {
    const doi = doiMail(input.firstName, `${site.url}/api/consent/confirm?token=${doiToken}`);
    await sendMail({ to: input.email, ...doi, template: "newsletter.doi" });
  }

  return { leadId: lead.id, manageUrl, mail };
}
