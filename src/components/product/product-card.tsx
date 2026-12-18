import Link from "next/link";
import type { ReactNode } from "react";
import { CartStepper } from "@/components/product/cart-stepper";
import { ProductImage } from "@/components/product/product-image";
import { cn } from "@/lib/cn";
import { formatPrice } from "@/lib/format";
import { priceUnitLabel } from "@/lib/quantity";
import type { Product } from "@/types/product";

/**
 * Card de produto (design "Cards de Trufas", no claude.ai).
 *
 * Celular: linha compacta, com a foto pequena à esquerda e o botão "+" redondo.
 * A partir de sm: card vertical com selo na foto, divisória tracejada e o texto
 * da unidade ("por unidade") abaixo do preço.
 *
 * O link do nome cobre o card inteiro (after:inset-0), e o botão de adicionar
 * fica por cima dele (z-10, em CartStepper).
 *
 * O carrinho usa o mesmo card: passa `quantity` (o preço em destaque vira o
 * total do item), o próprio seletor em `stepper` e a lixeira em `corner`
 * (canto do card no celular; canto da foto a partir de sm). Os dois precisam
 * de `relative z-10` para ficar por cima do link.
 */
export type CardProduct = Pick<
  Product,
  "slug" | "name" | "category" | "shortDescription" | "priceInCents" | "badge" | "image"
>;

export function ProductCard({
  product,
  morph = true,
  quantity,
  stepper,
  corner,
}: {
  product: CardProduct;
  morph?: boolean;
  /** Quantidade no carrinho: mostra o total do item e "qtd × preço" embaixo. */
  quantity?: number;
  /** Seletor de quantidade (padrão: CartStepper, que adiciona direto ao carrinho). */
  stepper?: ReactNode;
  /** Botão no canto do card (no carrinho: a lixeira). */
  corner?: ReactNode;
}) {
  return (
    <article data-acumula="card" data-neve={snowModel(product.slug)} className="group @container relative grid h-full grid-cols-[6.5rem_minmax(0,1fr)] grid-rows-[auto_1fr_auto] gap-x-3.5 rounded-[1.125rem] border border-borda bg-white p-2.5 transition duration-300 ease-suave hover:-translate-y-1 hover:border-cacau-200 hover:shadow-xl hover:shadow-cacau-900/10 has-[a:focus-visible]:outline-2 has-[a:focus-visible]:outline-offset-2 has-[a:focus-visible]:outline-dourado sm:grid-cols-1 sm:rounded-[1.25rem]">
      <div className="relative row-span-3 self-start sm:row-span-1">
        <ProductImage
          product={product}
          morph={morph}
          sizes="(min-width: 1024px) 25vw, (min-width: 640px) 50vw, 104px"
          rounded="rounded-xl sm:rounded-[0.875rem]"
          className="[&_img]:transition-transform [&_img]:duration-700 [&_img]:ease-suave group-hover:[&_img]:scale-105"
        />
        {product.badge && (
          <span className="absolute left-2.5 top-2.5 hidden max-w-[calc(100%-1.25rem)] items-center gap-1.5 rounded-full bg-white/95 px-2.5 py-1.5 text-xs font-semibold text-cacau-900 shadow-sm sm:inline-flex">
            <span aria-hidden className={cn("size-2 shrink-0 rounded-full", badgeTone(product.badge))} />
            <span className="truncate">{product.badge}</span>
          </span>
        )}
      </div>

      {corner != null && <div className="absolute right-1 top-1 z-10 sm:right-4.5 sm:top-4.5">{corner}</div>}

      <div className={cn("min-w-0 pt-0.5 sm:px-2 sm:pt-4", corner != null && "pr-10 sm:pr-2")}>
        <h3 className="font-display text-[1.0625rem] font-medium leading-tight text-cacau-950 sm:text-[1.3125rem]">
          <Link
            href={`/produtos/${product.slug}`}
            className="transition-colors after:absolute after:inset-0 after:content-[''] hover:text-cacau-700 focus-visible:outline-none"
          >
            {product.name}
          </Link>
        </h3>
        <p className="mt-1 text-[0.8125rem] leading-snug text-cacau-600 sm:mt-1.5 sm:text-sm sm:leading-relaxed">
          {product.shortDescription}
        </p>
      </div>

      {/* Card estreito (< 18rem: grade de 4 colunas na home, 3 no catálogo): preço em
          cima e botão na largura toda, para nada quebrar de linha nem o card mudar de
          altura quando "Adicionar" vira − qtd +. */}
      <div className="col-start-2 row-start-3 mt-2 flex flex-wrap items-center justify-between gap-2 sm:col-start-auto sm:row-start-auto sm:mx-2 sm:mb-1.5 sm:mt-4 sm:gap-3 sm:border-t sm:border-dashed sm:border-cacau-200 sm:pt-3.5 sm:@max-2xs:flex-col sm:@max-2xs:items-stretch">
        <p className="flex flex-col">
          <span className="text-base font-bold tabular-nums text-cacau-950 sm:text-[1.1875rem]">
            {formatPrice(product.priceInCents * (quantity ?? 1))}
          </span>
          {quantity === undefined ? (
            <span className="hidden text-xs text-cacau-600 sm:block">{priceUnitLabel(product.category)}</span>
          ) : (
            <span className="text-xs tabular-nums text-cacau-600">
              {quantity} × {formatPrice(product.priceInCents)}
            </span>
          )}
        </p>
        {/* Em tela muito estreita o seletor desce para a linha de baixo (à direita). */}
        <div className="ml-auto flex sm:@max-2xs:ml-0">{stepper ?? <CartStepper product={product} />}</div>
      </div>
    </article>
  );
}

/** Cor da bolinha do selo, pelo texto (tokens nota-* em globals.css). */
function badgeTone(badge: string) {
  const text = badge.normalize("NFD").replace(/\p{Diacritic}/gu, "").toLowerCase();
  if (text.includes("branco")) return "bg-nota-branco";
  if (text.includes("leite")) return "bg-nota-leite";
  if (text.includes("cafe")) return "bg-nota-cafe";
  if (/fruta|morango|framboesa|maracuja|laranja|limao|cereja/.test(text)) return "bg-nota-fruta";
  if (/amargo|cacau|intenso/.test(text)) return "bg-nota-amargo";
  return "bg-dourado";
}

/** Modelo da neve acumulada do Natal (1 a 4, globals.css): sempre o mesmo para o mesmo produto. */
function snowModel(slug: string) {
  let hash = 0;
  for (const char of slug) hash = (hash * 31 + char.charCodeAt(0)) | 0;
  return (Math.abs(hash) % 4) + 1;
}
