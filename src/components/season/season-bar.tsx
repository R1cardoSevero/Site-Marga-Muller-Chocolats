import Link from "next/link";
import { ArrowRightIcon } from "@/components/ui/icons";
import type { OrnamentName } from "@/config/seasons";
import { seasonHref, type ActiveSeason } from "@/lib/seasons";
import { Ornament } from "./ornament";
import { MotionToggle } from "./season-motion";

/**
 * Faixa da data comemorativa, acima do cabeçalho em todas as páginas da loja.
 * A faixa inteira é o link para a seção especial (ou para o catálogo, quando a
 * data ainda não tem produtos escolhidos). Rola junto com a página. À direita,
 * o botão que pausa os bichinhos e o que cai pela tela.
 */
export function SeasonBar({ season, preview = false }: { season: ActiveSeason; preview?: boolean }) {
  const { definition } = season;
  const icon = definition.icon;

  const content = (
    <span className="mx-auto flex min-h-10 max-w-6xl items-center justify-center gap-2.5 py-2 pl-4 pr-12 text-sm sm:gap-3 sm:px-14">
      <BarOrnament name={icon} />
      <span className="font-medium">{definition.bar}</span>
      <span className="hidden items-center gap-1 text-creme/80 underline decoration-transparent underline-offset-4 transition-colors group-hover:text-creme group-hover:decoration-current sm:inline-flex">
        {season.products.length > 0 ? "Ver a seleção" : "Ver produtos"}
        <ArrowRightIcon className="size-3.5 transition-transform duration-300 ease-suave group-hover:translate-x-0.5" />
      </span>
      <BarOrnament name={icon} flip />
    </span>
  );

  // Na prévia do painel, a faixa não leva a lugar nenhum.
  if (preview) return <div className="bg-temporada-escuro text-creme">{content}</div>;

  return (
    <div className="relative bg-temporada-escuro text-creme">
      <Link
        href={seasonHref(season)}
        className="group block outline-none focus-visible:outline-2 focus-visible:-outline-offset-4 focus-visible:outline-temporada-brilho"
      >
        {content}
      </Link>
      <MotionToggle className="absolute right-2 top-1/2 -translate-y-1/2 sm:right-4" />
    </div>
  );
}

/** O enfeite da data, no tom que aparece sobre a faixa escura. */
function BarOrnament({ name, flip }: { name: OrnamentName; flip?: boolean }) {
  return (
    <span
      aria-hidden
      className={flip ? "hidden -scale-x-100 sm:block" : "block"}
      style={{ "--temporada-1": "var(--temporada-brilho)" } as React.CSSProperties}
    >
      <Ornament name={name} tone={1} className="size-4 sm:size-[1.125rem]" />
    </span>
  );
}
