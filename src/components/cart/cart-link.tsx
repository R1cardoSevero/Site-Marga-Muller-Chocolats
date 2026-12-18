"use client";

import Link from "next/link";
import { useCart } from "@/lib/cart-store";

export function CartLink() {
  const { count } = useCart();

  return (
    <Link
      href="/carrinho"
      data-cart-icon
      aria-label={count > 0 ? `Carrinho com ${count} ${count === 1 ? "item" : "itens"}` : "Carrinho"}
      className="relative flex size-11 items-center justify-center rounded-full text-cacau-900 transition-colors hover:bg-cacau-100 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-dourado"
    >
      <svg aria-hidden viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.6} className="size-6">
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          d="M6 8h12l-1 12H7L6 8Zm3 0V6a3 3 0 0 1 6 0v2"
        />
      </svg>
      {count > 0 && (
        <span className="absolute -right-0.5 -top-0.5 flex min-w-5 items-center justify-center rounded-full bg-dourado px-1 text-[11px] font-semibold leading-5 text-cacau-950">
          {count > 99 ? "99+" : count}
        </span>
      )}
    </Link>
  );
}
