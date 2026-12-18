"use client";

import { useEffect, useId, useRef, useState } from "react";
import { PriceRange } from "@/components/catalog/price-range";
import {
  SORT_OPTIONS,
  type CatalogFilters,
  type PriceBounds,
  type SortKey,
} from "@/lib/catalog-filters";
import { cn } from "@/lib/cn";
import type { Category } from "@/types/product";

/**
 * Campos de filtro do catálogo: busca, (ordenação), categorias, preço e "mais pedidos".
 * Usado na coluna lateral (computador) e no modal "Filtrar e ordenar" (celular);
 * no computador a ordenação fica na barra acima dos produtos (`showSort={false}`).
 */
export function FilterPanel({
  filters,
  categories,
  counts,
  bounds,
  onChange,
  showSort = false,
}: {
  filters: CatalogFilters;
  categories: Category[];
  /** Produtos por categoria com os demais filtros aplicados. */
  counts: Record<string, number>;
  bounds: PriceBounds;
  onChange: (changes: Partial<CatalogFilters>) => void;
  showSort?: boolean;
}) {
  const id = useId();

  function toggleCategory(slug: string, checked: boolean) {
    const selected = new Set(filters.categorias);
    if (checked) selected.add(slug);
    else selected.delete(slug);
    // Mantém a ordem do catálogo na URL.
    onChange({ categorias: categories.map((c) => c.slug).filter((s) => selected.has(s)) });
  }

  return (
    <div className="space-y-8">
      <SearchField value={filters.busca} onChange={(busca) => onChange({ busca })} />

      {showSort && (
        <fieldset>
          <legend className={legendClass}>Ordenar por</legend>
          <div className="mt-3 grid grid-cols-2 gap-2">
            {SORT_OPTIONS.map((option) => {
              const active = filters.ordem === option.value;
              return (
                <label
                  key={option.value}
                  className={cn(
                    "flex cursor-pointer items-center justify-center rounded-full border px-3 py-2.5 text-center text-sm transition duration-200 ease-suave active:scale-95 has-[input:focus-visible]:outline-2 has-[input:focus-visible]:outline-offset-2 has-[input:focus-visible]:outline-dourado",
                    active
                      ? "border-cacau-900 bg-cacau-900 text-creme shadow-md shadow-cacau-900/20"
                      : "border-borda bg-white text-cacau-700 hover:border-cacau-400",
                  )}
                >
                  <input
                    type="radio"
                    name={`${id}-ordem`}
                    value={option.value}
                    checked={active}
                    onChange={() => onChange({ ordem: option.value as SortKey })}
                    className="sr-only"
                  />
                  {option.label}
                </label>
              );
            })}
          </div>
        </fieldset>
      )}

      <fieldset>
        <legend className={legendClass}>Categorias</legend>
        <ul className="mt-2 space-y-0.5">
          {categories.map((category) => {
            const checked = filters.categorias.includes(category.slug);
            const count = counts[category.slug] ?? 0;
            return (
              <li key={category.slug}>
                <label
                  className={cn(
                    "-mx-2 flex cursor-pointer items-center gap-3 rounded-xl px-2 py-2 text-sm transition-colors hover:bg-cacau-100/70",
                    count === 0 && !checked && "opacity-50",
                  )}
                >
                  <input
                    type="checkbox"
                    checked={checked}
                    onChange={(event) => toggleCategory(category.slug, event.target.checked)}
                    className="peer sr-only"
                  />
                  <span
                    aria-hidden
                    className={cn(
                      "flex size-5 shrink-0 items-center justify-center rounded-md border transition duration-200 ease-suave peer-focus-visible:outline-2 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-dourado",
                      checked ? "border-cacau-900 bg-cacau-900" : "border-cacau-300 bg-white",
                    )}
                  >
                    <svg
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth={3}
                      className={cn(
                        "size-3.5 text-creme transition duration-200 ease-suave",
                        checked ? "scale-100 opacity-100" : "scale-50 opacity-0",
                      )}
                    >
                      <path strokeLinecap="round" strokeLinejoin="round" d="M5 12.5l4.5 4.5L19 7.5" />
                    </svg>
                  </span>
                  <span className={cn("flex-1", checked ? "font-medium text-cacau-950" : "text-cacau-700")}>
                    {category.name}
                  </span>
                  <span className="text-xs tabular-nums text-cacau-400">{count}</span>
                </label>
              </li>
            );
          })}
        </ul>
      </fieldset>

      {bounds.max > bounds.min && (
        <fieldset>
          <legend className={legendClass}>Preço</legend>
          <div className="mt-4">
            <PriceRange
              bounds={bounds}
              min={filters.precoMin}
              max={filters.precoMax}
              onChange={(precoMin, precoMax) => onChange({ precoMin, precoMax })}
            />
          </div>
        </fieldset>
      )}

      <fieldset>
        <legend className={legendClass}>Destaques</legend>
        <label className="mt-3 flex cursor-pointer items-center justify-between gap-4">
          <span>
            <span className="block text-sm text-cacau-900">Só as escolhas da Marga</span>
            <span className="block text-xs text-cacau-500">Os que ela mais recomenda</span>
          </span>
          <input
            type="checkbox"
            role="switch"
            checked={filters.destaques}
            onChange={(event) => onChange({ destaques: event.target.checked })}
            className="peer sr-only"
          />
          <span
            aria-hidden
            className={cn(
              "relative h-6 w-11 shrink-0 rounded-full transition-colors duration-200 peer-focus-visible:outline-2 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-dourado",
              filters.destaques ? "bg-cacau-900" : "bg-cacau-200",
            )}
          >
            <span
              className={cn(
                "absolute left-0.5 top-0.5 size-5 rounded-full bg-white shadow-sm transition-transform duration-300 ease-suave",
                filters.destaques && "translate-x-5",
              )}
            />
          </span>
        </label>
      </fieldset>
    </div>
  );
}

const legendClass = "text-[11px] font-semibold uppercase tracking-[0.2em] text-cacau-500";

/** Campo de busca: filtra ~300 ms depois de parar de digitar. */
function SearchField({ value, onChange }: { value: string; onChange: (value: string) => void }) {
  const [draft, setDraft] = useState(value);
  const [synced, setSynced] = useState(value);
  const timer = useRef<ReturnType<typeof setTimeout>>(undefined);

  // Busca mudou por fora (ex.: "Limpar"). Compara sem espaços nas pontas para
  // não apagar o espaço que a pessoa acabou de digitar.
  if (value !== synced) {
    setSynced(value);
    if (value !== draft.trim()) setDraft(value);
  }

  useEffect(() => () => clearTimeout(timer.current), []);

  return (
    <div className="relative">
      <svg
        aria-hidden
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth={1.8}
        className="pointer-events-none absolute left-3.5 top-1/2 size-4.5 -translate-y-1/2 text-cacau-400"
      >
        <circle cx="11" cy="11" r="6.5" />
        <path strokeLinecap="round" d="M20 20l-4.2-4.2" />
      </svg>
      <input
        type="search"
        value={draft}
        onChange={(event) => {
          const next = event.target.value;
          setDraft(next);
          clearTimeout(timer.current);
          timer.current = setTimeout(() => onChange(next), 300);
        }}
        placeholder="Buscar sabor ou produto"
        aria-label="Buscar produtos"
        maxLength={80}
        // text-base no celular: com menos de 16 px o iPhone dá zoom ao tocar no campo.
        className="h-11 w-full rounded-full border border-borda bg-white pl-10 pr-4 text-base text-cacau-900 lg:text-sm transition-colors placeholder:text-cacau-400 hover:border-cacau-300 focus:border-cacau-400 focus:outline-none focus-visible:ring-2 focus-visible:ring-dourado/40"
      />
    </div>
  );
}
