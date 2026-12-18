import Image from "next/image";
import { ViewTransition } from "react";
import { TruffleArt } from "@/components/product/truffle-art";
import { cn } from "@/lib/cn";
import type { Product } from "@/types/product";

/**
 * Foto do produto (Supabase Storage, veja src/lib/storage.ts). Produtos sem foto
 * mostram uma ilustração (desenho de trufa para trufas/docinhos; um bloco de
 * chocolate para os demais).
 *
 * `preload`: carrega a foto antes das outras (use na imagem principal da página).
 * `morph`: a foto "cresce" do card até a página do produto ao navegar.
 * Use só onde o produto aparece uma vez na página (o nome precisa ser único).
 * `rounded`: classes do canto arredondado (separado de `className` porque o cn()
 * não resolve conflito entre classes do Tailwind).
 */
export function ProductImage({
  product,
  sizes = "(min-width: 1024px) 25vw, 50vw",
  preload = false,
  morph = false,
  rounded = "rounded-2xl",
  className,
}: {
  product: Pick<Product, "slug" | "name" | "image" | "category">;
  sizes?: string;
  preload?: boolean;
  morph?: boolean;
  rounded?: string;
  className?: string;
}) {
  const image = (
    <div className={cn("relative aspect-square overflow-hidden bg-cacau-100", rounded, className)}>
      {product.image ? (
        <Image
          src={product.image}
          alt={product.name}
          fill
          sizes={sizes}
          preload={preload}
          className="object-cover"
        />
      ) : (
        <div aria-hidden className="absolute inset-0 flex items-center justify-center">
          {product.category === "trufas" || product.category === "docinhos" ? (
            <TruffleArt
              seed={product.slug}
              className="w-[68%] transition-transform duration-500 ease-suave group-hover:-translate-y-1.5 group-hover:rotate-3"
            />
          ) : (
            <div className="h-1/3 w-3/5 rounded-xl bg-trufa shadow-[0_18px_30px_-12px_rgba(26,15,10,0.6)] transition-transform duration-500 ease-suave group-hover:-translate-y-1.5 group-hover:rotate-6" />
          )}
        </div>
      )}
    </div>
  );

  if (!morph) return image;

  return (
    <ViewTransition name={`produto-${product.slug}`} share="morph" default="none">
      {image}
    </ViewTransition>
  );
}
