"use client";

import Link from "next/link";
import { Button, ButtonLink } from "@/components/ui/button";
import { QuantityInput } from "@/components/ui/quantity-input";
import {
  clearCart,
  removeFromCart,
  updateQuantity,
  useCart,
  useHydrated,
} from "@/lib/cart-store";
import { formatPrice } from "@/lib/format";

export function CartView() {
  const hydrated = useHydrated();
  const { items, count, subtotalInCents } = useCart();

  if (!hydrated) {
    return <div className="h-48 animate-pulse rounded-2xl bg-cacau-100" aria-hidden />;
  }

  if (items.length === 0) {
    return (
      <div className="animate-surgir rounded-2xl border border-borda bg-white px-6 py-16 text-center">
        <p className="font-display text-2xl text-cacau-950">Seu carrinho está vazio</p>
        <p className="mt-2 text-cacau-600">Que tal escolher algumas trufas?</p>
        <ButtonLink href="/produtos" className="mt-6">
          Ver produtos
        </ButtonLink>
      </div>
    );
  }

  return (
    <div className="grid gap-10 lg:grid-cols-[1fr_340px]">
      <section aria-label="Itens do carrinho">
        <ul className="divide-y divide-borda rounded-2xl border border-borda bg-white">
          {items.map((item, index) => (
            <li
              key={item.slug}
              className="flex animate-surgir flex-wrap items-center justify-between gap-4 p-5"
              style={{ animationDelay: `${Math.min(index, 8) * 60}ms` }}
            >
              <div className="min-w-40 flex-1">
                <Link
                  href={`/produtos/${item.slug}`}
                  className="font-display text-lg text-cacau-950 hover:underline"
                >
                  {item.name}
                </Link>
                <p className="text-sm text-cacau-600">{formatPrice(item.priceInCents)} cada</p>
              </div>

              <QuantityInput
                value={item.quantity}
                onChange={(quantity) => updateQuantity(item.slug, quantity)}
                label={`Quantidade de ${item.name}`}
              />

              <div className="flex w-28 flex-col items-end gap-1">
                <span className="font-semibold text-cacau-900">
                  {formatPrice(item.priceInCents * item.quantity)}
                </span>
                <button
                  type="button"
                  onClick={() => removeFromCart(item.slug)}
                  className="text-xs text-cacau-500 underline-offset-2 hover:text-cacau-900 hover:underline"
                >
                  Remover
                </button>
              </div>
            </li>
          ))}
        </ul>

        <button
          type="button"
          onClick={clearCart}
          className="mt-4 text-sm text-cacau-500 underline-offset-2 hover:text-cacau-900 hover:underline"
        >
          Esvaziar carrinho
        </button>
      </section>

      <aside className="h-fit animate-surgir rounded-2xl border border-borda bg-white p-6 [animation-delay:120ms]">
        <h2 className="font-display text-xl text-cacau-950">Resumo</h2>
        <dl className="mt-4 space-y-2 text-sm">
          <div className="flex justify-between">
            <dt className="text-cacau-600">
              {count} {count === 1 ? "item" : "itens"}
            </dt>
            <dd className="font-semibold">{formatPrice(subtotalInCents)}</dd>
          </div>
          <div className="flex justify-between text-cacau-600">
            <dt>Entrega</dt>
            <dd>Calculada na finalização</dd>
          </div>
        </dl>
        <div className="mt-4 flex justify-between border-t border-borda pt-4">
          <span className="font-semibold">Subtotal</span>
          <span className="font-semibold">{formatPrice(subtotalInCents)}</span>
        </div>
        {/* TODO: integrar a finalização (pagamento online, WhatsApp etc.). */}
        <Button className="mt-6 w-full" size="lg" disabled>
          Finalizar pedido (em breve)
        </Button>
      </aside>
    </div>
  );
}
