import { PrismaPg } from "@prisma/adapter-pg";
import { PrismaClient } from "@/generated/prisma/client";

/*
 * Cliente do banco (somente no servidor). Usa DATABASE_URL — no Supabase,
 * a conexão "Transaction pooler" (porta 6543), adequada para serverless.
 * Em desenvolvimento, reaproveita a mesma instância entre recarregamentos.
 */

const globalForPrisma = globalThis as unknown as { prisma?: PrismaClient };

function createPrismaClient() {
  const connectionString = process.env.DATABASE_URL;
  if (!connectionString) {
    throw new Error("DATABASE_URL não definida. Preencha o arquivo .env (veja .env.example).");
  }
  return new PrismaClient({ adapter: new PrismaPg({ connectionString }) });
}

export const prisma = globalForPrisma.prisma ?? createPrismaClient();

if (process.env.NODE_ENV !== "production") {
  globalForPrisma.prisma = prisma;
}
