"use client";

import { useEffect, useRef } from "react";
import { cn } from "@/lib/cn";

export function QuantityInput({
  value,
  onChange,
  min = 1,
  max = 99,
  label = "Quantidade",
  className,
}: {
  value: number;
  onChange: (value: number) => void;
  min?: number;
  max?: number;
  label?: string;
  className?: string;
}) {
  const numberRef = useRef<HTMLSpanElement>(null);
  const previous = useRef(value);

  // O número desliza para cima ao aumentar e para baixo ao diminuir.
  useEffect(() => {
    const from = previous.current;
    previous.current = value;
    const element = numberRef.current;
    if (from === value || !element) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const direction = value > from ? 1 : -1;
    element.animate(
      [
        { transform: `translateY(${direction * 70}%)`, opacity: 0 },
        { transform: "translateY(0)", opacity: 1 },
      ],
      { duration: 220, easing: "cubic-bezier(0.22, 1, 0.36, 1)" },
    );
  }, [value]);

  const buttonClass =
    "flex size-9 items-center justify-center text-lg text-cacau-700 transition-colors hover:bg-cacau-100 active:bg-cacau-200 disabled:opacity-40 disabled:hover:bg-transparent";

  return (
    <div
      role="group"
      aria-label={label}
      className={cn(
        "inline-flex items-center overflow-hidden rounded-full border border-borda bg-white",
        className,
      )}
    >
      <button
        type="button"
        className={buttonClass}
        onClick={() => onChange(value - 1)}
        disabled={value <= min}
        aria-label="Diminuir quantidade"
      >
        −
      </button>
      <span className="min-w-8 text-center text-sm font-medium tabular-nums" aria-live="polite">
        <span ref={numberRef} className="inline-block">
          {value}
        </span>
      </span>
      <button
        type="button"
        className={buttonClass}
        onClick={() => onChange(value + 1)}
        disabled={value >= max}
        aria-label="Aumentar quantidade"
      >
        +
      </button>
    </div>
  );
}
