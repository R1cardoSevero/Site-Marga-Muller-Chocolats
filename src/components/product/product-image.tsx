import Image from "next/image";
import { ViewTransition } from "react";
import { TruffleArt } from "@/components/product/truffle-art";
import { cn } from "@/lib/cn";
import type { Product } from "@/types/product";

/**
 * Foto do produto. Enquanto não houver fotos reais, mostra uma ilustração
 * (desenho de trufa para trufas/bombons; um bloco de chocolate para os demais).
 *
 * `morph`: a foto "cresce" do card até a página do produto ao navegar.
 * Use só onde o produto aparece uma vez na página (o nome precisa ser único).
 */
export function ProductImage({
  product,
  sizes = "(min-width: 1024px) 25vw, 50vw",
  priority = false,
  morph = false,
  className,
}: {
  product: Pick<Product, "slug" | "name" | "image" | "category">;
  sizes?: string;
  priority?: boolean;
  morph?: boolean;
  className?: string;
}) {
  const image = (
    <div
      className={cn(
        "relative aspect-square overflow-hidden rounded-2xl bg-cacau-100",
        className,
      )}
    >
      {product.image ? (
        <Image
          src={product.image}
          alt={product.name}
          fill
          sizes={sizes}
          priority={priority}
          className="object-cover"
        />
      ) : (
        <div aria-hidden className="absolute inset-0 flex items-center justify-center">
          {product.category === "trufas" || product.category === "bombons" ? (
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
