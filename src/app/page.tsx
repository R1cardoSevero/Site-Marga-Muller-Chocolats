import Link from "next/link";
import { PageTransition } from "@/components/motion/page-transition";
import { Reveal } from "@/components/motion/reveal";
import { ProductGrid } from "@/components/product/product-grid";
import { TruffleArt } from "@/components/product/truffle-art";
import { ButtonLink } from "@/components/ui/button";
import { Container } from "@/components/ui/container";
import { getCategories, getFeaturedProducts } from "@/lib/catalog";
import { cn } from "@/lib/cn";

/* Ilustração provisória do topo — trocar por uma foto dos produtos. */
const HERO_TRUFFLES = [
  { position: "left-[2%] top-[2%] w-[44%]", topping: "fios", delay: 250, duration: 7 },
  { position: "left-[42%] top-[8%] w-[56%]", topping: "cacau", delay: 400, duration: 8.5 },
  { position: "left-[18%] top-[40%] w-[44%]", topping: "granulado", delay: 550, duration: 6.5 },
] as const;
const HERO_SPARKLES = [
  "left-[4%] top-[70%]",
  "left-[40%] top-[2%]",
  "left-[88%] top-[24%]",
  "left-[72%] top-[86%]",
];

function HeroTruffles() {
  return (
    <div aria-hidden className="relative mx-auto aspect-[6/5] w-full max-w-[22rem] md:max-w-md">
      <div className="absolute inset-[12%] animate-brilhar rounded-full bg-dourado/15 blur-3xl" />
      {HERO_TRUFFLES.map(({ position, topping, delay, duration }) => (
        <div
          key={position}
          className={cn("absolute animate-aparecer", position)}
          style={{ animationDelay: `${delay}ms` }}
        >
          <div
            className="animate-flutuar"
            style={{ animationDuration: `${duration}s`, animationDelay: `-${delay * 4}ms` }}
          >
            <TruffleArt topping={topping} className="w-full" />
          </div>
        </div>
      ))}
      {HERO_SPARKLES.map((position, index) => (
        <span
          key={position}
          className={cn("absolute size-1.5 animate-cintilar rounded-full bg-dourado", position)}
          style={{ animationDelay: `${index * 0.75}s` }}
        />
      ))}
    </div>
  );
}

/** Faixa com frases da marca rolando devagar (decorativa). */
function Marquee({ items }: { items: string[] }) {
  return (
    <div aria-hidden className="overflow-hidden border-y border-cacau-800 bg-cacau-900 py-3">
      <div className="flex w-max animate-letreiro hover:[animation-play-state:paused]">
        {[0, 1].map((copy) => (
          <ul key={copy} className="flex shrink-0 items-center">
            {items.map((item) => (
              <li
                key={item}
                className="flex items-center gap-6 pr-6 text-xs font-medium uppercase tracking-[0.3em] text-cacau-200"
              >
                {item}
                <span className="text-dourado">✦</span>
              </li>
            ))}
          </ul>
        ))}
      </div>
    </div>
  );
}

export default async function HomePage() {
  const [categories, featured] = await Promise.all([getCategories(), getFeaturedProducts()]);

  return (
    <PageTransition>
      {/* Hero */}
      <section className="relative overflow-hidden bg-cacau-950 text-creme">
        <Container className="grid items-center gap-10 py-16 sm:py-24 md:grid-cols-2 md:gap-12 md:py-28">
          <div>
            <p className="animate-surgir text-xs font-medium uppercase tracking-[0.3em] text-dourado">
              Chocolates artesanais
            </p>
            <h1 className="mt-4 animate-surgir font-display text-4xl leading-tight [animation-delay:100ms] sm:text-5xl lg:text-6xl">
              Trufas feitas à mão, com carinho em cada detalhe.
            </h1>
            <p className="mt-6 max-w-md animate-surgir text-cacau-200 [animation-delay:200ms]">
              Trufas, bombons, barras e caixas para presente, preparados em pequenas
              fornadas com chocolate de verdade.
            </p>
            <div className="mt-10 flex animate-surgir flex-wrap gap-3 [animation-delay:300ms]">
              <ButtonLink href="/produtos" variant="accent" size="lg">
                Ver produtos
              </ButtonLink>
              <ButtonLink href="/sobre" variant="outline-light" size="lg">
                Nossa história
              </ButtonLink>
            </div>
          </div>

          <HeroTruffles />
        </Container>
      </section>

      <Marquee
        items={[
          "Feito à mão",
          ...categories.map((category) => category.name),
          "Pequenas fornadas",
          "Chocolate de verdade",
        ]}
      />

      {/* Categorias */}
      <section className="py-20">
        <Container>
          <Reveal>
            <h2 className="font-display text-3xl text-cacau-950 sm:text-4xl">Nossas delícias</h2>
          </Reveal>
          <div className="mt-10 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {categories.map((category, index) => (
              <Reveal key={category.slug} delay={index * 80} className="flex">
                <Link
                  href={`/produtos?categoria=${category.slug}`}
                  className="group flex-1 rounded-2xl border border-borda bg-white p-6 transition duration-300 ease-suave hover:-translate-y-1 hover:border-cacau-300 hover:shadow-xl hover:shadow-cacau-900/10 active:translate-y-0"
                >
                  <h3 className="font-display text-xl text-cacau-950">{category.name}</h3>
                  <p className="mt-2 text-sm text-cacau-600">{category.description}</p>
                  <span className="mt-4 inline-flex items-center gap-1.5 text-sm font-medium text-dourado-escuro">
                    Ver {category.name.toLowerCase()}
                    <span
                      aria-hidden
                      className="transition-transform duration-300 ease-suave group-hover:translate-x-1"
                    >
                      →
                    </span>
                  </span>
                </Link>
              </Reveal>
            ))}
          </div>
        </Container>
      </section>

      {/* Destaques */}
      <section className="border-t border-borda bg-white py-20">
        <Container>
          <Reveal className="flex flex-wrap items-end justify-between gap-4">
            <h2 className="font-display text-3xl text-cacau-950 sm:text-4xl">Mais pedidos</h2>
            <Link
              href="/produtos"
              className="group text-sm font-medium text-dourado-escuro hover:underline"
            >
              Ver todos os produtos{" "}
              <span
                aria-hidden
                className="inline-block transition-transform duration-300 ease-suave group-hover:translate-x-1"
              >
                →
              </span>
            </Link>
          </Reveal>
          <div className="mt-10">
            <ProductGrid products={featured} />
          </div>
        </Container>
      </section>

      {/* Chamada para presentes */}
      <section className="py-20">
        <Container>
          <Reveal>
            <div className="relative overflow-hidden rounded-3xl bg-cacau-100 px-6 py-14 text-center sm:px-12">
              <div
                aria-hidden
                className="absolute -left-5 -top-6 w-24 -rotate-12 animate-flutuar sm:w-32"
              >
                <TruffleArt topping="fios-brancos" />
              </div>
              <div
                aria-hidden
                className="absolute -bottom-7 -right-4 w-28 rotate-12 animate-flutuar [animation-delay:-3s] sm:w-36"
              >
                <TruffleArt topping="granulado" />
              </div>
              <h2 className="relative font-display text-3xl text-cacau-950 sm:text-4xl">
                Um presente que derrete corações
              </h2>
              <p className="relative mx-auto mt-4 max-w-xl text-cacau-700">
                Monte uma caixa com os sabores preferidos de quem você ama — perfeita para
                aniversários, datas especiais ou só para adoçar o dia.
              </p>
              <ButtonLink href="/produtos?categoria=presentes" className="relative mt-8" size="lg">
                Ver caixas para presente
              </ButtonLink>
            </div>
          </Reveal>
        </Container>
      </section>
    </PageTransition>
  );
}
