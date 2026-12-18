/*
 * Textos de quantidade e unidade por categoria, usados nos cards e nos
 * títulos de categoria do catálogo.
 */

/** Categorias vendidas por sabor (as demais contam "opções"). */
const FLAVOR_CATEGORIES = new Set(["trufas", "docinhos"]);

/** Trufas e docinhos são vendidos por cento (cardápio da Marga); o resto, por unidade. */
const PRICE_UNITS: Record<string, string> = {
  trufas: "o cento",
  docinhos: "o cento",
};

/** Texto abaixo do preço no card: "o cento" ou "por unidade". */
export function priceUnitLabel(category: string) {
  return Object.hasOwn(PRICE_UNITS, category) ? PRICE_UNITS[category] : "por unidade";
}

/** "4 sabores" (trufas, docinhos) ou "2 opções" (demais categorias). */
export function formatVariety(category: string, count: number) {
  const [one, many] = FLAVOR_CATEGORIES.has(category) ? ["sabor", "sabores"] : ["opção", "opções"];
  return `${count} ${count === 1 ? one : many}`;
}
