import type { FlyerName, MascotName, SeasonDefinition } from "@/config/seasons";
import { cn } from "@/lib/cn";
import { Trufinhas, TrufaConfeiteira } from "./characters/chocolate";
import { Baloes, Dinossauro } from "./characters/criancas";
import { BeijaFlor, Buque } from "./characters/maes";
import { BonecoDeNeve, Treno } from "./characters/natal";
import { Passarinhos, UrsinhoCoracao } from "./characters/namorados";
import { Aviao, Ursos } from "./characters/pais";
import { Coelho, Pintinho } from "./characters/pascoa";
import { SceneBox } from "./season-motion";

/*
 * Bichinhos animados da data no topo da página inicial (e na prévia do painel):
 * - SeasonFlyer atravessa o topo de tempos em tempos, por trás do texto;
 * - SeasonMascot fica ao lado das trufas, piscando, acenando ou pulando.
 * Fora da tela, param; com "reduzir movimento", o que voa não aparece e o
 * mascote fica parado. Os movimentos ficam em globals.css (animate-voar...).
 */

type Art = (props: { className?: string }) => React.ReactNode;

/**
 * route: voo (atravessa o alto), pairar (atravessa parando no ar), pulo
 * (atravessa o pé do topo, pulando) ou subida (sobe de baixo, de viés).
 * size: largura do bichinho em --voo (e a altura em --voo-alto, na subida).
 */
const FLYERS: Record<FlyerName, { Art: Art; route: "voo" | "pairar" | "pulo" | "subida"; size: string; hop?: boolean }> = {
  treno: { Art: Treno, route: "voo", size: "[--voo:11rem] sm:[--voo:17rem]" },
  coelho: { Art: Coelho, route: "pulo", size: "[--voo:4rem] sm:[--voo:5.5rem]", hop: true },
  "beija-flor": { Art: BeijaFlor, route: "pairar", size: "[--voo:5.5rem] sm:[--voo:8rem]" },
  passarinhos: { Art: Passarinhos, route: "voo", size: "[--voo:7.5rem] sm:[--voo:11rem]" },
  aviao: { Art: Aviao, route: "voo", size: "[--voo:15rem] sm:[--voo:21rem]" },
  baloes: {
    Art: Baloes,
    route: "subida",
    size: "[--voo:4.75rem] [--voo-alto:8rem] sm:[--voo:6.25rem] sm:[--voo-alto:10.5rem]",
  },
  trufinhas: { Art: Trufinhas, route: "pulo", size: "[--voo:7.5rem] sm:[--voo:11rem]" },
};

const MASCOTS: Record<MascotName, { Art: Art; size: string; bounce?: boolean }> = {
  "boneco-de-neve": { Art: BonecoDeNeve, size: "w-[29%]" },
  pintinho: { Art: Pintinho, size: "w-[27%]", bounce: true },
  buque: { Art: Buque, size: "w-[30%]" },
  "ursinho-coracao": { Art: UrsinhoCoracao, size: "w-[28%]" },
  ursos: { Art: Ursos, size: "w-[40%]" },
  dinossauro: { Art: Dinossauro, size: "w-[33%]", bounce: true },
  "trufa-confeiteira": { Art: TrufaConfeiteira, size: "w-[28%]", bounce: true },
};

export function SeasonFlyer({ season }: { season: SeasonDefinition }) {
  const { Art, route, size, hop } = FLYERS[season.scene.flyer];
  const art = <Art className="w-full" />;

  return (
    <SceneBox loose className={cn("pointer-events-none absolute inset-0 overflow-hidden motion-reduce:hidden", size)}>
      {route === "subida" ? (
        <div className="absolute inset-0 animate-subir [animation-delay:2.5s]">
          <div className="absolute left-[6%] top-full w-(--voo)">
            <div className="origin-top animate-balancar [animation-duration:3.4s]">{art}</div>
          </div>
        </div>
      ) : (
        <div
          className={cn(
            "absolute inset-x-0 [animation-delay:2s]",
            route === "pulo" ? "bottom-2 sm:bottom-4" : "top-12 sm:top-16",
            route === "pairar" ? "animate-pairar" : "animate-voar",
          )}
        >
          <div className={cn("absolute right-full w-(--voo)", route === "pulo" ? "bottom-0" : "top-0")}>
            {route === "pulo" ? (
              hop ? (
                <div className="origin-bottom animate-saltar">{art}</div>
              ) : (
                art
              )
            ) : (
              <div className="animate-flutuar [animation-duration:3.2s]">{art}</div>
            )}
          </div>
        </div>
      )}
    </SceneBox>
  );
}

export function SeasonMascot({ season, className }: { season: SeasonDefinition; className?: string }) {
  const { Art, size, bounce } = MASCOTS[season.scene.mascot];
  return (
    <SceneBox className={cn("absolute", size, className)}>
      <div className="animate-aparecer [animation-delay:1.1s]">
        <div className={bounce ? "animate-saltitar" : undefined}>
          <Art className="w-full overflow-visible" />
        </div>
      </div>
    </SceneBox>
  );
}
