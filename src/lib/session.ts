import { SignJWT, jwtVerify } from "jose";

/** Edge-/Proxy-taugliche Session-Funktionen (keine Node-only-Imports). */
export const SESSION_COOKIE = "isk_session";
export const SESSION_MAX_AGE = 60 * 60 * 8; // 8 Stunden

export type SessionPayload = { sub: string; role: "ADMIN" | "BERATER"; name: string; sv: number };

function key() {
  const s = process.env.SESSION_SECRET;
  if (!s || s.length < 32) throw new Error("SESSION_SECRET fehlt oder ist zu kurz (min. 32 Zeichen).");
  return new TextEncoder().encode(s);
}

export async function signSession(p: SessionPayload): Promise<string> {
  return new SignJWT({ role: p.role, name: p.name, sv: p.sv })
    .setProtectedHeader({ alg: "HS256" })
    .setSubject(p.sub)
    .setIssuedAt()
    .setExpirationTime(`${SESSION_MAX_AGE}s`)
    .setIssuer("immobilien-startklar")
    .sign(key());
}

export async function verifySession(token: string | undefined): Promise<SessionPayload | null> {
  if (!token) return null;
  try {
    const { payload } = await jwtVerify(token, key(), { issuer: "immobilien-startklar", algorithms: ["HS256"] });
    if (typeof payload.sub !== "string") return null;
    const role = payload.role === "ADMIN" ? "ADMIN" : payload.role === "BERATER" ? "BERATER" : null;
    if (!role) return null;
    const sv = typeof payload.sv === "number" ? payload.sv : -1;
    return { sub: payload.sub, role, name: String(payload.name ?? ""), sv };
  } catch {
    return null;
  }
}
