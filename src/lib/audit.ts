import { Prisma } from "@prisma/client";
import { prisma } from "@/lib/db";

export async function audit(
  actor: string,
  action: string,
  entity: string,
  entityId?: string | null,
  meta?: Prisma.InputJsonValue,
) {
  await prisma.auditLog.create({ data: { actor, action, entity, entityId: entityId ?? null, meta } });
}
