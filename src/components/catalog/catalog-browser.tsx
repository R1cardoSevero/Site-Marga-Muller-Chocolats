"use client";

import { useSearchParams } from "next/navigation";
import { useId, useRef } from "react";
import { FilterPanel } from "@/components/catalog/filter-panel";
import { Reveal } from "@/components/motion/reveal";
import { ProductCard } from "@/components/product/product-card";
import { Button } from "@/components/ui/button";
import {
  applyFilters,
  countActiveFilters,
  countByCategory,
  DEFAULT_FILTERS,
  filtersToSearch,
  parseFilters,
  priceBounds,
  SORT_OPTIONS,
  type CatalogFilters,
  type PriceBounds,
  type SortKey,
} from "@/lib/catalog-filters";
import { formatPrice, formatWholeReais } from "@/lib/format";
import { formatVariety } from "@/lib/quantity";
import type { Category, Product } from "@/types/product";

/*
 * Catálogo com filtros (/produtos). Os filtros ficam na URL (src/lib/catalog-filters.ts)
 * e são aplicados no navegador: o catálogo inteiro já vem na página.
 *
 * Computador: filtros numa coluna fixa à esquerda e ordenação acima dos produtos.
 * Celular/tablet: botão "Filtrar e ordenar" que abre um modal (sobe do rodapé).
 *
 * `useSearchParams` faz esta parte ser montada no navegador; o page.tsx usa
 * <CatalogFallback> (catálogo completo, sem filtros) no HTML pré-renderizado.
 */

interface CatalogProps {
  products: Product[];
  categories: Category[];
}

const CLEARED: Partial<CatalogFilters> = {
  busca: "",
  categorias: [],
  precoMin: null,
  precoMax: null,
  destaques: false,
};

export function CatalogBrowser({ products, categories }: CatalogProps) {
  const searchParams = useSearchParams();
  const bounds = priceBounds(products);
  const slugs = categories.map((category) => category.slug);
  const filters = parseFilters(searchParams, slugs, bounds);

  function update(changes: Partial<CatalogFilters>) {
    // Lê a URL na hora (e não `filters`): mudanças com atraso (busca, preço)
    // não desfazem outras feitas nesse meio-tempo.
    const current = parseFilters(new URLSearchParams(window.location.search), slugs, bounds);
    const search = filtersToSearch({ ...current, ...changes });
    // replaceState: filtrar não enche o histórico do "voltar". O Next atualiza o useSearchParams.
    window.history.replaceState(null, "", `${window.location.pathname}${search ? `?${search}` : ""}`);
  }

  return (
    <CatalogView
      products={products}
      categories={categories}
      bounds={bounds}
      filters={filters}
      onChange={update}
    />
  );
}

/** Catálogo completo, sem filtros aplicados: HTML pré-renderizado antes do JavaScript. */
export function CatalogFallback({ products, categories }: CatalogProps) {
  return (
    <CatalogView
      products={products}
      categories={categories}
      bounds={priceBounds(products)}
      filters={DEFAULT_FILTERS}
      onChange={() => {}}
    />
  );
}

function CatalogView({
  products,
  categories,
  bounds,
  filters,
  onChange,
}: CatalogProps & {
  bounds: PriceBounds;
  filters: CatalogFilters;
  onChange: (changes: Partial<CatalogFilters>) => void;
}) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const resultsRef = useRef<HTMLDivElement>(null);
  const titleId = useId();

  const results = applyFilters(products, filters);
  const counts = countByCategory(products, filters);
  const active = countActiveFilters(filters);
  const total = `${results.length} ${results.length === 1 ? "produto" : "produtos"}`;
  const clear = () => onChange(CLEARED);

  function showResults() {
    dialogRef.current?.close();
    // Se a lista ficou acima da tela (rolou e filtrou), volta para o começo dela.
    const results = resultsRef.current;
    if (results && results.getBoundingClientRect().top < 0) results.scrollIntoView({ block: "start" });
  }

  const panelProps = { filters, categories, counts, bounds, onChange };

  return (
    <div className="lg:grid lg:grid-cols-[15rem_minmax(0,1fr)] lg:gap-12">
      {/* Computador: filtros sempre à mão, acompanhando a rolagem */}
      <aside aria-label="Filtros" className="hidden animate-surgir [animation-delay:240ms] lg:block">
        <div className="sticky top-28 -mx-2 max-h-[calc(100dvh-8rem)] overflow-y-auto overscroll-contain px-2 pb-8">
          <div className="mb-6 flex items-baseline justify-between gap-4">
            <h2 className="font-display text-xl text-cacau-950">Filtros</h2>
            {active > 0 && (
              <button
                type="button"
                onClick={clear}
                className="text-sm text-cacau-600 underline-offset-4 transition-colors hover:text-cacau-950 hover:underline"
              >
                Limpar
              </button>
            )}
          </div>
          <FilterPanel {...panelProps} />
        </div>
      </aside>

      <div ref={resultsRef} className="scroll-mt-16 sm:scroll-mt-20 lg:scroll-mt-28">
        {/* Barra: botão de filtros (celular) ou ordenação (computador) + total */}
        <div className="sticky top-16 z-30 -mx-4 flex animate-surgir items-center justify-between gap-3 bg-creme/95 px-4 py-3 backdrop-blur [animation-delay:240ms] sm:top-20 sm:-mx-6 sm:px-6 lg:static lg:mx-0 lg:bg-transparent lg:p-0 lg:backdrop-blur-none">
          <Button
            variant="outline"
            size="sm"
            onClick={() => dialogRef.current?.showModal()}
            aria-haspopup="dialog"
            className="h-10 lg:hidden"
          >
            <FilterIcon />
            Filtrar e ordenar
            {active > 0 && (
              <span className="flex size-5 items-center justify-center rounded-full bg-dourado text-[11px] font-semibold text-cacau-950">
                {active}
                <span className="sr-only"> {active === 1 ? "filtro ativo" : "filtros ativos"}</span>
              </span>
            )}
          </Button>

          <p aria-live="polite" className="text-sm text-cacau-600">
            {total}
          </p>

          <label className="hidden items-center gap-3 text-sm text-cacau-600 lg:flex">
            Ordenar por
            <span className="relative">
              <select
                value={filters.ordem}
                onChange={(event) => onChange({ ordem: event.target.value as SortKey })}
                className="h-10 cursor-pointer appearance-none rounded-full border border-borda bg-white pl-4 pr-10 text-sm text-cacau-900 transition-colors hover:border-cacau-400 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-dourado"
              >
                {SORT_OPTIONS.map((option) => (
                  <option key={option.value} value={option.value}>
                    {option.label}
                  </option>
                ))}
              </select>
              <svg
                aria-hidden
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth={1.8}
                className="pointer-events-none absolute right-3.5 top-1/2 size-4 -translate-y-1/2 text-cacau-500"
              >
                <path strokeLinecap="round" strokeLinejoin="round" d="M6 9l6 6 6-6" />
              </svg>
            </span>
          </label>
        </div>

        {/* Filtros ativos, removíveis um a um */}
        {active > 0 && (
          <div className="mt-3 flex flex-wrap items-center gap-2 lg:mt-5">
            {filters.busca && (
              <FilterChip label={`“${filters.busca}”`} onRemove={() => onChange({ busca: "" })} />
            )}
            {filters.categorias.map((slug) => (
              <FilterChip
                key={slug}
                label={categories.find((category) => category.slug === slug)?.name ?? slug}
                onRemove={() =>
                  onChange({ categorias: filters.categorias.filter((item) => item !== slug) })
                }
              />
            ))}
            {(filters.precoMin !== null || filters.precoMax !== null) && (
              <FilterChip
                label={`${formatWholeReais(filters.precoMin ?? bounds.min)} – ${formatWholeReais(filters.precoMax ?? bounds.max)}`}
                onRemove={() => onChange({ precoMin: null, precoMax: null })}
              />
            )}
            {filters.destaques && (
              <FilterChip label="Escolhas da Marga" onRemove={() => onChange({ destaques: false })} />
            )}
            <button
              type="button"
              onClick={clear}
              className="px-2 py-1.5 text-sm text-cacau-600 underline-offset-4 transition-colors hover:text-cacau-950 hover:underline"
            >
              Limpar tudo
            </button>
          </div>
        )}

        <div className="mt-8">
          {results.length === 0 ? (
            <div className="rounded-3xl border border-dashed border-cacau-200 bg-white/60 px-6 py-16 text-center">
              <p className="font-display text-2xl text-cacau-950">Nenhum produto encontrado</p>
              <p className="mt-2 text-sm text-cacau-600">
                Tente mudar os filtros ou veja o catálogo completo.
              </p>
              <Button className="mt-6" onClick={clear}>
                Limpar filtros
              </Button>
            </div>
          ) : (
            <ResultsGrid
              products={results}
              categories={filters.ordem === "recomendados" ? categories : null}
            />
          )}
        </div>
      </div>

      {/* Celular/tablet: filtros num modal */}
      <dialog
        ref={dialogRef}
        aria-labelledby={titleId}
        // Clique fora da caixa (no fundo escurecido) fecha o modal.
        onClick={(event) => {
          if (event.target === event.currentTarget) dialogRef.current?.close();
        }}
        className="modal mx-0 mb-0 mt-auto max-h-[90dvh] w-full max-w-none overflow-hidden rounded-t-3xl border-0 bg-creme p-0 text-cacau-900 shadow-2xl sm:m-auto sm:max-w-md sm:rounded-3xl"
      >
        <div className="flex max-h-[90dvh] flex-col">
          <div className="px-6 pt-4 sm:pt-6">
            <div aria-hidden className="mx-auto mb-4 h-1 w-10 rounded-full bg-cacau-200 sm:hidden" />
            <div className="flex items-center justify-between gap-4">
              <h2 id={titleId} className="font-display text-2xl text-cacau-950">
                Filtrar e ordenar
              </h2>
              <button
                type="button"
                onClick={() => dialogRef.current?.close()}
                aria-label="Fechar"
                className="-mr-2 flex size-10 shrink-0 items-center justify-center rounded-full text-cacau-600 transition-colors hover:bg-cacau-100 hover:text-cacau-950"
              >
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.8} className="size-5">
                  <path strokeLinecap="round" d="M6 6l12 12M18 6L6 18" />
                </svg>
              </button>
            </div>
          </div>

          <div className="min-h-0 flex-1 overflow-y-auto overscroll-contain px-6 py-6">
            <FilterPanel {...panelProps} showSort />
          </div>

          <div className="flex items-center gap-3 border-t border-borda px-6 pb-[max(1rem,env(safe-area-inset-bottom))] pt-4">
            <Button variant="ghost" onClick={clear} disabled={active === 0}>
              Limpar
            </Button>
            <Button size="lg" onClick={showResults} className="flex-1">
              {results.length === 0 ? "Nenhum produto" : `Ver ${total}`}
            </Button>
          </div>
        </div>
      </dialog>
    </div>
  );
}

/**
 * Grade de resultados. Com `categories`, agrupa por categoria (ordem "Recomendados"),
 * com o título de cada uma ocupando a linha inteira.
 *
 * Títulos e cards ficam numa lista única, com a mesma `key` por produto nos dois
 * modos: ao filtrar ou reordenar, o React só move os cards, sem desmontá-los. Se
 * remontasse, a foto com <ViewTransition name="produto-..."> (ver ProductImage)
 * rodaria a animação de "crescer", que é desenhada por cima de tudo, até do modal.
 */
function ResultsGrid({ products, categories }: { products: Product[]; categories: Category[] | null }) {
  const items: React.ReactNode[] = [];
  const addCards = (group: Product[]) =>
    group.forEach((product, index) =>
      items.push(
        <Reveal key={product.slug} delay={(index % 3) * 70}>
          <ProductCard product={product} />
        </Reveal>,
      ),
    );

  if (categories) {
    for (const category of categories) {
      const group = products.filter((product) => product.category === category.slug);
      if (group.length === 0) continue;
      const lowestPrice = Math.min(...group.map((product) => product.priceInCents));
      items.push(
        <div
          key={`categoria-${category.slug}`}
          id={category.slug}
          className="col-span-full mb-2 scroll-mt-36 not-first:mt-10 sm:mb-4 sm:not-first:mt-12 lg:scroll-mt-28"
        >
          <Reveal className="flex flex-wrap items-end justify-between gap-x-4 gap-y-2">
            <div>
              <h2 className="font-display text-[2rem] font-medium leading-tight text-cacau-950 lg:text-[2.75rem]">
                {category.name}
              </h2>
              <p className="mt-1.5 text-sm text-cacau-600 sm:text-base">{category.description}</p>
            </div>
            <p className="text-sm text-cacau-600">
              {formatVariety(category.slug, group.length)} · a partir de{" "}
              <strong className="font-semibold text-cacau-900">{formatPrice(lowestPrice)}</strong>
            </p>
          </Reveal>
        </div>,
      );
      addCards(group);
    }
  } else {
    addCards(products);
  }

  return <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 sm:gap-6 lg:grid-cols-3">{items}</div>;
}

function FilterChip({ label, onRemove }: { label: string; onRemove: () => void }) {
  return (
    <button
      type="button"
      onClick={onRemove}
      aria-label={`Remover filtro: ${label}`}
      className="inline-flex animate-aparecer items-center gap-1.5 rounded-full bg-cacau-900 py-1.5 pl-3.5 pr-2.5 text-sm text-creme transition duration-200 ease-suave hover:bg-cacau-800 active:scale-95"
    >
      {label}
      <svg aria-hidden viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2.2} className="size-3.5 opacity-70">
        <path strokeLinecap="round" d="M7 7l10 10M17 7L7 17" />
      </svg>
    </button>
  );
}

function FilterIcon() {
  return (
    <svg aria-hidden viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.8} className="size-4.5">
      <path strokeLinecap="round" d="M4 7h9M19 7h1M4 17h3M13 17h7" />
      <circle cx="16" cy="7" r="2.25" />
      <circle cx="10" cy="17" r="2.25" />
    </svg>
  );
}
