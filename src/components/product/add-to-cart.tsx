"use client";

import { useRef, useState } from "react";
import { Button } from "@/components/ui/button";
import { QuantityInput } from "@/components/ui/quantity-input";
import { addToCart, type CartProduct } from "@/lib/cart-store";
import { flyToCart } from "@/lib/fly-to-cart";
import { showToast } from "@/lib/toast-store";

export function AddToCart({
  product,
  withQuantity = false,
  size = "md",
  label = "Adicionar ao carrinho",
  className,
}: {
  product: CartProduct;
  withQuantity?: boolean;
  size?: "sm" | "md" | "lg";
  label?: string;
  className?: string;
}) {
  const [quantity, setQuantity] = useState(1);
  const [added, setAdded] = useState(false);
  const buttonRef = useRef<HTMLButtonElement>(null);
  const timer = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);

  function handleAdd() {
    addToCart(product, quantity);
    flyToCart(buttonRef.current);
    showToast({
      title: "Adicionado ao carrinho",
      description: `${quantity} × ${product.name}`,
      action: { label: "Ver carrinho", href: "/carrinho" },
    });
    setAdded(true);
    clearTimeout(timer.current);
    timer.current = setTimeout(() => setAdded(false), 1800);
  }

  return (
    <div className={className}>
      <div className="flex flex-wrap items-center gap-3">
        {withQuantity && <QuantityInput value={quantity} onChange={setQuantity} />}
        <Button ref={buttonRef} size={size} onClick={handleAdd}>
          {added ? "Adicionado ✓" : label}
        </Button>
      </div>
    </div>
  );
}
