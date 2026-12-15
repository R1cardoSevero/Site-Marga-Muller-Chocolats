"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { useCart } from "@/lib/cart-store";
import { cn } from "@/lib/cn";
import { formatPrice } from "@/lib/format";

/** Tempo que a barra fica na tela depois da última mudança no carrinho. */
const VISIBLE_FOR_MS = 7000;

/**
 * Celular: barra fixa "Ver sacola · N itens · R$ total". Aparece quando o
 * carrinho muda (adicionar/tirar item) e some sozinha depois de 7 s; com o foco
 * do teclado nela, espera. Não aparece na própria página do carrinho.
 * Fica uma vez no layout. O atributo data-barra-sacola faz o rodapé e os avisos
 * subirem enquanto ela está na tela (globals.css).
 */
export function CartBar() {
  const pathname = usePathname();
  const { count, subtotalInCents } = useCart();
  const [phase, setPhase] = useState<"visible" | "leaving" | "hidden">("visible");
  const [paused, setPaused] = useState(false);

  // O carrinho mudou: mostra de novo (e o efeito abaixo recomeça a contagem).
  const [seen, setSeen] = useState({ count, subtotalInCents });
  if (seen.count !== count || seen.subtotalInCents !== subtotalInCents) {
    setSeen({ count, subtotalInCents });
    setPhase("visible");
  }

  useEffect(() => {
    if (phase !== "visible" || count === 0 || paused) return;
    const timer = setTimeout(() => setPhase("leaving"), VISIBLE_FOR_MS);
    return () => clearTimeout(timer);
  }, [phase, count, subtotalInCents, paused]);

  if (count === 0 || pathname === "/carrinho" || phase === "hidden") return null;

  return (
    <Link
      href="/carrinho"
      data-barra-sacola
      onFocus={() => setPaused(true)}
      onBlur={() => setPaused(false)}
      onAnimationEnd={() => {
        if (phase === "leaving") setPhase("hidden");
      }}
      className={cn(
        "fixed inset-x-4 bottom-[max(1rem,env(safe-area-inset-bottom))] z-40 flex h-14 items-center justify-between gap-3 rounded-full bg-cacau-900 px-5 text-[0.9375rem] font-semibold text-creme shadow-2xl shadow-cacau-950/30 transition-colors hover:bg-cacau-800 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-dourado sm:hidden",
        phase === "leaving" ? "pointer-events-none animate-toast-sai" : "animate-toast-entra",
      )}
    >
      <span className="flex items-center gap-2.5">
        <svg aria-hidden viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} className="size-5">
          <path strokeLinecap="round" strokeLinejoin="round" d="M6 7h12l-1 13H7L6 7zm3 0V5a3 3 0 0 1 6 0v2" />
        </svg>
        Ver sacola · {count} {count === 1 ? "item" : "itens"}
      </span>
      <span className="tabular-nums">{formatPrice(subtotalInCents)}</span>
    </Link>
  );
}
