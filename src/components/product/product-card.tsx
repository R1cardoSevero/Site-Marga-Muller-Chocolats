import Link from "next/link";
import { ProductImage } from "@/components/product/product-image";
import { QuickAdd } from "@/components/product/quick-add";
import { formatPrice } from "@/lib/format";
import type { Product } from "@/types/product";

export function ProductCard({ product, morph = true }: { product: Product; morph?: boolean }) {
  return (
    <article className="group flex h-full flex-col">
      <Link href={`/produtos/${product.slug}`} className="flex flex-1 flex-col">
        <ProductImage
          product={product}
          morph={morph}
          className="transition duration-500 ease-suave group-hover:scale-[1.03] group-hover:shadow-xl group-hover:shadow-cacau-900/15"
        />
        <h3 className="mt-4 font-display text-lg leading-snug text-cacau-950 transition-colors group-hover:text-cacau-700">
          {product.name}
        </h3>
        <p className="mt-1 flex-1 text-sm text-cacau-600">{product.shortDescription}</p>
      </Link>
      <div className="mt-3 flex flex-wrap items-center justify-between gap-x-3 gap-y-2">
        <span className="font-semibold text-cacau-900">{formatPrice(product.priceInCents)}</span>
        <QuickAdd product={product} />
      </div>
    </article>
  );
}
