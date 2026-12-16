import "server-only";
import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { prisma } from "@/lib/db";
import { SESSION_COOKIE, verifySession, type SessionPayload } from "@/lib/session";

/**
 * Liefert den eingeloggten, aktiven Benutzer oder null.
 * Prüft zusätzlich zur Token-Signatur, ob der Benutzer noch aktiv ist (Sperren wirkt sofort).
 */
export async function getCurrentUser() {
  const token = (await cookies()).get(SESSION_COOKIE)?.value;
  const session = await verifySession(token);
  if (!session) return null;
  const user = await prisma.user.findUnique({
    where: { id: session.sub },
    select: { id: true, email: true, name: true, role: true, active: true, sessionVersion: true, mustChangePassword: true },
  });
  if (!user || !user.active || user.sessionVersion !== session.sv) return null;
  return user;
}

export async function requireUser(roles?: SessionPayload["role"][]) {
  const user = await getCurrentUser();
  if (!user) redirect("/dashboard/login");
  if (roles && !roles.includes(user.role)) redirect("/dashboard?fehler=keine-berechtigung");
  return user;
}
