-- AlterEnum
ALTER TYPE "ContactChannel" ADD VALUE 'WHATSAPP';

-- AlterTable
ALTER TABLE "Lead" ALTER COLUMN "email" DROP NOT NULL;
