import { useSyncExternalStore } from "react";

/*
 * Aviso rápido no rodapé da tela (ex.: "Adicionado ao carrinho").
 * Um aviso por vez; um novo substitui o anterior. Exibido por <Toaster /> no layout.
 */

export interface Toast {
  id: number;
  title: string;
  description?: string;
  action?: { label: string; href: string };
  /** true durante a animação de saída. */
  leaving: boolean;
}

const VISIBLE_MS = 4000;
const LEAVE_MS = 200;

let current: Toast | null = null;
let nextId = 1;
let timer: ReturnType<typeof setTimeout> | undefined;
const listeners = new Set<() => void>();

function set(toast: Toast | null) {
  current = toast;
  listeners.forEach((listener) => listener());
}

export function showToast(toast: Omit<Toast, "id" | "leaving">) {
  clearTimeout(timer);
  set({ ...toast, id: nextId++, leaving: false });
  timer = setTimeout(dismissToast, VISIBLE_MS);
}

export function dismissToast() {
  if (!current || current.leaving) return;
  clearTimeout(timer);
  const { id } = current;
  set({ ...current, leaving: true });
  timer = setTimeout(() => {
    if (current?.id === id) set(null);
  }, LEAVE_MS);
}

function subscribe(listener: () => void) {
  listeners.add(listener);
  return () => {
    listeners.delete(listener);
  };
}

export function useToast() {
  return useSyncExternalStore(
    subscribe,
    () => current,
    () => null,
  );
}
