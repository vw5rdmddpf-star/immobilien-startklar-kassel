import type { Metadata } from "next";
import Link from "next/link";
import { Suspense } from "react";
import { Logo } from "@/components/Logo";
import { UserBar } from "./UserBar";

export const metadata: Metadata = { title: "Dashboard", robots: { index: false, follow: false } };

const nav = [
  { href: "/dashboard", label: "Leads" },
  { href: "/dashboard/benachrichtigungen", label: "Benachrichtigungen" },
  { href: "/dashboard/content", label: "Content & Freigaben" },
  { href: "/dashboard/kampagnen", label: "Kampagnen" },
  { href: "/dashboard/benutzer", label: "Benutzer" },
  { href: "/dashboard/system", label: "Systemstatus" },
  { href: "/dashboard/konto", label: "Mein Konto" },
];

export default function DashboardLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-screen bg-mist">
      <header className="border-b border-line bg-white">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-3 px-5 py-3">
          <Link href="/dashboard"><Logo /></Link>
          <Suspense fallback={<span className="text-sm text-muted">…</span>}>
            <UserBar />
          </Suspense>
        </div>
        <nav aria-label="Dashboard" className="mx-auto flex max-w-7xl gap-1 overflow-x-auto px-5">
          {nav.map((n) => (
            <Link key={n.href} href={n.href} className="whitespace-nowrap border-b-2 border-transparent px-3 py-2.5 text-sm font-medium text-navy-900 hover:border-sky-600">
              {n.label}
            </Link>
          ))}
        </nav>
      </header>
      <main className="mx-auto max-w-7xl px-5 py-8">{children}</main>
    </div>
  );
}
