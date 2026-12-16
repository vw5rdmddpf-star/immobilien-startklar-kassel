import { Suspense } from "react";
import { prisma } from "@/lib/db";
import { requireUser } from "@/lib/auth";
import { fmtDateTime } from "@/lib/labels";
import { createUser, resetUserPassword, toggleUserActive } from "../../actions";

export default function UsersPage() {
  return <Suspense fallback={<p>Lädt …</p>}><Users /></Suspense>;
}

async function Users() {
  const me = await requireUser(["ADMIN"]);
  const users = await prisma.user.findMany({ orderBy: { createdAt: "asc" } });
  const inp = "rounded-xl border border-line px-3 py-2 text-sm";
  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-bold">Benutzer & Rollen</h1>
      <p className="text-sm text-muted"><strong>Admin:</strong> alles inkl. Löschen, Content-Freigabe, Benutzerverwaltung. <strong>Berater:in:</strong> Leads bearbeiten, Notizen, Wiedervorlagen, Termine.</p>
      <div className="overflow-x-auto rounded-2xl border border-line bg-white">
        <table className="w-full min-w-[640px] text-sm">
          <thead className="bg-mist text-left text-xs uppercase text-muted"><tr><th className="px-4 py-2">Name</th><th>E-Mail</th><th>Rolle</th><th>Status</th><th>Letzter Login</th><th></th></tr></thead>
          <tbody>
            {users.map((u) => (
              <tr key={u.id} className="border-t border-line">
                <td className="px-4 py-2">{u.name}</td><td>{u.email}</td><td>{u.role}</td><td>{u.active ? "aktiv" : "gesperrt"}{u.mustChangePassword ? " · Startpasswort" : ""}</td><td>{fmtDateTime(u.lastLoginAt)}</td>
                <td className="py-2 pr-4">
                  {u.id !== me.id ? (
                    <div className="flex flex-wrap items-center gap-2">
                      <form action={toggleUserActive}><input type="hidden" name="userId" value={u.id} /><button className="rounded-full border border-line px-3 py-1 text-xs">{u.active ? "Sperren" : "Aktivieren"}</button></form>
                      <details>
                        <summary className="cursor-pointer rounded-full border border-line px-3 py-1 text-xs">Passwort zurücksetzen</summary>
                        <form action={resetUserPassword} className="mt-2 flex gap-2">
                          <input type="hidden" name="userId" value={u.id} />
                          <input name="password" type="password" required minLength={12} autoComplete="new-password" placeholder="Neues Startpasswort" aria-label={`Neues Startpasswort für ${u.name}`} className="rounded-lg border border-line px-2 py-1 text-xs" />
                          <button className="rounded-full bg-navy-900 px-3 py-1 text-xs font-semibold text-white">Setzen</button>
                        </form>
                      </details>
                    </div>
                  ) : (
                    <a href="/dashboard/konto" className="text-xs text-sky-700 underline">Eigenes Passwort ändern</a>
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <form action={createUser} className="grid gap-3 rounded-2xl border border-line bg-white p-5 sm:grid-cols-5">
        <input name="name" required placeholder="Name" className={inp} aria-label="Name" />
        <input name="email" type="email" required placeholder="E-Mail" className={inp} aria-label="E-Mail" />
        <select name="role" className={inp} aria-label="Rolle"><option value="BERATER">Berater:in</option><option value="ADMIN">Admin</option></select>
        <input name="password" type="password" required minLength={12} placeholder="Startpasswort (≥ 12 Zeichen)" className={inp} aria-label="Passwort" />
        <button className="rounded-full bg-sky-600 px-4 py-2 text-sm font-semibold text-white">Benutzer anlegen</button>
      </form>
    </div>
  );
}
