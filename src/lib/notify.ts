import "server-only";
import { prisma } from "@/lib/db";
import { sendMail } from "@/lib/mail";

/** Interne Benachrichtigung: immer im Dashboard, zusätzlich per E-Mail, falls konfiguriert. */
export async function notifyInternal(opts: {
  type: string;
  title: string;
  body: string;
  leadId?: string;
  mail?: { subject: string; text: string };
}) {
  await prisma.notification.create({
    data: { type: opts.type, title: opts.title, body: opts.body, leadId: opts.leadId },
  });
  const to = process.env.NOTIFY_EMAIL;
  if (to && opts.mail) {
    await sendMail({ to, subject: opts.mail.subject, text: opts.mail.text, template: `intern:${opts.type}` });
  }
}
