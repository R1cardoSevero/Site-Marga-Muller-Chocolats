import { Reveal } from "@/components/motion/reveal";
import { ProductCard } from "@/components/product/product-card";
import type { Product } from "@/types/product";

/**
 * Grade de produtos (lista de uma coluna no celular); os cards surgem em sequência ao rolar.
 * `morph={false}` quando a grade divide a página com outra foto do mesmo produto.
 */
export function ProductGrid({ products, morph = true }: { products: Product[]; morph?: boolean }) {
  return (
    <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 sm:gap-6 lg:grid-cols-4">
      {products.map((product, index) => (
        <Reveal key={product.slug} delay={(index % 4) * 70}>
          <ProductCard product={product} morph={morph} />
        </Reveal>
      ))}
    </div>
  );
}
