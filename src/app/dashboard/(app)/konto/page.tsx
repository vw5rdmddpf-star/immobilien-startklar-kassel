import { Suspense } from "react";
import { requireUser } from "@/lib/auth";
import { PasswordForm } from "./PasswordForm";

export default function AccountPage() {
  return (
    <Suspense fallback={<p>Lädt …</p>}>
      <Account />
    </Suspense>
  );
}

async function Account() {
  const me = await requireUser();
  return (
    <div className="max-w-xl space-y-6">
      <h1 className="text-2xl font-bold">Mein Konto</h1>
      <dl className="grid grid-cols-[auto_1fr] gap-x-6 gap-y-1 rounded-2xl border border-line bg-white p-5 text-sm">
        <dt className="text-muted">Name</dt><dd>{me.name}</dd>
        <dt className="text-muted">E-Mail</dt><dd>{me.email}</dd>
        <dt className="text-muted">Rolle</dt><dd>{me.role === "ADMIN" ? "Admin" : "Berater:in"}</dd>
      </dl>
      {me.mustChangePassword ? (
        <p role="alert" className="rounded-xl bg-warn-100 p-4 text-sm text-warn-600">
          Du nutzt noch ein Start- oder zurückgesetztes Passwort. Bitte setze jetzt ein eigenes Passwort.
        </p>
      ) : null}
      <section className="rounded-2xl border border-line bg-white p-5">
        <h2 className="text-lg font-semibold">Passwort ändern</h2>
        <p className="mt-1 text-sm text-muted">
          Mindestens 12 Zeichen. Eine Passphrase aus mehreren Wörtern ist sicher und gut zu merken. Nach der Änderung werden alle anderen Sitzungen abgemeldet.
        </p>
        <PasswordForm />
      </section>
    </div>
  );
}
