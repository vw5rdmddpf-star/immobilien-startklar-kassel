"use client";

import { useState } from "react";

export function LoginForm() {
  const [error, setError] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);
  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const fd = new FormData(e.currentTarget);
    setBusy(true);
    setError(null);
    const res = await fetch("/api/auth/login", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ email: fd.get("email"), password: fd.get("password") }),
    });
    const d = (await res.json().catch(() => ({}))) as { ok?: boolean; message?: string; mustChangePassword?: boolean };
    setBusy(false);
    if (!res.ok || !d.ok) return setError(d.message ?? "Anmeldung fehlgeschlagen.");
    // Bewusst voller Reload: verwirft Client-Cache nach Login/Logout.
    window.location.href = d.mustChangePassword ? "/dashboard/konto" : "/dashboard";
  }
  return (
    <form onSubmit={onSubmit} className="mt-6 space-y-4">
      <div>
        <label htmlFor="email" className="text-sm font-semibold text-navy-900">E-Mail</label>
        <input id="email" name="email" type="email" required autoComplete="username" className="mt-1 w-full rounded-xl border border-line px-3.5 py-2.5 focus:border-sky-600 focus:outline-none" />
      </div>
      <div>
        <label htmlFor="password" className="text-sm font-semibold text-navy-900">Passwort</label>
        <input id="password" name="password" type="password" required autoComplete="current-password" className="mt-1 w-full rounded-xl border border-line px-3.5 py-2.5 focus:border-sky-600 focus:outline-none" />
      </div>
      {error ? <p className="rounded-lg bg-danger-100 px-3 py-2 text-sm text-danger-600" role="alert">{error}</p> : null}
      <button disabled={busy} className="w-full rounded-full bg-sky-600 py-3 font-semibold text-white hover:bg-sky-700 disabled:opacity-60">
        {busy ? "Anmelden …" : "Anmelden"}
      </button>
    </form>
  );
}
