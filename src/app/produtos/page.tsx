import type { Metadata } from "next";
import { PageTransition } from "@/components/motion/page-transition";
import { Reveal } from "@/components/motion/reveal";
import { ProductGrid } from "@/components/product/product-grid";
import { Container } from "@/components/ui/container";
import { PageHeader } from "@/components/ui/page-header";
import { getCategories, getProducts } from "@/lib/catalog";

export const metadata: Metadata = {
  title: "Produtos",
  description: "Trufas, bombons, barras e caixas para presente.",
};

export default async function ProductsPage() {
  const [categories, products] = await Promise.all([getCategories(), getProducts()]);
  const sections = categories
    .map((category) => ({
      category,
      products: products.filter((product) => product.category === category.slug),
    }))
    .filter((section) => section.products.length > 0);

  return (
    <PageTransition>
      <PageHeader
        eyebrow="Catálogo"
        title="Nossos produtos"
        description="Escolha seus favoritos e monte o seu pedido."
      />

      <Container className="py-12">
        <nav aria-label="Categorias" className="flex animate-surgir flex-wrap gap-2 [animation-delay:240ms]">
          {sections.map(({ category }) => (
            <a
              key={category.slug}
              href={`#${category.slug}`}
              className="rounded-full border border-borda bg-white px-4 py-2 text-sm text-cacau-700 transition duration-200 ease-suave hover:-translate-y-0.5 hover:border-cacau-900 hover:text-cacau-950 hover:shadow-md hover:shadow-cacau-900/10 active:scale-95"
            >
              {category.name}
            </a>
          ))}
        </nav>

        <div className="mt-12 space-y-20">
          {sections.map(({ category, products }) => (
            <section
              key={category.slug}
              id={category.slug}
              aria-labelledby={`titulo-${category.slug}`}
              className="scroll-mt-28"
            >
              <Reveal>
                <h2 id={`titulo-${category.slug}`} className="font-display text-3xl text-cacau-950">
                  {category.name}
                </h2>
                <p className="mt-2 text-cacau-600">{category.description}</p>
              </Reveal>
              <div className="mt-8">
                <ProductGrid products={products} />
              </div>
            </section>
          ))}
        </div>
      </Container>
    </PageTransition>
  );
}
