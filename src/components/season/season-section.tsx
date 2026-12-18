import { Reveal } from "@/components/motion/reveal";
import { ProductGrid } from "@/components/product/product-grid";
import { cn } from "@/lib/cn";
import type { ActiveSeason } from "@/lib/seasons";
import { Garland } from "./garland";
import { Ornament, type Tone } from "./ornament";

/*
 * Seção especial da data comemorativa na página inicial (âncora #especial):
 * fundo claro na cor da data, guirlanda no topo e os produtos escolhidos no
 * painel. Sem produtos escolhidos, não aparece.
 */

const CORNER: { position: string; tone: Tone }[] = [
  { position: "right-[4%] top-16 w-12 rotate-12 sm:w-16", tone: 1 },
  { position: "right-[14%] top-24 w-7 -rotate-12 sm:w-9", tone: 2 },
  { position: "right-[9%] top-36 w-5 rotate-6 sm:w-6", tone: 3 },
];

export function SeasonSection({ season, preview = false }: { season: ActiveSeason; preview?: boolean }) {
  if (season.products.length === 0) return null;
  const { definition } = season;

  return (
    <section
      id={preview ? undefined : "especial"}
      aria-labelledby={preview ? undefined : "especial-titulo"}
      className="relative scroll-mt-16 overflow-hidden border-b border-borda bg-temporada-claro pb-14 pt-20 sm:scroll-mt-20 sm:pb-20 sm:pt-24"
    >
      <Garland season={definition} place="secao" className="absolute inset-x-0 top-0" />

      {/* Enfeites soltos no canto, só a partir do tablet (no celular, a guirlanda basta). */}
      <div aria-hidden className="pointer-events-none absolute inset-0 hidden md:block">
        {CORNER.map(({ position, tone }, index) => (
          <div key={position} className={cn("absolute opacity-90", position)}>
            <div className="animate-flutuar" style={{ animationDelay: `-${index * 1.7}s` }}>
              <Ornament
                name={definition.ornaments[(index + 1) % definition.ornaments.length]}
                tone={tone}
                className="w-full"
              />
            </div>
          </div>
        ))}
      </div>

      <div className="relative mx-auto w-full max-w-6xl px-4 sm:px-6 lg:px-8">
        <Reveal className="max-w-2xl md:pr-24">
          <h2
            id={preview ? undefined : "especial-titulo"}
            className="font-display text-3xl text-cacau-950 sm:text-4xl"
          >
            {season.title}
          </h2>
          {season.description && (
            <p className="mt-3 leading-relaxed text-cacau-700 sm:mt-4">{season.description}</p>
          )}
        </Reveal>
        <div className="mt-8 sm:mt-10">
          {/* Sem "morph": os mesmos produtos podem estar também em "Escolhas da Marga". */}
          <ProductGrid products={season.products} morph={false} />
        </div>
      </div>
    </section>
  );
}
