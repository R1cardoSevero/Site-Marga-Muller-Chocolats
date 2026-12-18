"use client";

import { useRef } from "react";
import { type CardProduct, ProductCard } from "@/components/product/product-card";
import { OrderForm } from "@/components/cart/order-form";
import { Button, ButtonLink } from "@/components/ui/button";
import { QuantityInput } from "@/components/ui/quantity-input";
import {
  clearCart,
  MAX_QUANTITY,
  removeFromCart,
  updateQuantity,
  useCart,
  useHydrated,
} from "@/lib/cart-store";
import { siteConfig } from "@/config/site";
import { formatPrice } from "@/lib/format";

/** Dados do catálogo por slug, para montar o card de cada item. */
export type CartCatalog = Record<string, CardProduct>;

/**
 * Itens do carrinho no mesmo card da tela de produtos (ProductCard): no celular
 * a linha compacta, a partir de sm o card vertical em duas colunas. O total do
 * item fica à esquerda e o seletor à direita; a lixeira fica no canto.
 */
export function CartView({ catalog }: { catalog: CartCatalog }) {
  const hydrated = useHydrated();
  const { items, count, subtotalInCents } = useCart();

  // Depois de remover, o foco vai para a lixeira do item vizinho (ou para "Ver
  // produtos" quando o carrinho esvazia): quem usa teclado não perde o lugar.
  const focusAfterRemove = useRef<string | null>(null);
  const focusWhenReady = (key: string) => (element: HTMLElement | null) => {
    if (element && focusAfterRemove.current === key) {
      focusAfterRemove.current = null;
      element.focus();
    }
  };

  function remove(index: number) {
    const neighbor = items[index + 1] ?? items[index - 1];
    focusAfterRemove.current = neighbor ? neighbor.slug : "vazio";
    removeFromCart(items[index].slug);
  }

  if (!hydrated) {
    return <div className="h-48 animate-pulse rounded-[1.25rem] bg-cacau-100" aria-hidden />;
  }

  if (items.length === 0) {
    return (
      <div className="animate-surgir rounded-[1.25rem] border border-borda bg-white px-6 py-16 text-center">
        <p className="font-display text-2xl text-cacau-950">Seu carrinho está vazio</p>
        <p className="mt-2 text-cacau-600">Que tal escolher algumas trufas?</p>
        <ButtonLink ref={focusWhenReady("vazio")} href="/produtos" className="mt-6">
          Ver produtos
        </ButtonLink>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 gap-10 lg:grid-cols-[minmax(0,1fr)_340px]">
      <section aria-labelledby="itens-do-carrinho">
        <h2 id="itens-do-carrinho" className="sr-only">
          Itens do carrinho
        </h2>

        <ul className="grid grid-cols-1 gap-3 sm:grid-cols-2 sm:gap-6">
          {items.map((item, index) => {
            // Nome e preço vêm do carrinho (o mesmo preço do subtotal); foto,
            // selo e descrição vêm do catálogo.
            const product: CardProduct = {
              ...(catalog[item.slug] ?? { category: "", shortDescription: "" }),
              slug: item.slug,
              name: item.name,
              priceInCents: item.priceInCents,
            };
            return (
              <li
                key={item.slug}
                className="animate-surgir"
                style={{ animationDelay: `${Math.min(index, 8) * 60}ms` }}
              >
                <ProductCard
                  product={product}
                  morph={false}
                  quantity={item.quantity}
                  stepper={
                    <QuantityInput
                      value={item.quantity}
                      onChange={(quantity) => updateQuantity(item.slug, quantity)}
                      max={MAX_QUANTITY}
                      label={`Quantidade de ${item.name}`}
                      className="relative z-10 shrink-0"
                    />
                  }
                  corner={
                    <button
                      ref={focusWhenReady(item.slug)}
                      type="button"
                      onClick={() => remove(index)}
                      aria-label={`Remover ${item.name} do carrinho`}
                      className="flex size-11 items-center justify-center rounded-full text-cacau-500 transition duration-200 ease-suave hover:bg-cacau-100 hover:text-cacau-900 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-dourado active:scale-90 sm:size-9 sm:bg-white/95 sm:text-cacau-900 sm:shadow-sm sm:hover:bg-white"
                    >
                      <TrashIcon className="size-5 sm:size-[1.125rem]" />
                    </button>
                  }
                />
              </li>
            );
          })}
        </ul>

        <button
          type="button"
          onClick={() => {
            focusAfterRemove.current = "vazio";
            clearCart();
          }}
          className="mt-4 inline-flex items-center gap-2 rounded-full px-1 py-1.5 text-sm text-cacau-600 transition-colors hover:text-cacau-950 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-dourado"
        >
          <TrashIcon className="size-4" />
          Esvaziar carrinho
        </button>
      </section>

      {/* Sem sticky: com a ficha do pedido, o resumo passa da altura da tela. */}
      <aside className="h-fit animate-surgir rounded-[1.25rem] border border-borda bg-white p-6 [animation-delay:120ms]">
        <h2 className="font-display text-xl text-cacau-950">Resumo</h2>
        <dl className="mt-4 space-y-2 text-sm">
          <div className="flex justify-between">
            <dt className="text-cacau-600">
              {count} {count === 1 ? "item" : "itens"}
            </dt>
            <dd className="font-semibold">{formatPrice(subtotalInCents)}</dd>
          </div>
          <div className="flex justify-between text-cacau-600">
            <dt>Entrega ou retirada</dt>
            <dd>Combinada com você</dd>
          </div>
        </dl>
        <div className="mt-4 flex justify-between border-t border-dashed border-cacau-200 pt-4">
          <span className="font-semibold">Subtotal</span>
          <span className="font-semibold">{formatPrice(subtotalInCents)}</span>
        </div>
        {/* O pedido vai pelo WhatsApp de quem vende; sem número configurado, fica desativado. */}
        {siteConfig.contact.whatsapp ? (
          <OrderForm items={items} phone={siteConfig.contact.whatsapp} />
        ) : (
          <Button className="mt-6 w-full" size="lg" disabled>
            Finalizar pedido (em breve)
          </Button>
        )}
      </aside>
    </div>
  );
}

function TrashIcon({ className }: { className: string }) {
  return (
    <svg
      aria-hidden
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.8}
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
    >
      <path d="M4 7h16M10 11v6M14 11v6" />
      <path d="M6 7l1 12a2 2 0 0 0 2 2h6a2 2 0 0 0 2-2l1-12" />
      <path d="M9 7V5a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v2" />
    </svg>
  );
}
