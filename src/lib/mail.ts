import "server-only";
import nodemailer from "nodemailer";
import { prisma } from "@/lib/db";
import { site } from "@/config/site";

/**
 * E-Mail-Versand über SMTP. Ist SMTP nicht konfiguriert, wird NICHTS versendet
 * und der Vorgang als SKIPPED_NOT_CONFIGURED protokolliert. Es wird nie behauptet,
 * dass eine E-Mail versendet wurde, wenn dies nicht passiert ist.
 */
export function mailConfigured(): boolean {
  return Boolean(process.env.SMTP_HOST && process.env.SMTP_USER && process.env.SMTP_PASSWORD && process.env.MAIL_FROM);
}

let transporter: ReturnType<typeof nodemailer.createTransport> | null = null;
function getTransport() {
  if (!transporter) {
    transporter = nodemailer.createTransport({
      host: process.env.SMTP_HOST,
      port: Number(process.env.SMTP_PORT ?? 587),
      secure: Number(process.env.SMTP_PORT) === 465,
      auth: { user: process.env.SMTP_USER, pass: process.env.SMTP_PASSWORD },
    });
  }
  return transporter;
}

export type MailResult = "SENT" | "SKIPPED_NOT_CONFIGURED" | "FAILED";

export async function sendMail(opts: {
  to: string;
  subject: string;
  text: string;
  template: string;
}): Promise<MailResult> {
  const toDomain = opts.to.split("@")[1] ?? "unbekannt";
  if (!mailConfigured()) {
    await prisma.emailLog.create({ data: { template: opts.template, toDomain, status: "SKIPPED_NOT_CONFIGURED" } });
    return "SKIPPED_NOT_CONFIGURED";
  }
  try {
    await getTransport().sendMail({
      from: process.env.MAIL_FROM,
      to: opts.to,
      subject: opts.subject,
      text: `${opts.text}\n\n--\n${site.name}\n${site.url}\nImpressum: ${site.url}/impressum · Datenschutz: ${site.url}/datenschutz`,
    });
    await prisma.emailLog.create({ data: { template: opts.template, toDomain, status: "SENT" } });
    return "SENT";
  } catch (e) {
    await prisma.emailLog.create({
      data: { template: opts.template, toDomain, status: "FAILED", error: String(e).slice(0, 300) },
    });
    return "FAILED";
  }
}

/* --- Vorlagen ---------------------------------------------------------- */

export function requestReceivedMail(firstName: string, manageUrl: string) {
  return {
    subject: "Deine Anfrage bei Immobilien-Startklar Kassel",
    text:
      `Hallo ${firstName},\n\n` +
      `vielen Dank für deine Anfrage. Wir melden uns über den von dir gewählten Kontaktweg, um ein unverbindliches Erstgespräch abzustimmen.\n\n` +
      `Über diesen Link kannst du jederzeit deine gespeicherten Daten herunterladen, deine Anfrage zurückziehen oder deine Daten löschen lassen:\n${manageUrl}\n\n` +
      `Viele Grüße\n${site.name}`,
  };
}

export function doiMail(firstName: string, confirmUrl: string) {
  return {
    subject: "Bitte bestätige deine Anmeldung",
    text:
      `Hallo ${firstName},\n\n` +
      `du hast angegeben, gelegentlich Informationen per E-Mail erhalten zu wollen. Bitte bestätige das über diesen Link:\n${confirmUrl}\n\n` +
      `Wenn du das nicht warst, ignoriere diese E-Mail einfach. Es erfolgt dann keine Anmeldung.`,
  };
}

export function internalNewLeadMail(firstName: string, source: string, dashboardUrl: string) {
  return {
    subject: `Neue Anfrage (${source}) – ${firstName}`,
    text: `Eine neue Anfrage ist eingegangen.\nQuelle: ${source}\n\nDetails im Dashboard (Login erforderlich):\n${dashboardUrl}`,
  };
}
