/*
 * Popula o banco com as categorias e produtos de exemplo (prisma/seed-data.ts).
 * Rodar com `pnpm db:seed`. Só cria o que ainda não existe: rodar de novo
 * não sobrescreve preços ou textos editados no banco.
 */
import { PrismaPg } from "@prisma/adapter-pg";
import { PrismaClient } from "../src/generated/prisma/client";
import { categories, products } from "./seed-data";

const connectionString = process.env.DIRECT_URL || process.env.DATABASE_URL;
if (!connectionString) {
  throw new Error("Defina DIRECT_URL (ou DATABASE_URL) no arquivo .env antes de rodar o seed.");
}

const prisma = new PrismaClient({ adapter: new PrismaPg({ connectionString }) });

async function main() {
  for (const [position, category] of categories.entries()) {
    await prisma.category.upsert({
      where: { slug: category.slug },
      update: {},
      create: { ...category, position },
    });
  }

  const positionInCategory = new Map<string, number>();
  for (const { category, ...product } of products) {
    const position = positionInCategory.get(category) ?? 0;
    positionInCategory.set(category, position + 1);

    await prisma.product.upsert({
      where: { slug: product.slug },
      update: {},
      create: { ...product, position, category: { connect: { slug: category } } },
    });
  }

  const [categoryCount, productCount] = await Promise.all([
    prisma.category.count(),
    prisma.product.count(),
  ]);
  console.log(`Seed concluído: ${categoryCount} categorias, ${productCount} produtos no banco.`);
}

main()
  .catch((error) => {
    console.error(error);
    process.exitCode = 1;
  })
  .finally(() => prisma.$disconnect());
