"use client";

export function LogoutButton() {
  return (
    <button
      type="button"
      className="rounded-full border border-line px-3 py-1 font-medium hover:border-sky-600"
      onClick={async () => {
        await fetch("/api/auth/logout", { method: "POST" });
        // Bewusst voller Reload: verwirft Client-Cache nach Login/Logout.
        // eslint-disable-next-line @next/next/no-location-assign-relative-destination
        window.location.href = "/dashboard/login";
      }}
    >
      Abmelden
    </button>
  );
}
