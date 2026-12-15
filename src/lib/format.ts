const currencyFormatter = new Intl.NumberFormat("pt-BR", {
  style: "currency",
  currency: "BRL",
});

/** Formata um valor em centavos como moeda brasileira (650 → "R$ 6,50"). */
export function formatPrice(priceInCents: number) {
  return currencyFormatter.format(priceInCents / 100);
}

const wholeCurrencyFormatter = new Intl.NumberFormat("pt-BR", {
  style: "currency",
  currency: "BRL",
  maximumFractionDigits: 0,
});

/** Reais inteiros, sem centavos (usado nos filtros de preço: 10 → "R$ 10"). */
export function formatWholeReais(reais: number) {
  return wholeCurrencyFormatter.format(reais);
}
