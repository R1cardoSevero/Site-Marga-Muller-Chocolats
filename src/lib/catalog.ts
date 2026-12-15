import { cacheLife, cacheTag } from "next/cache";
import { prisma } from "@/lib/prisma";
import { resolveProductImage } from "@/lib/storage";
import type { Category, Product } from "@/types/product";

/*
 * Acesso ao catálogo no banco (Prisma). As páginas só usam estas funções.
 *
 * "use cache" + cacheLife("minutes"): as páginas continuam pré-renderizadas e o
 * banco é consultado no máximo ~1 vez por minuto. Alterações feitas no Supabase
 * aparecem no site em cerca de 1 minuto. Para atualizar na hora (ex.: num painel
 * administrativo), chame revalidateTag(CATALOG_TAG) depois de salvar.
 *
 * O catálogo é pequeno, então buscamos tudo de uma vez e filtramos em memória.
 */

export const CATALOG_TAG = "catalogo";

export async function getCategories(): Promise<Category[]> {
  "use cache";
  cacheLife("minutes");
  cacheTag(CATALOG_TAG);

  return prisma.category.findMany({
    orderBy: [{ position: "asc" }, { name: "asc" }],
    select: { slug: true, name: true, description: true },
  });
}

export async function getProducts(): Promise<Product[]> {
  "use cache";
  cacheLife("minutes");
  cacheTag(CATALOG_TAG);

  const rows = await prisma.product.findMany({
    where: { available: true },
    orderBy: [{ category: { position: "asc" } }, { position: "asc" }, { name: "asc" }],
    select: {
      slug: true,
      name: true,
      shortDescription: true,
      description: true,
      priceInCents: true,
      details: true,
      badge: true,
      image: true,
      featured: true,
      category: { select: { slug: true } },
    },
  });

  return rows.map(({ category, details, badge, image, ...product }) => ({
    ...product,
    category: category.slug,
    details: details ?? undefined,
    badge: badge?.trim() || undefined,
    image: resolveProductImage(image),
  }));
}

export async function getFeaturedProducts() {
  const all = await getProducts();
  return all.filter((product) => product.featured);
}

export async function getProductsByCategory(category: string) {
  const all = await getProducts();
  return all.filter((product) => product.category === category);
}

export async function getProductBySlug(slug: string) {
  const all = await getProducts();
  return all.find((product) => product.slug === slug);
}

export async function getCategory(slug: string) {
  const all = await getCategories();
  return all.find((category) => category.slug === slug);
}
