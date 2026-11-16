import type { Metadata } from "next";
import { PageTransition } from "@/components/motion/page-transition";
import { CartView } from "@/components/cart/cart-view";
import { Container } from "@/components/ui/container";

export const metadata: Metadata = {
  title: "Carrinho",
  robots: { index: false },
};

export default function CartPage() {
  return (
    <PageTransition>
      <Container className="py-12 sm:py-16">
        <h1 className="animate-surgir font-display text-4xl text-cacau-950">Seu carrinho</h1>
        <div className="mt-10">
          <CartView />
        </div>
      </Container>
    </PageTransition>
  );
}
