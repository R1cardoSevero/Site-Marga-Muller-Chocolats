import { useSyncExternalStore } from "react";

/*
 * Carrinho no navegador (localStorage), sem dependências externas.
 * Use apenas em Client Components ("use client").
 *
 * Os itens guardam nome e preço só para exibição — na finalização do pedido
 * os valores devem ser conferidos novamente no servidor.
 */

export interface CartItem {
  slug: string;
  name: string;
  priceInCents: number;
  quantity: number;
}

export type CartProduct = Pick<CartItem, "slug" | "name" | "priceInCents">;

const STORAGE_KEY = "marga-muller:carrinho";
export const MAX_QUANTITY = 99;
const EMPTY: CartItem[] = [];

let items: CartItem[] = EMPTY;
let initialized = false;
const listeners = new Set<() => void>();

function isCartItem(value: unknown): value is CartItem {
  if (typeof value !== "object" || value === null) return false;
  const item = value as Record<string, unknown>;
  return (
    typeof item.slug === "string" &&
    typeof item.name === "string" &&
    typeof item.priceInCents === "number" &&
    typeof item.quantity === "number" &&
    item.quantity > 0
  );
}

function readStorage(): CartItem[] {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    const parsed: unknown = raw ? JSON.parse(raw) : [];
    return Array.isArray(parsed) ? parsed.filter(isCartItem) : EMPTY;
  } catch {
    return EMPTY;
  }
}

function emit() {
  listeners.forEach((listener) => listener());
}

function init() {
  if (initialized || typeof window === "undefined") return;
  initialized = true;
  items = readStorage();
  // Mantém abas diferentes sincronizadas.
  window.addEventListener("storage", (event) => {
    if (event.key === STORAGE_KEY) {
      items = readStorage();
      emit();
    }
  });
}

function setItems(next: CartItem[]) {
  items = next;
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
  } catch {
    // Armazenamento indisponível (ex.: navegação privada): o carrinho vale só nesta sessão.
  }
  emit();
}

function subscribe(listener: () => void) {
  init();
  listeners.add(listener);
  return () => {
    listeners.delete(listener);
  };
}

function getSnapshot() {
  init();
  return items;
}

function getServerSnapshot() {
  return EMPTY;
}

const clamp = (quantity: number) =>
  Math.min(MAX_QUANTITY, Math.max(0, Math.floor(quantity)));

export function addToCart(product: CartProduct, quantity = 1) {
  init();
  const existing = items.find((item) => item.slug === product.slug);
  if (existing) {
    setItems(
      items.map((item) =>
        item.slug === product.slug
          ? { ...item, ...product, quantity: clamp(item.quantity + quantity) }
          : item,
      ),
    );
  } else {
    setItems([...items, { ...product, quantity: clamp(quantity) }]);
  }
}

export function updateQuantity(slug: string, quantity: number) {
  init();
  const next = clamp(quantity);
  if (next === 0) return removeFromCart(slug);
  setItems(
    items.map((item) => (item.slug === slug ? { ...item, quantity: next } : item)),
  );
}

export function removeFromCart(slug: string) {
  init();
  setItems(items.filter((item) => item.slug !== slug));
}

export function clearCart() {
  setItems(EMPTY);
}

export function useCart() {
  const cartItems = useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);
  const count = cartItems.reduce((total, item) => total + item.quantity, 0);
  const subtotalInCents = cartItems.reduce(
    (total, item) => total + item.priceInCents * item.quantity,
    0,
  );
  return { items: cartItems, count, subtotalInCents };
}

const noopSubscribe = () => () => {};

/** `false` no servidor e na hidratação; `true` depois que o navegador assume. */
export function useHydrated() {
  return useSyncExternalStore(
    noopSubscribe,
    () => true,
    () => false,
  );
}
