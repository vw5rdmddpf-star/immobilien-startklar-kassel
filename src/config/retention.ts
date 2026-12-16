/** Löschfristen (in Tagen). Mit Datenschutzerklärung und Verarbeitungsverzeichnis abstimmen. */
function days(env: string | undefined, fallback: number) {
  const n = Number(env);
  return Number.isFinite(n) && n > 0 ? n : fallback;
}

export const retention = {
  /** Leads ohne Aktivität (kein Update) werden danach gelöscht, sofern keine Aufbewahrungspflicht greift. */
  leadInactiveDays: days(process.env.RETENTION_LEAD_INACTIVE_DAYS, 365),
  /** Chatverläufe des KI-Assistenten. */
  chatDays: days(process.env.RETENTION_CHAT_DAYS, 30),
  /** Nicht bestätigte Newsletter-Einwilligungen (Double-Opt-in). */
  pendingDoiDays: 14,
  /** Rate-Limit-Zähler. */
  rateLimitDays: 2,
  /** Audit-Log (Nachweis von Löschungen/Widerrufen). */
  auditDays: 3 * 365,
} as const;
