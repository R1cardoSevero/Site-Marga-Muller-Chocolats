const currencyFormatter = new Intl.NumberFormat("pt-BR", {
  style: "currency",
  currency: "BRL",
});

/** Formata um valor em centavos como moeda brasileira (650 → "R$ 6,50"). */
export function formatPrice(priceInCents: number) {
  return currencyFormatter.format(priceInCents / 100);
}
