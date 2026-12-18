import type { SeasonDefinition } from "@/config/seasons";
import { cn } from "@/lib/cn";
import { Ornament } from "./ornament";

/** Amostra da data no painel: o enfeite dela sobre a cor da faixa. */
export function SeasonSwatch({ season, className }: { season: SeasonDefinition; className?: string }) {
  return (
    <span
      aria-hidden
      data-season={season.slug}
      className={cn(
        "flex size-11 shrink-0 items-center justify-center rounded-xl bg-temporada-escuro",
        className,
      )}
    >
      <span style={{ "--temporada-1": "var(--temporada-brilho)" } as React.CSSProperties}>
        <Ornament name={season.icon} tone={1} className="size-6" />
      </span>
    </span>
  );
}
