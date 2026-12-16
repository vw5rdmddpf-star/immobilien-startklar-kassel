"use client";

import { useActionState } from "react";
import { changeOwnPassword, type PasswordState } from "../../actions";

const inp = "mt-1 w-full rounded-xl border border-line px-3.5 py-2.5 focus:border-sky-600 focus:outline-none";

export function PasswordForm() {
  const [state, action, pending] = useActionState<PasswordState, FormData>(changeOwnPassword, null);
  return (
    <form action={action} className="mt-4 space-y-4" key={state?.ok ? "done" : "form"}>
      <div>
        <label htmlFor="current" className="text-sm font-semibold">Aktuelles Passwort</label>
        <input id="current" name="current" type="password" required autoComplete="current-password" className={inp} />
      </div>
      <div>
        <label htmlFor="next" className="text-sm font-semibold">Neues Passwort</label>
        <input id="next" name="next" type="password" required minLength={12} autoComplete="new-password" className={inp} />
      </div>
      <div>
        <label htmlFor="repeat" className="text-sm font-semibold">Neues Passwort wiederholen</label>
        <input id="repeat" name="repeat" type="password" required minLength={12} autoComplete="new-password" className={inp} />
      </div>
      {state ? (
        <p role={state.ok ? "status" : "alert"} className={`rounded-lg px-3 py-2 text-sm ${state.ok ? "bg-success-100 text-success-700" : "bg-danger-100 text-danger-600"}`}>
          {state.message}
        </p>
      ) : null}
      <button disabled={pending} className="rounded-full bg-sky-600 px-5 py-2.5 text-sm font-semibold text-white hover:bg-sky-700 disabled:opacity-60">
        {pending ? "Speichern …" : "Passwort speichern"}
      </button>
    </form>
  );
}
