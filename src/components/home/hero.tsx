import Image from "next/image";
import { Garland } from "@/components/season/garland";
import { Ornament, type Tone } from "@/components/season/ornament";
import { SeasonParticles } from "@/components/season/season-particles";
import { SeasonFlyer, SeasonMascot } from "@/components/season/season-scene";
import { ButtonLink } from "@/components/ui/button";
import { Container } from "@/components/ui/container";
import { cn } from "@/lib/cn";
import { seasonHref, type ActiveSeason } from "@/lib/seasons";

/*
 * Topo da página inicial: o texto à esquerda e, ao fundo, do lado direito, a
 * foto da Marga de dólmã, esmaecida no marrom do topo. Com uma data
 * comemorativa no ar, ganha a guirlanda da data, um bichinho que atravessa o
 * topo de tempos em tempos (por trás do texto), o que é da data caindo (neve,
 * pétalas...; só aqui, longe dos produtos), o mascote e enfeites flutuando
 * (longe do rosto da Marga), o título da data e o botão para a seção especial.
 * O painel (/admin) usa o mesmo componente na prévia.
 */

/* Foto da Marga (public/fotos/marga.webp, 635×1460, sem EXIF). */
function MargaPhoto() {
  return (
    <div aria-hidden className="pointer-events-none absolute inset-y-0 right-0 w-[88%] sm:w-[62%] md:w-[54%] lg:w-1/2">
      <Image
        src="/fotos/marga.webp"
        alt=""
        fill
        loading="eager"
        sizes="(min-width: 1024px) 50vw, (min-width: 768px) 54vw, (min-width: 640px) 62vw, 88vw"
        className="animate-aparecer object-cover object-[50%_14%] opacity-30 sm:opacity-40 md:opacity-60"
      />
      {/* Esmaece para o lado do texto e para baixo, até sumir no marrom do topo. */}
      <div className="absolute inset-0 bg-linear-to-r from-cacau-950 via-cacau-950/55 to-cacau-950/5" />
      <div className="absolute inset-x-0 bottom-0 h-2/5 bg-linear-to-t from-cacau-950 to-transparent" />
    </div>
  );
}

const HERO_SPARKLES = [
  "left-[4%] top-[70%]",
  "left-[40%] top-[2%]",
  "left-[88%] top-[24%]",
  "left-[72%] top-[86%]",
];

/* Onde flutuam os enfeites da data (caixa no pé da coluna da direita, abaixo
   do rosto da Marga). O canto de baixo, à direita, é do mascote. */
const SEASON_SPOTS = [
  { position: "-left-[3%] top-[2%] w-[13%] -rotate-12", delay: 700, duration: 7.5 },
  { position: "left-[86%] -top-[3%] w-[12%] rotate-12", delay: 850, duration: 8.2 },
  { position: "-left-[1%] top-[62%] w-[10%] rotate-6", delay: 1000, duration: 7.2 },
] as const;
const SPOT_TONES: Tone[] = [1, 2, 3];

function HeroArt({ season }: { season: ActiveSeason }) {
  return (
    <div
      aria-hidden
      className="relative mx-auto aspect-[2/1] w-full max-w-[18rem] sm:max-w-[22rem] md:aspect-[6/5] md:max-w-md md:self-end"
    >
      {HERO_SPARKLES.map((position, index) => (
        <span
          key={position}
          className={cn("absolute size-1.5 animate-cintilar rounded-full bg-dourado", position)}
          style={{ animationDelay: `${index * 0.75}s` }}
        />
      ))}
      {SEASON_SPOTS.map(({ position, delay, duration }, index) => (
        <div
          key={position}
          className={cn("absolute animate-aparecer", position)}
          style={{ animationDelay: `${delay}ms` }}
        >
          <div
            className="animate-flutuar"
            style={{ animationDuration: `${duration}s`, animationDelay: `-${delay * 3}ms` }}
          >
            <Ornament
              name={season.definition.ornaments[index % season.definition.ornaments.length]}
              tone={SPOT_TONES[index]}
              className="w-full drop-shadow-[0_6px_10px_rgb(0_0_0/0.25)]"
            />
          </div>
        </div>
      ))}
      <SeasonMascot season={season.definition} className="-right-[3%] -bottom-[5%]" />
    </div>
  );
}

export function Hero({
  season,
  preview = false,
}: {
  season: ActiveSeason | null;
  /** Na prévia do painel, o título não é o <h1> da página. */
  preview?: boolean;
}) {
  const hero = season?.definition.hero;
  const hasSpecial = season !== null && season.products.length > 0;
  const Title = preview ? "p" : "h1";

  return (
    <section className="relative overflow-hidden bg-cacau-950 text-creme">
      <MargaPhoto />
      {season && <SeasonParticles name={season.definition.scene.particles} />}
      {season && <SeasonFlyer season={season.definition} />}
      {season && <Garland season={season.definition} place="topo" className="absolute inset-x-0 top-0" />}
      <Container
        className={cn(
          "relative grid items-center gap-8 pb-12 sm:gap-10 sm:py-24 md:min-h-[36rem] md:grid-cols-2 md:gap-12 md:py-28",
          // Com data no ar, o celular ganha uma faixa no alto para o bichinho que atravessa.
          season ? "pt-28" : "pt-12",
        )}
      >
        <div>
          <Title className="animate-surgir font-display text-4xl leading-tight sm:text-5xl lg:text-6xl">
            {hero?.title ?? "Trufas feitas à mão pela Marga."}
          </Title>
          <p className="mt-5 max-w-md animate-surgir text-cacau-200 [animation-delay:100ms] sm:mt-6">
            {hero?.text ??
              "Trufas, mini trufas e docinhos gourmet por cento, para festas e encomendas. Você recebe em casa ou retira com a gente."}
          </p>
          <div className="mt-8 flex animate-surgir flex-wrap gap-3 [animation-delay:200ms] sm:mt-10">
            {hasSpecial ? (
              <>
                <ButtonLink href={seasonHref(season)} variant="accent" size="lg" data-acumula="botao" className="relative">
                  {season.definition.hero.cta}
                </ButtonLink>
                <ButtonLink href="/produtos" variant="outline-light" size="lg" data-acumula="botao" data-neve="2" className="relative">
                  Todos os produtos
                </ButtonLink>
              </>
            ) : (
              <>
                <ButtonLink href="/produtos" variant="accent" size="lg" data-acumula="botao" className="relative">
                  Ver produtos
                </ButtonLink>
                <ButtonLink href="/sobre" variant="outline-light" size="lg" data-acumula="botao" data-neve="2" className="relative">
                  Conheça a Marga
                </ButtonLink>
              </>
            )}
          </div>
        </div>

        {season && <HeroArt season={season} />}
      </Container>
    </section>
  );
}
