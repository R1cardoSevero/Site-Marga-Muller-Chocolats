"use client";

import { useEffect, useRef, useSyncExternalStore } from "react";
import { PauseIcon, PlayIcon } from "@/components/ui/icons";
import { cn } from "@/lib/cn";

/*
 * Controle das animações das datas comemorativas.
 *
 * - SceneBox: caixa parada em volta de um bichinho. Fora da tela, marca
 *   data-fora e o CSS pausa as animações de dentro (globals.css).
 * - MotionToggle: botão da faixa da data. Pausa tudo (o que voa e o que cai
 *   some) e guarda a escolha no navegador, valendo para as próximas visitas.
 */

const KEY = "marga:animacoes";
const listeners = new Set<() => void>();

function readPaused() {
  try {
    return localStorage.getItem(KEY) === "pausadas";
  } catch {
    return false;
  }
}

function applyPaused(paused: boolean) {
  if (paused) document.documentElement.dataset.animacoes = "pausadas";
  else delete document.documentElement.dataset.animacoes;
}

function subscribe(listener: () => void) {
  listeners.add(listener);
  window.addEventListener("storage", listener);
  return () => {
    listeners.delete(listener);
    window.removeEventListener("storage", listener);
  };
}

function setPaused(paused: boolean) {
  try {
    if (paused) localStorage.setItem(KEY, "pausadas");
    else localStorage.removeItem(KEY);
  } catch {
    // Sem localStorage (modo privado antigo): vale só para esta página.
  }
  applyPaused(paused);
  listeners.forEach((listener) => listener());
}

export function MotionToggle({ className }: { className?: string }) {
  const paused = useSyncExternalStore(subscribe, readPaused, () => false);

  useEffect(() => applyPaused(paused), [paused]);

  const label = paused ? "Retomar as animações" : "Pausar as animações";
  return (
    <button
      type="button"
      onClick={() => setPaused(!paused)}
      aria-label={label}
      title={label}
      className={cn(
        "flex size-8 items-center justify-center rounded-full text-creme/75 transition-colors hover:bg-creme/10 hover:text-creme focus-visible:outline-2 focus-visible:outline-offset-0 focus-visible:outline-temporada-brilho motion-reduce:hidden",
        className,
      )}
    >
      {paused ? <PlayIcon className="size-4" /> : <PauseIcon className="size-4" />}
    </button>
  );
}

/**
 * Caixa (parada) em volta de um bichinho animado. `loose` marca o que some
 * quando a pessoa pausa (o que voa e o que cai).
 */
export function SceneBox({
  children,
  className,
  style,
  loose = false,
}: {
  children: React.ReactNode;
  className?: string;
  style?: React.CSSProperties;
  loose?: boolean;
}) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const element = ref.current;
    if (!element) return;
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) delete element.dataset.fora;
      else element.dataset.fora = "";
    });
    observer.observe(element);
    return () => observer.disconnect();
  }, []);

  return (
    <div
      ref={ref}
      aria-hidden
      data-cena=""
      data-solta={loose ? "" : undefined}
      className={className}
      style={style}
    >
      {children}
    </div>
  );
}
