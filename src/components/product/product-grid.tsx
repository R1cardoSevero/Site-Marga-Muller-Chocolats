import { Reveal } from "@/components/motion/reveal";
import { ProductCard } from "@/components/product/product-card";
import type { Product } from "@/types/product";

/**
 * Grade de produtos; os cards surgem em sequência ao rolar.
 * `morph={false}` quando a grade divide a página com outra foto do mesmo produto.
 */
export function ProductGrid({ products, morph = true }: { products: Product[]; morph?: boolean }) {
  return (
    <div className="grid grid-cols-2 gap-x-4 gap-y-10 sm:gap-x-6 lg:grid-cols-4">
      {products.map((product, index) => (
        <Reveal key={product.slug} delay={(index % 4) * 70}>
          <ProductCard product={product} morph={morph} />
        </Reveal>
      ))}
    </div>
  );
}
