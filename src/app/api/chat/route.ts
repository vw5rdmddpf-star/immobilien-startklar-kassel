import Anthropic from "@anthropic-ai/sdk";
import { cookies } from "next/headers";
import { z } from "zod";
import { prisma } from "@/lib/db";
import { aiConfigured, aiModel, getClient, SYSTEM_PROMPT } from "@/lib/ai";
import { hashIp } from "@/lib/crypto";
import { ipFromHeaders } from "@/lib/request";
import { rateLimit } from "@/lib/rate-limit";

const CHAT_COOKIE = "isk_chat";
const num = (v: string | undefined, d: number) => (Number(v) > 0 ? Number(v) : d);
const MAX_PER_DAY = num(process.env.CHAT_MAX_MESSAGES_PER_DAY, 40);
const MAX_PER_10MIN = num(process.env.CHAT_MAX_REQUESTS_PER_10MIN, 15);
const MAX_INPUT = num(process.env.CHAT_MAX_INPUT_CHARS, 1500);
const HISTORY_TURNS = 20;

const bodySchema = z.object({
  message: z.string().trim().min(1).max(MAX_INPUT),
  context: z.string().trim().max(2000).optional(),
});

const json = (status: number, body: unknown) => Response.json(body, { status });
const today = () => new Date().toISOString().slice(0, 10);

/** Verlauf der aktuellen Chat-Sitzung abrufen. */
export async function GET() {
  const sid = (await cookies()).get(CHAT_COOKIE)?.value;
  if (!sid) return json(200, { configured: aiConfigured(), messages: [] });
  const messages = await prisma.chatMessage.findMany({
    where: { sessionId: sid },
    orderBy: { createdAt: "asc" },
    select: { role: true, content: true },
    take: 100,
  });
  return json(200, { configured: aiConfigured(), messages });
}

/** Verlauf vollständig löschen (Löschmöglichkeit für Nutzer:innen). */
export async function DELETE() {
  const jar = await cookies();
  const sid = jar.get(CHAT_COOKIE)?.value;
  if (sid) await prisma.chatSession.deleteMany({ where: { id: sid } });
  jar.delete(CHAT_COOKIE);
  return json(200, { ok: true });
}

export async function POST(req: Request) {
  if (!aiConfigured()) {
    return json(503, {
      error: "not_configured",
      message:
        "Der KI-Assistent ist noch nicht eingerichtet. Nutze gerne den Startklar-Check oder buche direkt ein Gespräch.",
    });
  }

  let body: z.infer<typeof bodySchema>;
  try {
    body = bodySchema.parse(await req.json());
  } catch {
    return json(400, { error: "invalid", message: `Bitte gib eine Nachricht mit maximal ${MAX_INPUT} Zeichen ein.` });
  }

  const ipKey = `chat:ip:${hashIp(ipFromHeaders(req.headers))}`;
  const rl = await rateLimit(ipKey, MAX_PER_10MIN, 600);
  if (!rl.ok) {
    return json(429, {
      error: "rate_limited",
      message: `Zu viele Nachrichten in kurzer Zeit. Bitte versuche es in ${Math.ceil(rl.retryAfter / 60)} Minuten erneut.`,
    });
  }

  const jar = await cookies();
  let sid = jar.get(CHAT_COOKIE)?.value;
  let session = sid ? await prisma.chatSession.findUnique({ where: { id: sid } }) : null;
  if (!session) {
    session = await prisma.chatSession.create({ data: { dayKey: today() } });
    sid = session.id;
    jar.set(CHAT_COOKIE, session.id, {
      httpOnly: true,
      sameSite: "lax",
      secure: process.env.NODE_ENV === "production",
      path: "/",
      maxAge: 60 * 60 * 24 * 30,
    });
  }
  const dayCount = session.dayKey === today() ? session.dayCount : 0;
  if (dayCount >= MAX_PER_DAY) {
    return json(429, {
      error: "daily_limit",
      message:
        "Das Tageslimit für den Assistenten ist erreicht. Für individuelle Fragen kannst du gerne ein persönliches Gespräch buchen.",
    });
  }

  const history = await prisma.chatMessage.findMany({
    where: { sessionId: session.id },
    orderBy: { createdAt: "desc" },
    take: HISTORY_TURNS,
    select: { role: true, content: true },
  });
  history.reverse();
  // Verlauf muss mit "user" beginnen
  while (history.length && history[0].role !== "user") history.shift();

  const userContent = body.context
    ? `[Vom Nutzer freiwillig geteilter Kontext – Ergebnis des Startklar-Checks]\n${body.context}\n\n[Frage]\n${body.message}`
    : body.message;

  await prisma.$transaction([
    prisma.chatMessage.create({ data: { sessionId: session.id, role: "user", content: body.message } }),
    prisma.chatSession.update({
      where: { id: session.id },
      data: { dayKey: today(), dayCount: dayCount + 1, totalCount: { increment: 1 }, lastActiveAt: new Date() },
    }),
  ]);

  const messages: Anthropic.Beta.BetaMessageParam[] = [
    ...history.map((m) => ({ role: m.role as "user" | "assistant", content: m.content })),
    { role: "user", content: userContent },
  ];

  const sessionId = session.id;
  const encoder = new TextEncoder();

  const stream = new ReadableStream<Uint8Array>({
    async start(controller) {
      let answer = "";
      try {
        const s = getClient().beta.messages.stream({
          model: aiModel(),
          max_tokens: 4000,
          system: [{ type: "text", text: SYSTEM_PROMPT, cache_control: { type: "ephemeral" } }],
          messages,
          output_config: { effort: "low" },
          betas: ["server-side-fallback-2026-07-01"],
          fallbacks: "default",
        });
        for await (const event of s) {
          if (event.type === "content_block_delta" && event.delta.type === "text_delta") {
            answer += event.delta.text;
            controller.enqueue(encoder.encode(event.delta.text));
          }
        }
        const final = await s.finalMessage();
        if (final.stop_reason === "refusal") {
          const msg =
            "\n\nDazu kann ich leider keine Auskunft geben. Für individuelle Fragen buche gerne ein unverbindliches Gespräch unter /termin.";
          answer = answer ? answer + msg : msg.trim();
          controller.enqueue(encoder.encode(msg));
        } else if (final.stop_reason === "max_tokens") {
          const msg = "\n\n(Antwort gekürzt – frag gerne gezielt nach.)";
          answer += msg;
          controller.enqueue(encoder.encode(msg));
        }
      } catch (err) {
        let msg = "Der Assistent ist gerade nicht erreichbar. Bitte versuche es später erneut.";
        if (err instanceof Anthropic.RateLimitError)
          msg = "Der Assistent ist gerade stark ausgelastet. Bitte versuche es in einer Minute erneut.";
        else if (err instanceof Anthropic.AuthenticationError)
          msg = "Der Assistent ist derzeit nicht korrekt eingerichtet. Bitte nutze den Check oder buche ein Gespräch.";
        else if (err instanceof Anthropic.APIConnectionError)
          msg = "Verbindungsproblem zum KI-Dienst. Bitte versuche es später erneut.";
        console.error("[chat] Fehler:", err instanceof Error ? err.message : err);
        answer = answer ? `${answer}\n\n${msg}` : msg;
        controller.enqueue(encoder.encode(answer === msg ? msg : `\n\n${msg}`));
      } finally {
        if (answer) {
          await prisma.chatMessage
            .create({ data: { sessionId, role: "assistant", content: answer } })
            .catch(() => undefined);
        }
        controller.close();
      }
    },
  });

  return new Response(stream, {
    headers: {
      "Content-Type": "text/plain; charset=utf-8",
      "Cache-Control": "no-store",
      "X-Content-Type-Options": "nosniff",
    },
  });
}
