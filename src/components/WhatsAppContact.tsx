"use client";

import Link from "next/link";
import { useState } from "react";
import { waLink, whatsappEnabled, whatsappNumber } from "@/lib/whatsapp";

/**
 * Kontakt per WhatsApp (Click-to-Chat) mit Zwei-Klick-Lösung:
 * Erst nach Bestätigung des Hinweises wird WhatsApp geöffnet und es fließen Daten an Meta.
 * Rendert nichts, solange NEXT_PUBLIC_WHATSAPP_NUMBER nicht gesetzt ist.
 */
export function WhatsAppContact({ context = "allgemein", compact = false }: { context?: "allgemein" | "termin"; compact?: boolean }) {
  const [open, setOpen] = useState(false);
  if (!whatsappEnabled) return null;
  const text =
    context === "termin"
      ? "Hallo, ich interessiere mich für ein unverbindliches Erstgespräch zur ersten eigenen Immobilie."
      : "Hallo, ich habe eine Frage zur ersten eigenen Immobilie.";

  return (
    <div className={compact ? "" : "rounded-2xl bg-white p-6 shadow-card"}>
      {!compact ? <h2 className="text-lg font-bold">Lieber per WhatsApp?</h2> : null}
      {!open ? (
        <button
          type="button"
          onClick={() => setOpen(true)}
          className="mt-2 inline-flex items-center gap-2 rounded-full border border-line px-4 py-2 text-sm font-semibold text-navy-900 hover:border-sky-600"
        >
          <WhatsAppIcon /> Per WhatsApp schreiben
        </button>
      ) : (
        <div className="mt-2 space-y-3 rounded-xl bg-mist p-4 text-sm" role="note">
          <p>
            Beim Weiterklicken öffnet sich WhatsApp. Dabei werden Daten (u. a. deine Telefonnummer und Nachrichten) an WhatsApp/Meta übermittelt,
            auch in die USA. Bitte schick <strong>keine sensiblen Finanzunterlagen</strong> per WhatsApp – die besprechen wir im Gespräch.
            Mehr in der <Link href="/datenschutz#whatsapp" className="underline">Datenschutzerklärung</Link>.
          </p>
          <div className="flex flex-wrap gap-2">
            <a
              href={waLink(whatsappNumber, text)}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full bg-sky-600 px-4 py-2 font-semibold text-white hover:bg-sky-700"
            >
              <WhatsAppIcon /> WhatsApp öffnen
            </a>
            <button type="button" onClick={() => setOpen(false)} className="rounded-full border border-line px-4 py-2 font-semibold">
              Abbrechen
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

function WhatsAppIcon() {
  return (
    <svg viewBox="0 0 24 24" className="h-4 w-4" aria-hidden="true" fill="currentColor">
      <path d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2Zm0 18.2c-1.5 0-3-.4-4.3-1.2l-.3-.2-3 .8.8-2.9-.2-.3A8.2 8.2 0 1 1 12 20.2Zm4.5-6.1c-.2-.1-1.5-.7-1.7-.8-.2-.1-.4-.1-.6.1l-.8 1c-.1.2-.3.2-.5.1a6.7 6.7 0 0 1-3.3-2.9c-.3-.4.3-.4.7-1.4.1-.2 0-.3 0-.4l-.8-1.8c-.2-.5-.4-.4-.6-.4h-.5c-.2 0-.4.1-.6.3-.2.2-.8.8-.8 2s.8 2.3 1 2.5c.1.2 1.6 2.5 4 3.5 1.5.6 2 .7 2.8.6.4-.1 1.5-.6 1.7-1.2.2-.6.2-1.1.1-1.2-.1-.1-.2-.2-.4-.3Z" />
    </svg>
  );
}
