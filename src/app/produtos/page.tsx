import type { Metadata } from "next";
import { Suspense } from "react";
import { CatalogBrowser, CatalogFallback } from "@/components/catalog/catalog-browser";
import { PageTransition } from "@/components/motion/page-transition";
import { Container } from "@/components/ui/container";
import { PageHeader } from "@/components/ui/page-header";
import { getCategories, getProducts } from "@/lib/catalog";

export const metadata: Metadata = {
  title: "Produtos",
  description: "Trufas, bombons, barras e caixas para presente.",
};

export default async function ProductsPage() {
  const [categories, products] = await Promise.all([getCategories(), getProducts()]);

  return (
    <PageTransition>
      <PageHeader
        eyebrow="Catálogo"
        title="Nossos produtos"
        description="Escolha seus favoritos e monte o seu pedido."
      />

      <Container className="pb-20 pt-2 lg:pt-12">
        {/* Os filtros vêm da URL (?categoria=trufas...), lida só no navegador. O HTML
            pré-renderizado traz o catálogo completo até lá. */}
        <Suspense fallback={<CatalogFallback products={products} categories={categories} />}>
          <CatalogBrowser products={products} categories={categories} />
        </Suspense>
      </Container>
    </PageTransition>
  );
}
