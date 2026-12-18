import type { ParticleName } from "@/config/seasons";
import { cn } from "@/lib/cn";
import { heartPath } from "./characters/parts";
import { FILL, type Tone } from "./ornament";
import { SceneBox } from "./season-motion";

/*
 * O que cai (ou sobe) no topo da página inicial enquanto a data está no ar:
 * neve no Natal, pétalas na Páscoa e no Dia das Mães, corações subindo no Dia
 * dos Namorados... Só no topo (por trás do texto), nunca por cima dos
 * produtos. Somem com "reduzir movimento" e quando a pessoa pausa as
 * animações (botão na faixa da data). O caminho é medido pela caixa do topo
 * (container de tamanho, unidades cqh em globals.css).
 *
 * Posições e tempos vêm de um sorteio fixo (mesma semente), para o HTML do
 * servidor e o do navegador serem iguais.
 */

/* Neve vem em mais quantidade; o resto, em menos. */
const COUNT: Record<ParticleName, number> = {
  neve: 28,
  petalas: 18,
  coracoes: 14,
  estrelas: 14,
  confete: 20,
  granulado: 18,
};
const MAX = Math.max(...Object.values(COUNT));

function seeded(seed: number) {
  let state = seed * 9301 + 49297;
  return () => {
    state = (state * 9301 + 49297) % 233280;
    return state / 233280;
  };
}

const PARTICLES = Array.from({ length: MAX }, (_, i) => {
  const random = seeded(i + 7);
  return {
    // Espalhados pela largura em ordem embaralhada (o índice 7 cai longe do 6).
    left: Math.round((((i * 13) % MAX) + random()) * (100 / MAX)),
    size: 0.6 + random() * 0.5,
    duration: 12 + random() * 9,
    delay: random() * 21,
    sway: 2.4 + random() * 2.2,
    drift: 0.5 + random() * 1.1,
    spin: 5 + random() * 6,
    tone: ((i % 4) + 1) as Tone,
  };
});

const SNOWFLAKE = "M8 1.6v12.8M2.46 4.8l11.08 6.4M2.46 11.2l11.08-6.4";
const STAR = "M8 1.2l1.9 4.3 4.7.5-3.5 3.2 1 4.6L8 11.4l-4.1 2.4 1-4.6L1.4 6l4.7-.5z";
const SPRINKLES = ["fill-cacau-800", "fill-dourado", "fill-cacau-400", "fill-rosado"];

function Shape({ name, index, tone }: { name: ParticleName; index: number; tone: Tone }) {
  switch (name) {
    case "neve":
      return index % 3 === 0 ? (
        <>
          <path className="fill-none stroke-neve-sombra" strokeWidth={2.8} strokeLinecap="round" d={SNOWFLAKE} />
          <path className="fill-none stroke-neve" strokeWidth={1.3} strokeLinecap="round" d={SNOWFLAKE} />
        </>
      ) : (
        <circle className="fill-neve stroke-neve-sombra" strokeWidth={1} cx="8" cy="8" r={index % 2 ? 4.8 : 6} />
      );
    case "petalas":
      return <path className={FILL[tone]} d="M8 1c3.6 2.8 4.8 7 0 14C3.2 8 4.4 3.8 8 1z" />;
    case "coracoes":
      return <path className={FILL[tone === 4 ? 1 : tone]} d={heartPath(8, 8.6, 15)} />;
    case "estrelas":
      return <path className={FILL[tone]} d={STAR} />;
    case "confete":
      return index % 2 ? (
        <rect className={FILL[tone]} x="5" y="2" width="6" height="12" rx="1.2" />
      ) : (
        <circle className={FILL[tone]} cx="8" cy="8" r="4.4" />
      );
    case "granulado":
      return <rect className={SPRINKLES[index % SPRINKLES.length]} x="6.4" y="2" width="3.2" height="12" rx="1.6" />;
  }
}

export function SeasonParticles({ name }: { name: ParticleName }) {
  const rising = name === "coracoes";

  return (
    <SceneBox
      loose
      className="pointer-events-none absolute inset-0 overflow-hidden [container-type:size] motion-reduce:hidden"
    >
      {PARTICLES.slice(0, COUNT[name]).map((particle, index) => (
        <div
          key={index}
          className={cn(
            "absolute top-0",
            rising ? "animate-subir-solto" : "animate-cair",
            // No celular, metade: a tela é menor e o conteúdo vem primeiro.
            index % 2 === 1 && "max-sm:hidden",
          )}
          style={{
            left: `${particle.left}%`,
            animationDuration: `${(particle.duration * (rising ? 1.2 : 1)).toFixed(1)}s`,
            animationDelay: `-${particle.delay.toFixed(1)}s`,
          }}
        >
          <div
            className="animate-oscilar"
            style={
              {
                animationDuration: `${particle.sway.toFixed(1)}s`,
                "--deriva": `${particle.drift.toFixed(2)}rem`,
              } as React.CSSProperties
            }
          >
            <svg
              viewBox="0 0 16 16"
              className={cn(
                "overflow-visible",
                // Corações não giram; da neve, só os flocos.
                (name === "neve" ? index % 3 === 0 : !rising) && "animate-rodopiar",
              )}
              style={{ width: `${particle.size.toFixed(2)}rem`, animationDuration: `${particle.spin.toFixed(1)}s` }}
            >
              <Shape name={name} index={index} tone={particle.tone} />
            </svg>
          </div>
        </div>
      ))}
    </SceneBox>
  );
}
