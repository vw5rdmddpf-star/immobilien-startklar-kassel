/**
 * Legt den ersten Admin-Zugang an (idempotent). Aufruf: npm run db:seed
 * Benötigt ADMIN_EMAIL und ADMIN_PASSWORD (≥ 12 Zeichen) als Umgebungsvariablen.
 */
import bcrypt from "bcryptjs";
import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

async function main() {
  const email = process.env.ADMIN_EMAIL?.toLowerCase();
  const password = process.env.ADMIN_PASSWORD;
  if (!email || !password || password.length < 12) {
    throw new Error("ADMIN_EMAIL und ADMIN_PASSWORD (mind. 12 Zeichen) setzen.");
  }
  const existing = await prisma.user.findUnique({ where: { email } });
  if (existing) {
    console.log(`Admin ${email} existiert bereits – keine Änderung.`);
    return;
  }
  await prisma.user.create({
    data: { email, name: process.env.ADMIN_NAME ?? "Betreiber", role: "ADMIN", mustChangePassword: true, passwordHash: await bcrypt.hash(password, 12) },
  });
  console.log(`Admin ${email} angelegt. Nach dem ersten Login unter „Mein Konto“ ein eigenes Passwort setzen.`);
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(() => prisma.$disconnect());
