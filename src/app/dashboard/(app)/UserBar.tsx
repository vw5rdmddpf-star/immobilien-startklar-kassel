import Link from "next/link";
import { prisma } from "@/lib/db";
import { requireUser } from "@/lib/auth";
import { LogoutButton } from "./LogoutButton";

export async function UserBar() {
  const user = await requireUser();
  const unread = await prisma.notification.count({ where: { readAt: null } });
  return (
    <div className="flex flex-wrap items-center gap-4 text-sm">
      {user.mustChangePassword ? (
        <Link href="/dashboard/konto" className="rounded-full bg-warn-100 px-3 py-1 font-semibold text-warn-600">
          Bitte eigenes Passwort setzen
        </Link>
      ) : null}
      <Link href="/dashboard/benachrichtigungen" className="rounded-full bg-sky-50 px-3 py-1 font-semibold text-sky-700">
        {unread} neu
      </Link>
      <span className="text-muted">{user.name} · {user.role === "ADMIN" ? "Admin" : "Berater:in"}</span>
      <LogoutButton />
    </div>
  );
}
