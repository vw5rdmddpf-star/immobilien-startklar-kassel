import type { Metadata } from "next";
import { Logo } from "@/components/Logo";
import { LoginForm } from "./LoginForm";

export const metadata: Metadata = { title: "Login – internes Dashboard", robots: { index: false, follow: false } };

export default function LoginPage() {
  return (
    <main className="flex min-h-screen items-center justify-center bg-mist px-4">
      <div className="w-full max-w-sm rounded-3xl bg-white p-8 shadow-lift">
        <Logo />
        <h1 className="mt-6 text-2xl font-bold">Internes Dashboard</h1>
        <p className="mt-1 text-sm text-muted">Nur für autorisierte Mitarbeitende.</p>
        <LoginForm />
      </div>
    </main>
  );
}
