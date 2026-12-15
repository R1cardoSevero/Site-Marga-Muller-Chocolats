import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { PageTransition } from "@/components/motion/page-transition";
import { Reveal } from "@/components/motion/reveal";
import { AddToCart } from "@/components/product/add-to-cart";
import { ProductGrid } from "@/components/product/product-grid";
import { ProductImage } from "@/components/product/product-image";
import { Container } from "@/components/ui/container";
import { getCategory, getProductBySlug, getProducts, getProductsByCategory } from "@/lib/catalog";
import { formatPrice } from "@/lib/format";

export async function generateStaticParams() {
  const products = await getProducts();
  // Com Cache Components é obrigatório retornar ao menos um item; com o banco vazio,
  // usamos um slug inexistente (cai no 404) para o build não falhar.
  if (products.length === 0) return [{ slug: "__sem-produtos__" }];
  return products.map((product) => ({ slug: product.slug }));
}

export async function generateMetadata({
  params,
}: PageProps<"/produtos/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const product = await getProductBySlug(slug);
  if (!product) return {};
  return { title: product.name, description: product.shortDescription };
}

export default async function ProductPage({ params }: PageProps<"/produtos/[slug]">) {
  const { slug } = await params;
  const product = await getProductBySlug(slug);
  if (!product) notFound();

  const [category, sameCategory] = await Promise.all([
    getCategory(product.category),
    getProductsByCategory(product.category),
  ]);
  const related = sameCategory.filter((item) => item.slug !== product.slug).slice(0, 4);

  return (
    <PageTransition>
      <Container className="py-10 sm:py-14">
        <nav aria-label="Você está em" className="text-sm text-cacau-500">
          <ol className="flex flex-wrap items-center gap-2">
            <li>
              <Link href="/produtos" className="hover:text-cacau-900">
                Produtos
              </Link>
            </li>
            {category && (
              <>
                <li aria-hidden>/</li>
                <li>
                  <Link href={`/produtos?categoria=${category.slug}`} className="hover:text-cacau-900">
                    {category.name}
                  </Link>
                </li>
              </>
            )}
            <li aria-hidden>/</li>
            <li aria-current="page" className="text-cacau-900">
              {product.name}
            </li>
          </ol>
        </nav>

        <div className="mt-8 grid gap-10 md:grid-cols-2 md:gap-16">
          <ProductImage product={product} morph preload sizes="(min-width: 768px) 50vw, 100vw" />

          <div className="flex flex-col">
            {category && (
              <p className="animate-surgir text-xs font-medium uppercase tracking-[0.3em] text-dourado">
                {category.name}
              </p>
            )}
            <h1 className="mt-2 animate-surgir font-display text-4xl text-cacau-950 [animation-delay:60ms] sm:text-5xl">
              {product.name}
            </h1>
            <p className="mt-4 animate-surgir text-2xl font-semibold text-cacau-900 [animation-delay:120ms]">
              {formatPrice(product.priceInCents)}
            </p>
            {product.details && (
              <p className="mt-1 animate-surgir text-sm text-cacau-500 [animation-delay:120ms]">
                {product.details}
              </p>
            )}

            <p className="mt-6 animate-surgir leading-relaxed text-cacau-700 [animation-delay:180ms]">
              {product.description}
            </p>

            <AddToCart
              className="mt-8 animate-surgir [animation-delay:240ms]"
              size="lg"
              withQuantity
              product={{
                slug: product.slug,
                name: product.name,
                priceInCents: product.priceInCents,
              }}
            />
          </div>
        </div>

        {related.length > 0 && (
          <section className="mt-24 border-t border-borda pt-14">
            <Reveal>
              <h2 className="font-display text-3xl text-cacau-950">Você também pode gostar</h2>
            </Reveal>
            <div className="mt-8">
              <ProductGrid products={related} morph={false} />
            </div>
          </section>
        )}
      </Container>
    </PageTransition>
  );
}
