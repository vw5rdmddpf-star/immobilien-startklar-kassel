"use client";

import Link from "next/link";
import { useCallback, useEffect, useRef, useState, type ReactNode } from "react";

type Msg = { role: "user" | "assistant"; content: string };
type OpenDetail = { context?: string; prompt?: string };

const ACK_KEY = "isk_chat_ack";

function readAck(): boolean {
  try {
    return sessionStorage.getItem(ACK_KEY) === "1";
  } catch {
    return false;
  }
}

/** Öffnet den Chat von überall (z. B. aus der Check-Auswertung). */
export function openChat(detail: OpenDetail = {}) {
  window.dispatchEvent(new CustomEvent<OpenDetail>("isk:open-chat", { detail }));
}

/** Minimaler, sicherer Markdown-Renderer (fett, Listen, interne Links) – kein innerHTML. */
function renderInline(text: string, keyBase: string): ReactNode[] {
  const out: ReactNode[] = [];
  const re = /(\*\*[^*]+\*\*|\/(?:termin|immobilien-check|eigenkapitalrechner|finanzierungswissen|ratgeber|kontakt)\b)/g;
  let last = 0;
  let m: RegExpExecArray | null;
  let i = 0;
  while ((m = re.exec(text))) {
    if (m.index > last) out.push(text.slice(last, m.index));
    const tok = m[0];
    if (tok.startsWith("**")) out.push(<strong key={`${keyBase}-${i++}`}>{tok.slice(2, -2)}</strong>);
    else
      out.push(
        <Link key={`${keyBase}-${i++}`} href={tok} className="font-semibold text-sky-700 underline">
          {tok}
        </Link>,
      );
    last = m.index + tok.length;
  }
  if (last < text.length) out.push(text.slice(last));
  return out;
}

function Markdown({ text }: { text: string }) {
  const blocks = text.split(/\n{2,}/);
  return (
    <>
      {blocks.map((b, bi) => {
        const lines = b.split("\n");
        if (lines.every((l) => /^\s*([-*]|\d+\.)\s+/.test(l))) {
          return (
            <ul key={bi} className="my-1.5 list-disc space-y-1 pl-5">
              {lines.map((l, li) => (
                <li key={li}>{renderInline(l.replace(/^\s*([-*]|\d+\.)\s+/, ""), `${bi}-${li}`)}</li>
              ))}
            </ul>
          );
        }
        return (
          <p key={bi} className="my-1.5">
            {lines.map((l, li) => (
              <span key={li}>
                {renderInline(l.replace(/^#+\s*/, ""), `${bi}-${li}`)}
                {li < lines.length - 1 ? <br /> : null}
              </span>
            ))}
          </p>
        );
      })}
    </>
  );
}

export function ChatWidget() {
  const [open, setOpen] = useState(false);
  const [ack, setAck] = useState(false);
  const [configured, setConfigured] = useState<boolean | null>(null);
  const [messages, setMessages] = useState<Msg[]>([]);
  const [input, setInput] = useState("");
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [pendingContext, setPendingContext] = useState<string | undefined>();
  const listRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLTextAreaElement>(null);
  const loaded = useRef(false);

  useEffect(() => {
    const onOpen = (e: Event) => {
      const d = (e as CustomEvent<OpenDetail>).detail ?? {};
      setAck(readAck());
      setOpen(true);
      if (d.context) setPendingContext(d.context);
      if (d.prompt) setInput(d.prompt);
    };
    window.addEventListener("isk:open-chat", onOpen);
    return () => window.removeEventListener("isk:open-chat", onOpen);
  }, []);

  useEffect(() => {
    if (!open || loaded.current) return;
    loaded.current = true;
    fetch("/api/chat")
      .then((r) => r.json())
      .then((d: { configured: boolean; messages: Msg[] }) => {
        setConfigured(d.configured);
        setMessages(d.messages ?? []);
      })
      .catch(() => setConfigured(false));
  }, [open]);

  useEffect(() => {
    listRef.current?.scrollTo({ top: listRef.current.scrollHeight });
  }, [messages, busy]);

  useEffect(() => {
    if (open && ack) inputRef.current?.focus();
  }, [open, ack]);

  const send = useCallback(async () => {
    const text = input.trim();
    if (!text || busy) return;
    setError(null);
    setBusy(true);
    setInput("");
    setMessages((m) => [...m, { role: "user", content: text }, { role: "assistant", content: "" }]);
    try {
      const res = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ message: text, context: pendingContext }),
      });
      setPendingContext(undefined);
      if (!res.ok || !res.body) {
        const d = (await res.json().catch(() => ({}))) as { message?: string; error?: string };
        if (d.error === "not_configured") setConfigured(false);
        setMessages((m) => m.slice(0, -1));
        setError(d.message ?? "Es ist ein Fehler aufgetreten.");
        return;
      }
      const reader = res.body.getReader();
      const dec = new TextDecoder();
      for (;;) {
        const { done, value } = await reader.read();
        if (done) break;
        const chunk = dec.decode(value, { stream: true });
        setMessages((m) => {
          const copy = m.slice();
          const last = copy[copy.length - 1];
          copy[copy.length - 1] = { ...last, content: last.content + chunk };
          return copy;
        });
      }
    } catch {
      setMessages((m) => m.slice(0, -1));
      setError("Verbindung unterbrochen. Bitte erneut versuchen.");
    } finally {
      setBusy(false);
    }
  }, [input, busy, pendingContext]);

  const clearHistory = async () => {
    await fetch("/api/chat", { method: "DELETE" });
    setMessages([]);
    setError(null);
  };

  const acknowledge = () => {
    setAck(true);
    try {
      sessionStorage.setItem(ACK_KEY, "1");
    } catch {}
  };

  return (
    <>
      <button
        type="button"
        onClick={() => {
          setAck(readAck());
          setOpen((o) => !o);
        }}
        aria-expanded={open}
        aria-controls="isk-chat"
        className="fixed bottom-5 right-5 z-50 inline-flex items-center gap-2 rounded-full bg-navy-900 px-5 py-3.5 text-sm font-semibold text-white shadow-lift transition hover:bg-navy-800"
      >
        <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden>
          <path d="M4 5h16v11H8l-4 4V5z" strokeLinejoin="round" />
        </svg>
        {open ? "Schließen" : "Fragen? KI-Assistent"}
      </button>

      {open ? (
        <section
          id="isk-chat"
          role="dialog"
          aria-label="Dein Immobilien-Startklar-Assistent"
          className="fixed inset-x-3 bottom-20 z-50 flex max-h-[78vh] flex-col overflow-hidden rounded-2xl border border-line bg-white shadow-lift animate-fade-up sm:inset-x-auto sm:right-5 sm:w-[400px]"
        >
          <header className="flex items-start justify-between gap-3 bg-navy-900 px-5 py-4 text-white">
            <div>
              <p className="font-display text-base font-bold">Dein Immobilien-Startklar-Assistent</p>
              <p className="text-xs text-sky-100">KI-gestützt · allgemeine Informationen, keine Beratung</p>
            </div>
            {messages.length > 0 ? (
              <button onClick={clearHistory} className="rounded-full border border-white/25 px-3 py-1 text-xs hover:bg-white/10" type="button">
                Verlauf löschen
              </button>
            ) : null}
          </header>

          {!ack ? (
            <div className="space-y-3 p-5 text-sm text-ink">
              <p className="font-semibold text-navy-900">Bevor es losgeht – kurz und transparent:</p>
              <ul className="list-disc space-y-1.5 pl-5 text-muted">
                <li>Du chattest mit einer <strong className="text-navy-900">künstlichen Intelligenz</strong> (Claude, Anthropic), nicht mit einem Menschen.</li>
                <li>Antworten sind allgemeine Informationen und können Fehler enthalten. Sie ersetzen keine Beratung und sind keine Finanzierungszusage.</li>
                <li>Bitte gib <strong className="text-navy-900">keine persönlichen Daten</strong> ein (Name, Adresse, Kontodaten).</li>
                <li>Der Verlauf wird zur Beantwortung an Anthropic übermittelt, max. 30 Tage gespeichert und ist jederzeit löschbar.</li>
              </ul>
              <p className="text-xs text-muted">
                Details in der <Link href="/datenschutz#ki-assistent" className="underline">Datenschutzerklärung</Link>.
              </p>
              <button type="button" onClick={acknowledge} className="w-full rounded-full bg-sky-600 py-2.5 font-semibold text-white hover:bg-sky-700">
                Verstanden – Chat starten
              </button>
            </div>
          ) : configured === false ? (
            <div className="space-y-3 p-5 text-sm">
              <p className="rounded-lg bg-warn-100 p-3 text-warn-600">
                Der KI-Assistent ist noch nicht freigeschaltet. Das ist eine Demo-Ansicht.
              </p>
              <p className="text-muted">In der Zwischenzeit helfen dir diese Angebote:</p>
              <div className="flex flex-col gap-2">
                <Link className="rounded-full bg-sky-600 px-4 py-2.5 text-center font-semibold text-white" href="/immobilien-check">Startklar-Check machen</Link>
                <Link className="rounded-full border border-line px-4 py-2.5 text-center font-semibold text-navy-900" href="/termin">Gespräch buchen</Link>
              </div>
            </div>
          ) : (
            <>
              <div ref={listRef} className="flex-1 space-y-3 overflow-y-auto bg-mist/60 p-4 text-[0.92rem] leading-relaxed" aria-live="polite">
                {messages.length === 0 ? (
                  <div className="space-y-2">
                    <p className="text-muted">Hallo! Ich beantworte allgemeine Fragen rund um Eigenkapital, Kaufnebenkosten und die erste Immobilie. Zum Beispiel:</p>
                    {["Wie viel Eigenkapital ist sinnvoll?", "Was kosten Kaufnebenkosten in Hessen?", "Wie läuft ein Immobilienkauf ab?"].map((q) => (
                      <button key={q} type="button" onClick={() => setInput(q)} className="block w-full rounded-xl border border-line bg-white px-3 py-2 text-left text-navy-900 hover:border-sky-600">
                        {q}
                      </button>
                    ))}
                  </div>
                ) : null}
                {pendingContext ? (
                  <p className="rounded-lg bg-sky-100 px-3 py-2 text-xs text-sky-700">Dein Check-Ergebnis wird mit der nächsten Frage geteilt.</p>
                ) : null}
                {messages.map((m, i) => (
                  <div key={i} className={m.role === "user" ? "flex justify-end" : "flex justify-start"}>
                    <div className={m.role === "user" ? "max-w-[85%] rounded-2xl rounded-br-md bg-sky-600 px-3.5 py-2 text-white" : "max-w-[90%] rounded-2xl rounded-bl-md bg-white px-3.5 py-2 text-ink shadow-card"}>
                      {m.role === "assistant" ? (
                        m.content ? <Markdown text={m.content} /> : <span className="inline-flex gap-1 py-1" aria-label="Antwort wird geschrieben"><span className="h-2 w-2 animate-bounce rounded-full bg-sky-500" /><span className="h-2 w-2 animate-bounce rounded-full bg-sky-500 [animation-delay:120ms]" /><span className="h-2 w-2 animate-bounce rounded-full bg-sky-500 [animation-delay:240ms]" /></span>
                      ) : (
                        m.content
                      )}
                    </div>
                  </div>
                ))}
                {error ? <p className="rounded-lg bg-danger-100 px-3 py-2 text-sm text-danger-600" role="alert">{error}</p> : null}
              </div>
              <form
                className="border-t border-line bg-white p-3"
                onSubmit={(e) => {
                  e.preventDefault();
                  void send();
                }}
              >
                <label htmlFor="isk-chat-input" className="sr-only">Deine Frage</label>
                <div className="flex items-end gap-2">
                  <textarea
                    id="isk-chat-input"
                    ref={inputRef}
                    rows={2}
                    maxLength={1500}
                    value={input}
                    onChange={(e) => setInput(e.target.value)}
                    onKeyDown={(e) => {
                      if (e.key === "Enter" && !e.shiftKey) {
                        e.preventDefault();
                        void send();
                      }
                    }}
                    placeholder="Deine Frage … (keine persönlichen Daten)"
                    className="min-h-[2.75rem] flex-1 resize-none rounded-xl border border-line px-3 py-2 text-sm focus:border-sky-600 focus:outline-none"
                  />
                  <button type="submit" disabled={busy || !input.trim()} className="rounded-full bg-sky-600 px-4 py-2.5 text-sm font-semibold text-white disabled:opacity-50">
                    Senden
                  </button>
                </div>
                <p className="mt-2 text-[0.7rem] text-muted">KI kann Fehler machen. Für deine individuelle Situation: <Link href="/termin" className="underline">persönliches Gespräch</Link>.</p>
              </form>
            </>
          )}
        </section>
      ) : null}
    </>
  );
}
