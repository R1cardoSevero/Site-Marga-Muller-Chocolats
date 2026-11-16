import { config } from "dotenv";
import { defineConfig } from "prisma/config";

// O Prisma CLI não lê o .env sozinho; o Next.js lê o mesmo arquivo automaticamente.
config({ quiet: true });

export default defineConfig({
  schema: "prisma/schema.prisma",
  migrations: {
    path: "prisma/migrations",
    seed: "tsx prisma/seed.ts",
  },
  datasource: {
    // Migrations usam a conexão direta (Session pooler do Supabase), não a do site.
    // `||` (e não `??`) para ignorar variáveis presentes mas vazias no .env.
    url: process.env.DIRECT_URL || process.env.DATABASE_URL,
  },
});
