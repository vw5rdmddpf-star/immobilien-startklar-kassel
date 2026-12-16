import { z } from "zod";
import { checkSchema } from "@/lib/check";

const optStr = (max: number) =>
  z
    .string()
    .trim()
    .max(max)
    .optional()
    .transform((v) => (v ? v : undefined));

export const leadSchema = z.object({
  firstName: z.string().trim().min(1, "Bitte gib deinen Vornamen an.").max(60),
  email: z.email("Bitte gib eine gültige E-Mail-Adresse an.").max(160),
  phone: z
    .string()
    .trim()
    .max(40)
    .regex(/^[+0-9 ()/-]*$/, "Bitte nur Ziffern, Leerzeichen und + ( ) / -")
    .optional()
    .transform((v) => (v ? v : undefined)),
  preferredChannel: z.enum(["EMAIL", "TELEFON", "VIDEO"]),
  preferredTime: z.string().trim().min(1, "Bitte wähle eine bevorzugte Gesprächszeit.").max(80),
  message: optStr(1500),
  consents: z.object({
    KONTAKTAUFNAHME: z.literal(true, { error: "Diese Einwilligung ist für die Anfrage erforderlich." }),
    CHECK_DATEN: z.boolean().default(false),
    NEWSLETTER: z.boolean().default(false),
  }),
  check: checkSchema.optional(),
  appointment: z
    .object({
      type: z.enum(["VIDEO", "TELEFON", "PERSOENLICH"]),
      wish: z.string().trim().min(1).max(200),
    })
    .optional(),
  source: z.string().trim().max(40).regex(/^[a-z0-9:_-]+$/i).default("kontakt"),
  utm: z
    .object({ source: optStr(80), medium: optStr(80), campaign: optStr(120) })
    .partial()
    .optional(),
  // Spam-Schutz
  website: z.string().max(200).optional(), // Honeypot – muss leer bleiben
  startedAt: z.number().int().optional(),
});

export type LeadInput = z.infer<typeof leadSchema>;

export const MIN_FILL_MS = 3000;

export function isLikelySpam(input: Pick<LeadInput, "website" | "startedAt">, now = Date.now()) {
  if (input.website && input.website.trim() !== "") return true;
  if (input.startedAt && now - input.startedAt < MIN_FILL_MS) return true;
  return false;
}

