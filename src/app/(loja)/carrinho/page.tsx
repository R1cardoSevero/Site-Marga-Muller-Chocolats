import type { Metadata } from "next";
import { PageTransition } from "@/components/motion/page-transition";
import { CartView, type CartCatalog } from "@/components/cart/cart-view";
import { Container } from "@/components/ui/container";
import { getProducts } from "@/lib/catalog";

export const metadata: Metadata = {
  title: "Carrinho",
  robots: { index: false },
};

export default async function CartPage() {
  // Dados do card de cada produto (foto, selo, descrição), para os itens do
  // carrinho, que guardam só nome e preço.
  const products = await getProducts();
  const catalog: CartCatalog = Object.fromEntries(
    products.map(({ slug, name, category, shortDescription, priceInCents, badge, image }) => [
      slug,
      { slug, name, category, shortDescription, priceInCents, badge, image },
    ]),
  );

  return (
    <PageTransition>
      <Container className="py-12 sm:py-16">
        <h1 className="animate-surgir font-display text-4xl text-cacau-950">Seu carrinho</h1>
        <div className="mt-10">
          <CartView catalog={catalog} />
        </div>
      </Container>
    </PageTransition>
  );
}
