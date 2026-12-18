import { cacheLife, cacheTag } from "next/cache";
import {
  getSeasonDefinition,
  isSeasonSlug,
  type SeasonDefinition,
  type SeasonSlug,
} from "@/config/seasons";
import { getProducts } from "@/lib/catalog";
import { prisma } from "@/lib/prisma";
import { resolveLiveSeason, type LiveSeason } from "@/lib/season-dates";
import type { Product } from "@/types/product";

/*
 * Data comemorativa no ar (Páscoa, Natal...). O site lê só getActiveSeason();
 * o painel (/admin) lê readSeasonsForAdmin(), sem cache.
 *
 * "use cache" + cacheLife("minutes"): as páginas continuam pré-renderizadas. Uma
 * data agendada liga ou desliga sozinha em até ~1 minuto depois do horário; o
 * painel chama updateTag(SEASON_TAG) para mudanças feitas lá aparecerem na hora.
 */

export const SEASON_TAG = "temporada";

/** Data no ar, pronta para o site. */
export interface ActiveSeason {
  definition: SeasonDefinition;
  source: LiveSeason["source"];
  /** Título e texto da seção especial (os do painel ou os padrão da data). */
  title: string;
  description: string;
  /** Produtos da seção especial, na ordem escolhida. Sem produtos, a seção não aparece. */
  products: Product[];
}

async function getLiveSeasonRecord() {
  "use cache";
  cacheLife("minutes");
  cacheTag(SEASON_TAG);

  const [settings, rows] = await Promise.all([
    prisma.storeSettings.findUnique({ where: { id: 1 }, select: { manualSeason: true } }),
    prisma.season.findMany({
      select: {
        slug: true,
        startsAt: true,
        endsAt: true,
        title: true,
        description: true,
        products: { orderBy: { position: "asc" }, select: { product: { select: { slug: true } } } },
      },
    }),
  ]);

  const known = rows.filter((row) => isSeasonSlug(row.slug)) as Array<
    (typeof rows)[number] & { slug: SeasonSlug }
  >;
  const manual = isSeasonSlug(settings?.manualSeason) ? settings.manualSeason : null;
  const live = resolveLiveSeason(manual, known, new Date());
  if (!live) return null;

  const row = known.find((item) => item.slug === live.slug);
  return {
    slug: live.slug,
    source: live.source,
    title: row?.title?.trim() || null,
    description: row?.description?.trim() || null,
    productSlugs: row?.products.map((item) => item.product.slug) ?? [],
  };
}

export async function getActiveSeason(): Promise<ActiveSeason | null> {
  const record = await getLiveSeasonRecord();
  if (!record) return null;

  const definition = getSeasonDefinition(record.slug);
  // Só produtos disponíveis (getProducts já filtra), na ordem do painel.
  const catalog = new Map((await getProducts()).map((product) => [product.slug, product]));
  const products = record.productSlugs.flatMap((slug) => catalog.get(slug) ?? []);

  return {
    definition,
    source: record.source,
    title: record.title ?? definition.section.title,
    description: record.description ?? definition.section.description,
    products,
  };
}

/** Para onde a faixa e o botão do topo levam: a seção especial, ou o catálogo sem ela. */
export function seasonHref(season: ActiveSeason) {
  return season.products.length > 0 ? "/#especial" : "/produtos";
}

/* ── Painel (/admin): sempre do banco, sem cache ───────────────────────── */

export async function readSeasonsForAdmin() {
  const [settings, rows] = await Promise.all([
    prisma.storeSettings.findUnique({ where: { id: 1 }, select: { manualSeason: true } }),
    prisma.season.findMany({
      select: {
        slug: true,
        startsAt: true,
        endsAt: true,
        title: true,
        description: true,
        products: { orderBy: { position: "asc" }, select: { productId: true } },
      },
    }),
  ]);
  const manualSeason = isSeasonSlug(settings?.manualSeason) ? settings.manualSeason : null;
  const bySlug = new Map(
    rows.flatMap((row) =>
      isSeasonSlug(row.slug)
        ? [
            [
              row.slug,
              {
                slug: row.slug,
                startsAt: row.startsAt,
                endsAt: row.endsAt,
                title: row.title ?? "",
                description: row.description ?? "",
                productIds: row.products.map((item) => item.productId),
              },
            ] as const,
          ]
        : [],
    ),
  );
  return { manualSeason, bySlug };
}

export type AdminSeasonRow = NonNullable<
  ReturnType<Awaited<ReturnType<typeof readSeasonsForAdmin>>["bySlug"]["get"]>
>;

/** Todos os produtos (inclusive indisponíveis) para escolher na seção especial. */
export async function readProductsForAdmin() {
  return prisma.product.findMany({
    orderBy: [{ category: { position: "asc" } }, { position: "asc" }, { name: "asc" }],
    select: { id: true, slug: true, name: true, available: true, category: { select: { name: true } } },
  });
}
