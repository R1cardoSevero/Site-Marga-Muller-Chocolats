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

  // Mesmo visual e largura do seletor dos cards (CartStepper): 44 px por botão,
  // "+" escuro, número em min-w-5.5 (cabe até 99 sem a largura mudar).
  const buttonClass =
    "flex size-11 items-center justify-center rounded-full transition duration-200 ease-suave focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-dourado active:scale-90 disabled:cursor-not-allowed disabled:opacity-40 disabled:active:scale-100";

  return (
    <div
      role="group"
      aria-label={label}
      className={cn("inline-flex h-11 items-center rounded-full bg-cacau-100", className)}
    >
      <button
        type="button"
        className={cn(buttonClass, "text-cacau-900 hover:bg-cacau-200/70 disabled:hover:bg-transparent")}
        onClick={() => onChange(value - 1)}
        disabled={value <= min}
        aria-label="Diminuir quantidade"
      >
        <svg aria-hidden viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2.2} className="size-4">
          <path strokeLinecap="round" d="M5 12h14" />
        </svg>
      </button>
      <span
        className="flex h-full min-w-5.5 items-center justify-center overflow-hidden text-[0.9375rem] font-bold tabular-nums text-cacau-950"
        aria-live="polite"
      >
        <span ref={numberRef} className="inline-block">
          {value}
        </span>
      </span>
      <button
        type="button"
        className={cn(buttonClass, "bg-cacau-900 text-creme hover:bg-cacau-800")}
        onClick={() => onChange(value + 1)}
        disabled={value >= max}
        aria-label="Aumentar quantidade"
      >
        <svg aria-hidden viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2.2} className="size-4">
          <path strokeLinecap="round" d="M12 5v14M5 12h14" />
        </svg>
      </button>
    </div>
  );
}
