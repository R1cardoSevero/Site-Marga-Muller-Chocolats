import Image from "next/image";
import Link from "next/link";
import { Hero } from "@/components/home/hero";
import { PageTransition } from "@/components/motion/page-transition";
import { Reveal } from "@/components/motion/reveal";
import { ProductGrid } from "@/components/product/product-grid";
import { ProductImage } from "@/components/product/product-image";
import { TruffleArt } from "@/components/product/truffle-art";
import { SeasonSection } from "@/components/season/season-section";
import { ButtonLink } from "@/components/ui/button";
import { Container } from "@/components/ui/container";
import { ArrowRightIcon } from "@/components/ui/icons";
import { getCategories, getFeaturedProducts, getProducts } from "@/lib/catalog";
import { cn } from "@/lib/cn";
import { getActiveSeason } from "@/lib/seasons";

/* Só fatos já confirmados (PRODUCT.md): nada de categorias repetidas nem promessas. */
const MARQUEE_ITEMS = [
  "Feito pela Marga",
  "Pequenas fornadas",
  "Trufas e docinhos por cento",
  "Entrega local ou retirada",
  "Encomendas para eventos",
];

const STEPS = [
  {
    title: "Escolha os sabores",
    text: "Monte a sacola com trufas, mini trufas, docinhos ou presentes.",
  },
  {
    title: "Feche o pedido",
    text: "Pela sacola do site: o pedido vai pronto para o WhatsApp da Marga.",
  },
  {
    title: "Receba ou retire",
    text: "Entrega local ou retirada, no dia combinado. Não enviamos para outras cidades.",
  },
];

/** Faixa com frases da marca rolando devagar (decorativa). Pausa no mouse e ao tocar. */
function Marquee({ items }: { items: string[] }) {
  return (
    <div aria-hidden className="overflow-hidden border-y border-cacau-800 bg-cacau-900 py-3">
      <div className="flex w-max animate-letreiro hover:[animation-play-state:paused] active:[animation-play-state:paused]">
        {[0, 1].map((copy) => (
          <ul key={copy} className="flex shrink-0 items-center">
            {items.map((item) => (
              <li
                key={item}
                className="flex items-center gap-6 pr-6 text-xs font-medium uppercase tracking-[0.3em] text-cacau-200"
              >
                {item}
                <span className="size-1 rounded-full bg-dourado" />
              </li>
            ))}
          </ul>
        ))}
      </div>
    </div>
  );
}

export default async function HomePage() {
  const [categories, featured, season, products] = await Promise.all([
    getCategories(),
    getFeaturedProducts(),
    getActiveSeason(),
    getProducts(),
  ]);
  // Foto de cada categoria: a do primeiro produto com foto (sem nenhuma, o desenho).
  const categoryCover = new Map<string, string>();
  for (const product of products) {
    if (product.image && !categoryCover.has(product.category)) categoryCover.set(product.category, product.image);
  }

  return (
    <PageTransition>
      <Hero season={season} />
      <Marquee items={MARQUEE_ITEMS} />

      {/* Seção da data comemorativa ligada no painel (/admin), com os produtos dela. */}
      {season && <SeasonSection season={season} />}

      {/* Destaques: logo depois do topo, para o primeiro produto aparecer cedo no celular. */}
      {featured.length > 0 && (
        <section className="py-14 sm:py-20">
          <Container>
            <Reveal className="flex flex-wrap items-end justify-between gap-x-6 gap-y-3">
              <h2 className="font-display text-3xl text-cacau-950 sm:text-4xl">Escolhas da Marga</h2>
              <TextLink href="/produtos">Ver todos os produtos</TextLink>
            </Reveal>
            <div className="mt-8 sm:mt-10">
              <ProductGrid products={featured} />
            </div>
          </Container>
        </section>
      )}

      {/* Como funciona */}
      <section aria-labelledby="como-funciona" className="border-y border-borda bg-white py-14 sm:py-20">
        <Container>
          <Reveal>
            <h2 id="como-funciona" className="font-display text-3xl text-cacau-950 sm:text-4xl">
              Como funciona
            </h2>
          </Reveal>
          <ol className="mt-8 grid gap-7 sm:mt-12 md:grid-cols-3 md:gap-8">
            {STEPS.map((step, index) => (
              <li key={step.title}>
                <Reveal delay={index * 90} className="flex gap-4 md:flex-col md:gap-5">
                  <div aria-hidden className="flex items-center gap-4">
                    <span className="flex size-11 shrink-0 items-center justify-center rounded-full border border-cacau-200 bg-creme font-display text-lg text-cacau-950">
                      {index + 1}
                    </span>
                    {/* Linha tracejada até o próximo passo (como a divisória dos cards). */}
                    {index < STEPS.length - 1 && (
                      <span className="hidden h-px flex-1 border-t border-dashed border-cacau-200 md:block" />
                    )}
                  </div>
                  <div className="pt-1.5 md:pt-0">
                    <h3 className="font-display text-xl text-cacau-950">{step.title}</h3>
                    <p className="mt-1.5 max-w-xs text-sm leading-relaxed text-cacau-600">{step.text}</p>
                  </div>
                </Reveal>
              </li>
            ))}
          </ol>
        </Container>
      </section>

      {/* Categorias: uma lista de cardápio, com a ilustração de cada uma. */}
      <section aria-labelledby="categorias" className="py-14 sm:py-20">
        <Container>
          <Reveal>
            <h2 id="categorias" className="font-display text-3xl text-cacau-950 sm:text-4xl">
              O que sai do ateliê
            </h2>
          </Reveal>
          <ul className="mt-6 grid sm:mt-8 md:grid-cols-2 md:gap-x-12">
            {categories.map((category, index) => (
              <li key={category.slug}>
                <Reveal delay={(index % 2) * 80}>
                  <Link
                    href={`/produtos?categoria=${category.slug}`}
                    className="group flex items-center gap-4 border-b border-dashed border-cacau-200 py-4 focus-visible:rounded-xl focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-dourado sm:gap-5 sm:py-5"
                  >
                    <ProductImage
                      product={{
                        slug: category.slug,
                        name: category.name,
                        category: category.slug,
                        image: categoryCover.get(category.slug),
                      }}
                      rounded="rounded-xl"
                      sizes="80px"
                      className="w-16 shrink-0 sm:w-20"
                    />
                    <span className="min-w-0 flex-1">
                      <span className="block font-display text-xl text-cacau-950 sm:text-2xl">
                        {category.name}
                      </span>
                      {category.description && (
                        <span className="mt-1 block text-sm text-cacau-600">{category.description}</span>
                      )}
                    </span>
                    <span
                      aria-hidden
                      className="flex size-11 shrink-0 items-center justify-center rounded-full border border-borda text-cacau-900 transition duration-300 ease-suave group-hover:border-cacau-900 group-hover:bg-cacau-900 group-hover:text-creme"
                    >
                      <ArrowRightIcon className="size-4.5 transition-transform duration-300 ease-suave group-hover:translate-x-0.5" />
                    </span>
                  </Link>
                </Reveal>
              </li>
            ))}
          </ul>
        </Container>
      </section>

      {/* Quem faz */}
      <section aria-labelledby="quem-faz" className="border-y border-borda bg-white py-14 sm:py-20">
        <Container className="grid items-center gap-10 md:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] md:gap-16">
          <Reveal>
            <div className="relative mx-auto aspect-[4/3] max-w-sm overflow-hidden rounded-3xl bg-cacau-100 md:aspect-square md:max-w-none">
              <Image
                src="/fotos/marga-retrato.webp"
                alt="A Marga de dólmã e touca de confeiteira"
                fill
                sizes="(min-width: 768px) 40vw, 24rem"
                className="object-cover object-[50%_25%]"
              />
            </div>
          </Reveal>
          <Reveal delay={80}>
            <h2 id="quem-faz" className="font-display text-3xl text-cacau-950 sm:text-4xl">
              Quem faz cada trufa
            </h2>
            <p className="mt-5 max-w-xl leading-relaxed text-cacau-700">
              Por trás da Marga Muller Chocolats está a Marga. Ela faz tudo à mão, em pequenas
              fornadas: cada trufa e cada docinho que você vê aqui passou pelas mãos dela.
            </p>
            <TextLink href="/sobre" className="mt-6">
              Conheça a história da Marga
            </TextLink>
          </Reveal>
        </Container>
      </section>

      {/* Presentes, e a porta para pedidos grandes (eventos e empresas) */}
      <section className="py-14 sm:py-20">
        <Container>
          <Reveal>
            <div className="relative overflow-hidden rounded-3xl bg-cacau-100 px-6 pb-12 pt-16 text-center sm:px-12 sm:py-14">
              <div
                aria-hidden
                className="absolute -left-6 -top-7 w-20 -rotate-12 animate-flutuar sm:-left-5 sm:-top-6 sm:w-32"
              >
                <TruffleArt topping="fios-brancos" />
              </div>
              <div
                aria-hidden
                className="absolute -bottom-7 -right-6 hidden w-36 rotate-12 animate-flutuar [animation-delay:-3s] sm:block"
              >
                <TruffleArt topping="granulado" />
              </div>
              <h2 className="relative font-display text-3xl text-cacau-950 sm:text-4xl">
                Um presente que derrete corações
              </h2>
              <p className="relative mx-auto mt-4 max-w-xl text-cacau-700">
                Caixinha e medalhão de chocolate prontos para dar, e trufas por cento para as
                lembrancinhas da festa.
              </p>
              <ButtonLink href="/produtos?categoria=presentes" className="relative mt-8" size="lg">
                Ver presentes
              </ButtonLink>
              <p className="relative mx-auto mt-8 max-w-md border-t border-dashed border-cacau-300 pt-6 text-sm text-cacau-700">
                Casamento, festa ou brinde de empresa?{" "}
                <Link
                  href="/contato"
                  className="font-medium text-cacau-950 underline decoration-cacau-400 underline-offset-4 transition-colors hover:decoration-cacau-950"
                >
                  Fale com a gente
                </Link>{" "}
                sobre encomendas maiores.
              </p>
            </div>
          </Reveal>
        </Container>
      </section>
    </PageTransition>
  );
}

/** Link de texto com flecha (ex.: "Ver todos os produtos"). */
function TextLink({
  href,
  className,
  children,
}: {
  href: string;
  className?: string;
  children: React.ReactNode;
}) {
  return (
    <Link
      href={href}
      className={cn(
        "group inline-flex items-center gap-1.5 rounded-full text-sm font-medium text-cacau-800 underline decoration-transparent underline-offset-4 transition-colors hover:text-cacau-950 hover:decoration-current focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-dourado",
        className,
      )}
    >
      {children}
      <ArrowRightIcon className="size-4 transition-transform duration-300 ease-suave group-hover:translate-x-1" />
    </Link>
  );
}
