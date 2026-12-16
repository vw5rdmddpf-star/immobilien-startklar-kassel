import bcrypt from "bcryptjs";
import { cookies } from "next/headers";
import { z } from "zod";
import { prisma } from "@/lib/db";
import { hashIp } from "@/lib/crypto";
import { ipFromHeaders } from "@/lib/request";
import { rateLimit } from "@/lib/rate-limit";
import { SESSION_COOKIE, SESSION_MAX_AGE, signSession } from "@/lib/session";
import { audit } from "@/lib/audit";

const schema = z.object({ email: z.email().max(160), password: z.string().min(1).max(200) });
// Konstanter Dummy-Hash gegen Timing-Unterschiede bei unbekannten Benutzern
const DUMMY_HASH = "$2b$12$C6UzMDM.H6dfI/f/IKcEeO7kq1u0bJ8Yp6V8p6VvFZ0sQd6Q5x9m2";

export async function POST(req: Request) {
  const ipKey = hashIp(ipFromHeaders(req.headers));
  const rl = await rateLimit(`login:ip:${ipKey}`, 10, 900);
  if (!rl.ok) return Response.json({ ok: false, message: "Zu viele Versuche. Bitte 15 Minuten warten." }, { status: 429 });

  const parsed = schema.safeParse(await req.json().catch(() => null));
  if (!parsed.success) return Response.json({ ok: false, message: "E-Mail oder Passwort falsch." }, { status: 401 });

  // Zweites Limit pro Konto: schützt auch dann vor Passwort-Raten, wenn IP-Header gefälscht werden.
  const acctKey = hashIp(`acct:${parsed.data.email.toLowerCase()}`);
  const acct = await rateLimit(`login:acct:${acctKey}`, 10, 900);
  if (!acct.ok) return Response.json({ ok: false, message: "Zu viele Versuche. Bitte 15 Minuten warten." }, { status: 429 });

  const user = await prisma.user.findUnique({ where: { email: parsed.data.email.toLowerCase() } });
  const valid = await bcrypt.compare(parsed.data.password, user?.passwordHash ?? DUMMY_HASH);
  if (!user || !user.active || !valid) {
    await audit("anonym", "login.fehlgeschlagen", "User", null, { ipKey: ipKey.slice(0, 12) });
    return Response.json({ ok: false, message: "E-Mail oder Passwort falsch." }, { status: 401 });
  }
  const token = await signSession({ sub: user.id, role: user.role, name: user.name, sv: user.sessionVersion });
  (await cookies()).set(SESSION_COOKIE, token, {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "strict",
    path: "/",
    maxAge: SESSION_MAX_AGE,
  });
  await prisma.user.update({ where: { id: user.id }, data: { lastLoginAt: new Date() } });
  await audit(user.id, "login.erfolgreich", "User", user.id);
  return Response.json({ ok: true, mustChangePassword: user.mustChangePassword });
}
