"use client";

import { useEffect, useId, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { ProductImage } from "@/components/product/product-image";
import { Button } from "@/components/ui/button";
import { QuantityInput } from "@/components/ui/quantity-input";
import { addToCart, MAX_QUANTITY, useCart } from "@/lib/cart-store";
import { cn } from "@/lib/cn";
import { flyToCart } from "@/lib/fly-to-cart";
import { formatPrice } from "@/lib/format";
import { formatUnits, quantityPresets, unitInfo } from "@/lib/quantity";
import { showToast } from "@/lib/toast-store";
import type { Product } from "@/types/product";

/**
 * Botão "Adicionar" dos cards. Abre um modal para escolher a quantidade
 * (atalhos de meia dúzia, dúzia... ou o seletor − / +) antes de ir para o carrinho.
 */
export function QuickAdd({ product }: { product: Product }) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const imageRef = useRef<HTMLDivElement>(null);
  const openWhenMounted = useRef(false);
  const [mounted, setMounted] = useState(false);
  const [quantity, setQuantity] = useState(1);
  const titleId = useId();
  const { items } = useCart();

  const inCart = items.find((item) => item.slug === product.slug)?.quantity ?? 0;
  const available = Math.max(0, MAX_QUANTITY - inCart);
  const selected = Math.min(quantity, Math.max(1, available));
  const unit = unitInfo(product.category);
  const presets = quantityPresets(product.category).filter(
    (preset) => preset.quantity <= available,
  );

  // O <dialog> só entra na página no primeiro clique; depois continua montado
  // para a animação de saída funcionar.
  useEffect(() => {
    if (mounted && openWhenMounted.current) {
      openWhenMounted.current = false;
      dialogRef.current?.showModal();
    }
  }, [mounted]);

  function open() {
    setQuantity(1);
    if (dialogRef.current) {
      dialogRef.current.showModal();
    } else {
      openWhenMounted.current = true;
      setMounted(true);
    }
  }

  function close() {
    dialogRef.current?.close();
  }

  function confirm() {
    if (available === 0) return;
    addToCart(
      { slug: product.slug, name: product.name, priceInCents: product.priceInCents },
      selected,
    );
    flyToCart(imageRef.current);
    showToast({
      title: "Adicionado ao carrinho",
      description: `${selected} × ${product.name}`,
      action: { label: "Ver carrinho", href: "/carrinho" },
    });
    close();
  }

  return (
    <>
      <Button size="sm" onClick={open} aria-haspopup="dialog">
        Adicionar
      </Button>

      {mounted &&
        createPortal(
          <dialog
            ref={dialogRef}
            aria-labelledby={titleId}
            // Clique fora da caixa (no fundo escurecido) fecha o modal.
            onClick={(event) => {
              if (event.target === event.currentTarget) close();
            }}
            className="modal mx-0 mb-0 mt-auto max-h-[90dvh] w-full max-w-none overflow-y-auto rounded-t-3xl border-0 bg-creme p-0 text-cacau-900 shadow-2xl sm:m-auto sm:max-w-md sm:rounded-3xl"
          >
            <div className="p-6 pb-[max(1.5rem,env(safe-area-inset-bottom))] sm:p-7">
              <div aria-hidden className="mx-auto -mt-2 mb-5 h-1 w-10 rounded-full bg-cacau-200 sm:hidden" />

              <div className="flex items-start gap-4">
                <div ref={imageRef} className="w-20 shrink-0 sm:w-24">
                  <ProductImage product={product} sizes="96px" />
                </div>
                <div className="min-w-0 flex-1 pt-1">
                  <h2 id={titleId} className="font-display text-2xl leading-tight text-cacau-950">
                    {product.name}
                  </h2>
                  <p className="mt-1 text-sm text-cacau-600">
                    {formatPrice(product.priceInCents)} cada
                  </p>
                  {product.details && (
                    <p className="mt-0.5 text-xs text-cacau-500">{product.details}</p>
                  )}
                </div>
                <button
                  type="button"
                  onClick={close}
                  aria-label="Fechar"
                  className="-mr-2 -mt-2 flex size-10 shrink-0 items-center justify-center rounded-full text-cacau-600 transition-colors hover:bg-cacau-100 hover:text-cacau-950"
                >
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.8} className="size-5">
                    <path strokeLinecap="round" d="M6 6l12 12M18 6L6 18" />
                  </svg>
                </button>
              </div>

              {available === 0 ? (
                <p className="mt-6 rounded-2xl bg-cacau-100 p-4 text-sm text-cacau-700">
                  Você já tem {formatUnits(product.category, inCart)} no carrinho, o máximo por
                  pedido.
                </p>
              ) : (
                <>
                  <fieldset className="mt-7">
                    <legend className="text-sm font-medium text-cacau-900">{unit.question}</legend>
                    <div className="mt-3 grid grid-cols-4 gap-2">
                      {presets.map((preset) => {
                        const active = preset.quantity === selected;
                        return (
                          <button
                            key={preset.quantity}
                            type="button"
                            aria-pressed={active}
                            onClick={() => setQuantity(preset.quantity)}
                            className={cn(
                              "flex flex-col items-center justify-center rounded-2xl border px-1 py-3 transition duration-200 ease-suave active:scale-95",
                              active
                                ? "border-cacau-900 bg-cacau-900 text-creme shadow-md shadow-cacau-900/20"
                                : "border-borda bg-white text-cacau-900 hover:border-cacau-400",
                            )}
                          >
                            <span className="text-lg font-semibold leading-none tabular-nums">
                              {preset.quantity}
                            </span>
                            {preset.hint && (
                              <span
                                className={cn(
                                  "mt-1.5 text-[11px] leading-none",
                                  active ? "text-cacau-200" : "text-cacau-500",
                                )}
                              >
                                {preset.hint}
                              </span>
                            )}
                          </button>
                        );
                      })}
                    </div>
                  </fieldset>

                  <div className="mt-4 flex items-center justify-between gap-4">
                    <span className="text-sm text-cacau-600">Outra quantidade</span>
                    <QuantityInput
                      value={selected}
                      onChange={setQuantity}
                      max={available}
                      label={`Quantidade de ${product.name}`}
                    />
                  </div>

                  {inCart > 0 && (
                    <p className="mt-3 text-xs text-cacau-500">
                      Você já tem {formatUnits(product.category, inCart)} no carrinho.
                    </p>
                  )}

                  <Button size="lg" onClick={confirm} className="mt-6 w-full">
                    <span className="flex w-full items-center justify-between gap-4">
                      <span>Adicionar {formatUnits(product.category, selected)}</span>
                      <span className="tabular-nums">
                        {formatPrice(product.priceInCents * selected)}
                      </span>
                    </span>
                  </Button>
                </>
              )}
            </div>
          </dialog>,
          document.body,
        )}
    </>
  );
}
