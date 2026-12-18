import type { Product } from "@/types/product";

/*
 * Filtros e ordenação do catálogo (/produtos). Funções puras, sem React.
 *
 * Os filtros ficam na URL para o link poder ser compartilhado e o "voltar"
 * funcionar, ex.: /produtos?categoria=trufas,docinhos&min=100&max=250&ordem=menor-preco
 *
 *   busca      texto no nome ou na descrição curta (sem diferenciar acentos)
 *   categoria  slugs separados por vírgula
 *   min / max  faixa de preço em reais inteiros
 *   destaques  "1" = só as escolhas da Marga (campo `featured`)
 *   ordem      ver SORT_OPTIONS (padrão: recomendados, agrupado por categoria)
 */

export const SORT_OPTIONS = [
  { value: "recomendados", label: "Recomendados" },
  { value: "menor-preco", label: "Menor preço" },
  { value: "maior-preco", label: "Maior preço" },
  { value: "a-z", label: "Nome (A–Z)" },
  { value: "z-a", label: "Nome (Z–A)" },
] as const;

export type SortKey = (typeof SORT_OPTIONS)[number]["value"];

export interface CatalogFilters {
  busca: string;
  categorias: string[];
  /** Reais inteiros; null = sem limite. */
  precoMin: number | null;
  precoMax: number | null;
  destaques: boolean;
  ordem: SortKey;
}

export const DEFAULT_FILTERS: CatalogFilters = {
  busca: "",
  categorias: [],
  precoMin: null,
  precoMax: null,
  destaques: false,
  ordem: "recomendados",
};

/** Menor e maior preço do catálogo, em reais inteiros (limites do controle de preço). */
export interface PriceBounds {
  min: number;
  max: number;
}

export function priceBounds(products: Product[]): PriceBounds {
  if (products.length === 0) return { min: 0, max: 0 };
  const prices = products.map((product) => product.priceInCents);
  return {
    min: Math.floor(Math.min(...prices) / 100),
    max: Math.ceil(Math.max(...prices) / 100),
  };
}

function toInteger(value: string | null): number | null {
  if (!value) return null;
  const number = Number(value);
  return Number.isFinite(number) ? Math.round(number) : null;
}

/** Lê os filtros da URL, ignorando valores inválidos e limites iguais aos do catálogo. */
export function parseFilters(
  params: { get(name: string): string | null },
  categorySlugs: string[],
  bounds: PriceBounds,
): CatalogFilters {
  const categorias = (params.get("categoria") ?? "")
    .split(",")
    .map((slug) => slug.trim())
    .filter((slug, index, all) => categorySlugs.includes(slug) && all.indexOf(slug) === index);

  let precoMin = toInteger(params.get("min"));
  let precoMax = toInteger(params.get("max"));
  if (precoMin !== null && precoMax !== null && precoMin > precoMax) {
    [precoMin, precoMax] = [precoMax, precoMin];
  }
  if (precoMin !== null && precoMin <= bounds.min) precoMin = null;
  if (precoMax !== null && precoMax >= bounds.max) precoMax = null;

  const ordem = params.get("ordem");

  return {
    busca: (params.get("busca") ?? "").trim().slice(0, 80),
    categorias,
    precoMin,
    precoMax,
    destaques: params.get("destaques") === "1",
    ordem: SORT_OPTIONS.some((option) => option.value === ordem)
      ? (ordem as SortKey)
      : "recomendados",
  };
}

/** Monta a query string (sem "?"), omitindo o que está no padrão. */
export function filtersToSearch(filters: CatalogFilters): string {
  const params = new URLSearchParams();
  const busca = filters.busca.trim();
  if (busca) params.set("busca", busca);
  if (filters.categorias.length) params.set("categoria", filters.categorias.join(","));
  if (filters.precoMin !== null) params.set("min", String(filters.precoMin));
  if (filters.precoMax !== null) params.set("max", String(filters.precoMax));
  if (filters.destaques) params.set("destaques", "1");
  if (filters.ordem !== "recomendados") params.set("ordem", filters.ordem);
  // Vírgulas legíveis na URL (?categoria=trufas,docinhos).
  return params.toString().replaceAll("%2C", ",");
}

/** Quantos filtros estão ativos (a ordenação não conta). */
export function countActiveFilters(filters: CatalogFilters): number {
  return (
    (filters.busca.trim() ? 1 : 0) +
    filters.categorias.length +
    (filters.precoMin !== null || filters.precoMax !== null ? 1 : 0) +
    (filters.destaques ? 1 : 0)
  );
}

/** Texto sem acentos e em minúsculas, para a busca ("maracuja" acha "Maracujá"). */
function normalize(text: string) {
  return text.normalize("NFD").replace(/\p{Diacritic}/gu, "").toLowerCase();
}

/** Aplica tudo menos a categoria (usado também para contar produtos por categoria). */
function matchesExceptCategory(product: Product, filters: CatalogFilters, terms: string[]) {
  if (filters.destaques && !product.featured) return false;
  if (filters.precoMin !== null && product.priceInCents < filters.precoMin * 100) return false;
  if (filters.precoMax !== null && product.priceInCents > filters.precoMax * 100) return false;
  if (terms.length) {
    const text = normalize(`${product.name} ${product.shortDescription}`);
    if (!terms.every((term) => text.includes(term))) return false;
  }
  return true;
}

const collator = new Intl.Collator("pt-BR");

/**
 * Filtra e ordena. `products` deve vir na ordem do catálogo (getProducts), que
 * é a ordem "recomendados".
 */
export function applyFilters(products: Product[], filters: CatalogFilters): Product[] {
  const terms = normalize(filters.busca).split(/\s+/).filter(Boolean);
  const result = products.filter(
    (product) =>
      (filters.categorias.length === 0 || filters.categorias.includes(product.category)) &&
      matchesExceptCategory(product, filters, terms),
  );

  switch (filters.ordem) {
    case "menor-preco":
      return result.sort((a, b) => a.priceInCents - b.priceInCents);
    case "maior-preco":
      return result.sort((a, b) => b.priceInCents - a.priceInCents);
    case "a-z":
      return result.sort((a, b) => collator.compare(a.name, b.name));
    case "z-a":
      return result.sort((a, b) => collator.compare(b.name, a.name));
    default:
      return result;
  }
}

/** Quantos produtos cada categoria teria com os demais filtros aplicados. */
export function countByCategory(products: Product[], filters: CatalogFilters) {
  const terms = normalize(filters.busca).split(/\s+/).filter(Boolean);
  const counts: Record<string, number> = {};
  for (const product of products) {
    if (matchesExceptCategory(product, filters, terms)) {
      counts[product.category] = (counts[product.category] ?? 0) + 1;
    }
  }
  return counts;
}
