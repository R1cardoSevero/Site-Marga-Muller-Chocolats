/*
 * Textos de quantidade e unidade por categoria, usados nos cards e nos
 * títulos de categoria do catálogo.
 */

/** Categorias vendidas por sabor (as demais contam "opções"). */
const FLAVOR_CATEGORIES = new Set(["trufas", "bombons"]);

const PRICE_UNITS: Record<string, string> = {
  barras: "por barra",
  presentes: "por caixa",
};

/** Texto abaixo do preço no card: "por unidade", "por barra", "por caixa". */
export function priceUnitLabel(category: string) {
  return Object.hasOwn(PRICE_UNITS, category) ? PRICE_UNITS[category] : "por unidade";
}

/** "4 sabores" (trufas, bombons) ou "2 opções" (demais categorias). */
export function formatVariety(category: string, count: number) {
  const [one, many] = FLAVOR_CATEGORIES.has(category) ? ["sabor", "sabores"] : ["opção", "opções"];
  return `${count} ${count === 1 ? one : many}`;
}
