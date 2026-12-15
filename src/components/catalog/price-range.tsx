"use client";

import { useEffect, useRef, useState } from "react";
import type { PriceBounds } from "@/lib/catalog-filters";
import { formatWholeReais } from "@/lib/format";

/**
 * Faixa de preço com duas alças (dois <input type="range"> sobrepostos, estilo
 * .faixa em globals.css). Enquanto a alça é arrastada, só o desenho muda; o
 * filtro é aplicado ~250 ms depois de soltar, para não trocar a URL a cada pixel
 * (o Safari bloqueia trocas de URL em excesso).
 *
 * `min`/`max` null = sem limite (o extremo do catálogo).
 */
export function PriceRange({
  bounds,
  min,
  max,
  onChange,
}: {
  bounds: PriceBounds;
  min: number | null;
  max: number | null;
  onChange: (min: number | null, max: number | null) => void;
}) {
  const committedMin = min ?? bounds.min;
  const committedMax = max ?? bounds.max;
  const [draft, setDraft] = useState({ min: committedMin, max: committedMax });
  const [synced, setSynced] = useState({ min: committedMin, max: committedMax });
  const timer = useRef<ReturnType<typeof setTimeout>>(undefined);

  // Filtros mudaram por fora (ex.: "Limpar"): acompanha o valor aplicado.
  if (synced.min !== committedMin || synced.max !== committedMax) {
    setSynced({ min: committedMin, max: committedMax });
    setDraft({ min: committedMin, max: committedMax });
  }

  useEffect(() => () => clearTimeout(timer.current), []);

  function update(next: { min: number; max: number }) {
    setDraft(next);
    clearTimeout(timer.current);
    timer.current = setTimeout(() => {
      onChange(next.min <= bounds.min ? null : next.min, next.max >= bounds.max ? null : next.max);
    }, 250);
  }

  const span = bounds.max - bounds.min || 1;
  const percent = (value: number) => ((value - bounds.min) / span) * 100;
  // Com as duas alças juntas no fim da faixa, a de mínimo fica por cima para poder voltar.
  const minOnTop = draft.min > bounds.min + span / 2;

  return (
    <div>
      <div className="relative h-6">
        <div aria-hidden className="absolute inset-x-0 top-1/2 h-1 -translate-y-1/2 rounded-full bg-cacau-100" />
        <div
          aria-hidden
          className="absolute top-1/2 h-1 -translate-y-1/2 rounded-full bg-cacau-900"
          style={{ left: `${percent(draft.min)}%`, right: `${100 - percent(draft.max)}%` }}
        />
        <input
          type="range"
          min={bounds.min}
          max={bounds.max}
          step={1}
          value={draft.min}
          onChange={(event) => update({ ...draft, min: Math.min(Number(event.target.value), draft.max) })}
          aria-label="Preço mínimo"
          aria-valuetext={formatWholeReais(draft.min)}
          className={`faixa absolute inset-0 w-full ${minOnTop ? "z-20" : "z-10"}`}
        />
        <input
          type="range"
          min={bounds.min}
          max={bounds.max}
          step={1}
          value={draft.max}
          onChange={(event) => update({ ...draft, max: Math.max(Number(event.target.value), draft.min) })}
          aria-label="Preço máximo"
          aria-valuetext={formatWholeReais(draft.max)}
          className="faixa absolute inset-0 z-10 w-full"
        />
      </div>

      <div className="mt-3 flex items-center justify-between gap-3 text-sm tabular-nums">
        <span className="rounded-full border border-borda bg-white px-3 py-1 text-cacau-800">
          {formatWholeReais(draft.min)}
        </span>
        <span aria-hidden className="h-px flex-1 bg-borda" />
        <span className="rounded-full border border-borda bg-white px-3 py-1 text-cacau-800">
          {formatWholeReais(draft.max)}
        </span>
      </div>
    </div>
  );
}
