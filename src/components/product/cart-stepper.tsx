"use client";

import { useRef } from "react";
import { addToCart, MAX_QUANTITY, updateQuantity, useCart } from "@/lib/cart-store";
import { flyToCart } from "@/lib/fly-to-cart";
import type { Product } from "@/types/product";

/**
 * Botão de adicionar dos cards. O primeiro toque põe 1 unidade no carrinho e o
 * botão vira um seletor − qtd + ligado ao carrinho; tirar a última unidade
 * remove o item e o botão volta. No celular é só o círculo com "+"; a partir
 * de sm mostra "Adicionar".
 *
 * Fica por cima do link que cobre o card (relative z-10, ver ProductCard). Em
 * card estreito (container < 18rem) ocupa a largura toda.
 */
export function CartStepper({ product }: { product: Pick<Product, "slug" | "name" | "priceInCents"> }) {
  const { items } = useCart();
  const quantity = items.find((item) => item.slug === product.slug)?.quantity ?? 0;

  // Quando o botão vira seletor (ou volta), o foco passa para o controle
  // equivalente: quem usa teclado não perde o lugar.
  const focusNext = useRef<"add" | "plus" | null>(null);
  const focusWhenReady = (target: "add" | "plus") => (element: HTMLButtonElement | null) => {
    if (element && focusNext.current === target) {
      focusNext.current = null;
      element.focus();
    }
  };

  function increase(event: React.MouseEvent<HTMLButtonElement>) {
    flyToCart(event.currentTarget);
    if (quantity === 0) focusNext.current = "plus";
    addToCart({ slug: product.slug, name: product.name, priceInCents: product.priceInCents });
  }

  function decrease() {
    if (quantity === 1) focusNext.current = "add";
    updateQuantity(product.slug, quantity - 1);
  }

  if (quantity === 0) {
    return (
      <button
        ref={focusWhenReady("add")}
        type="button"
        onClick={increase}
        aria-label={`Adicionar ${product.name} ao carrinho`}
        className="relative z-10 inline-flex size-11 shrink-0 items-center justify-center gap-2 rounded-full bg-cacau-900 text-sm font-semibold text-creme transition duration-200 ease-suave hover:bg-cacau-800 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-dourado active:scale-95 sm:w-auto sm:pl-3.5 sm:pr-4.5 sm:@max-2xs:w-full"
      >
        <PlusIcon className="size-4.5 sm:size-4" />
        <span aria-hidden className="hidden sm:inline">
          Adicionar
        </span>
      </button>
    );
  }

  return (
    <div className="relative z-10 inline-flex h-11 shrink-0 animate-brotar items-center rounded-full bg-cacau-100 sm:@max-2xs:w-full sm:@max-2xs:justify-between">
      <button
        type="button"
        onClick={decrease}
        aria-label={`Tirar uma unidade de ${product.name}`}
        className={stepButton("text-cacau-900 hover:bg-cacau-200/70")}
      >
        <svg aria-hidden viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2.2} className="size-4">
          <path strokeLinecap="round" d="M5 12h14" />
        </svg>
      </button>
      <span aria-live="polite" className="min-w-5.5 text-center text-base font-bold tabular-nums text-cacau-950">
        <span className="sr-only">No carrinho: </span>
        {quantity}
      </span>
      <button
        ref={focusWhenReady("plus")}
        type="button"
        onClick={increase}
        disabled={quantity >= MAX_QUANTITY}
        aria-label={`Adicionar mais uma unidade de ${product.name}`}
        className={stepButton("bg-cacau-900 text-creme hover:bg-cacau-800")}
      >
        <PlusIcon className="size-4" />
      </button>
    </div>
  );
}

function stepButton(colors: string) {
  return `inline-flex size-11 items-center justify-center rounded-full transition duration-200 ease-suave focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-dourado active:scale-90 disabled:cursor-not-allowed disabled:opacity-40 ${colors}`;
}

function PlusIcon({ className }: { className: string }) {
  return (
    <svg aria-hidden viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2.2} className={className}>
      <path strokeLinecap="round" d="M12 5v14M5 12h14" />
    </svg>
  );
}
