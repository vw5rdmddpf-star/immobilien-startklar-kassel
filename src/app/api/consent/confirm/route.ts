import { prisma } from "@/lib/db";
import { sha256 } from "@/lib/crypto";
import { audit } from "@/lib/audit";
import { site } from "@/config/site";

/** Double-Opt-in-Bestätigung für den optionalen E-Mail-Newsletter. */
export async function GET(req: Request) {
  const token = new URL(req.url).searchParams.get("token") ?? "";
  const consent = token
    ? await prisma.consent.findUnique({ where: { doiTokenHash: sha256(token) } })
    : null;
  if (!consent || consent.state !== "AUSSTEHEND_DOI") {
    return Response.redirect(`${site.url}/widerruf?status=doi-ungueltig`, 303);
  }
  await prisma.consent.update({
    where: { id: consent.id },
    data: { state: "ERTEILT", confirmedAt: new Date(), doiTokenHash: null },
  });
  await audit("betroffene-person", "einwilligung.doi.bestaetigt", "Consent", consent.id);
  return Response.redirect(`${site.url}/widerruf?status=doi-bestaetigt`, 303);
}
