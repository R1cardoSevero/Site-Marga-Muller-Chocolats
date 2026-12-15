"use client";

import { useSyncExternalStore } from "react";
import { cn } from "@/lib/cn";

/** Quanto rolar (px) até a flecha aparecer. */
const SHOW_AFTER_PX = 400;

function subscribe(onChange: () => void) {
  window.addEventListener("scroll", onChange, { passive: true });
  return () => window.removeEventListener("scroll", onChange);
}
const scrolledDown = () => window.scrollY > SHOW_AFTER_PX;
const onServer = () => false;

/**
 * Flecha "voltar ao topo": aparece depois de rolar um pouco a página. Fica uma
 * vez no layout. No celular, sobe quando a barra "Ver sacola" está na tela
 * (data-voltar-topo em globals.css). A rolagem suave vem do CSS do <html>, que
 * já respeita quem pede menos movimento.
 */
export function BackToTop() {
  const visible = useSyncExternalStore(subscribe, scrolledDown, onServer);

  function goToTop() {
    window.scrollTo({ top: 0 });
    // A flecha some lá em cima: o foco do teclado vai para o cabeçalho, e o
    // próximo Tab cai no primeiro link da página.
    document.getElementById("topo")?.focus({ preventScroll: true });
  }

  return (
    <button
      type="button"
      data-voltar-topo
      onClick={goToTop}
      aria-label="Voltar ao topo"
      inert={!visible}
      className={cn(
        "fixed bottom-[max(1rem,env(safe-area-inset-bottom))] right-4 z-40 flex size-12 items-center justify-center rounded-full border border-borda bg-white/95 text-cacau-900 shadow-lg shadow-cacau-950/15 backdrop-blur transition-[opacity,translate,scale,bottom,background-color,color] duration-300 ease-suave hover:bg-cacau-900 hover:text-creme focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-dourado active:scale-90 sm:bottom-6 sm:right-6",
        visible ? "opacity-100" : "pointer-events-none translate-y-3 opacity-0",
      )}
    >
      <svg aria-hidden viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} className="size-5">
        <path strokeLinecap="round" strokeLinejoin="round" d="M12 19V5m-6.5 6.5L12 5l6.5 6.5" />
      </svg>
    </button>
  );
}
