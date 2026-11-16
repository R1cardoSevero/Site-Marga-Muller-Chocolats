"use client";

import { useId } from "react";
import { cn } from "@/lib/cn";

/*
 * Ilustração de trufa numa forminha de papel dourada (SVG), usada enquanto
 * não há fotos reais. As formas são calculadas uma vez, de forma determinística,
 * para o HTML do servidor e do navegador serem idênticos.
 *
 * É Client Component só por causa do useId(): cada desenho precisa de ids
 * próprios para gradientes e recortes.
 */

const TRUFFLE_TOPPINGS = ["cacau", "fios", "fios-brancos", "granulado"] as const;
export type TruffleTopping = (typeof TRUFFLE_TOPPINGS)[number];

/** Escolhe uma cobertura fixa a partir de um texto (ex.: o slug do produto). */
function toppingFor(key: string): TruffleTopping {
  let hash = 0;
  for (const char of key) hash = (hash * 31 + char.charCodeAt(0)) >>> 0;
  return TRUFFLE_TOPPINGS[hash % TRUFFLE_TOPPINGS.length];
}

// ── Geometria (viewBox 0 0 200 200) ────────────────────────────────────────
const BODY =
  "M46 104C43 70 68 44 101 44C134 44 158 68 155 102C153 126 132 140 100 140C68 140 48 128 46 104Z";
const RIM = { cx: 100, cy: 126, rx: 64, ry: 12 };
const BASE = { cx: 100, cy: 174, rx: 46, ry: 7 };
const PLEATS = 14;

const fmt = (n: number) => Math.round(n * 10) / 10;
const onEllipse = (e: typeof RIM, t: number) =>
  [fmt(e.cx + e.rx * Math.cos(t)), fmt(e.cy + e.ry * Math.sin(t))] as const;

// Frente da forminha: da esquerda (t = π) à direita (t = 0), passando pela frente.
const ANGLES = Array.from({ length: PLEATS + 1 }, (_, i) => Math.PI - (i * Math.PI) / PLEATS);
const RIM_POINTS = ANGLES.map((t) => onEllipse(RIM, t));
const BASE_POINTS = ANGLES.map((t) => onEllipse(BASE, t));

/** Borda ondulada (cada prega forma uma ondinha) + parede até o fundo. */
const CUP_PATH = (() => {
  const [x0, y0] = RIM_POINTS[0];
  let d = `M${x0} ${y0}`;
  for (let i = 0; i < PLEATS; i++) {
    const [ax, ay] = RIM_POINTS[i];
    const [bx, by] = RIM_POINTS[i + 1];
    d += `Q${fmt((ax + bx) / 2)} ${fmt((ay + by) / 2 - 5)} ${bx} ${by}`;
  }
  const [rx, ry] = BASE_POINTS[PLEATS];
  const [lx, ly] = BASE_POINTS[0];
  return `${d}L${rx} ${ry}A${BASE.rx} ${BASE.ry} 0 0 1 ${lx} ${ly}Z`;
})();

/** Faixas alternadas que dão o efeito de pregas. */
const PLEAT_STRIPS = Array.from({ length: PLEATS }, (_, i) => i)
  .filter((i) => i % 2 === 0)
  .map((i) => {
    const [ax, ay] = RIM_POINTS[i];
    const [bx, by] = RIM_POINTS[i + 1];
    const [cx, cy] = BASE_POINTS[i + 1];
    const [dx, dy] = BASE_POINTS[i];
    return `${ax},${ay - 8} ${bx},${by - 8} ${cx},${cy + 2} ${dx},${dy + 2}`;
  });

function seededRandom(seed: number) {
  let value = seed;
  return () => {
    value = (value * 16807) % 2147483647;
    return (value - 1) / 2147483646;
  };
}

const random = seededRandom(11);
/** Pó de cacau: pontinhos claros no topo. */
const SPECKLES = Array.from({ length: 70 }, () => ({
  x: fmt(48 + random() * 106),
  y: fmt(46 + random() * 80),
  r: fmt(0.7 + random() * 1.3),
}));
/** Granulado: bastõezinhos espalhados. */
const SPRINKLES = Array.from({ length: 34 }, (_, i) => ({
  x: fmt(52 + random() * 96),
  y: fmt(50 + random() * 76),
  angle: Math.round(random() * 180),
  light: i % 3 === 0,
}));
/** Fio de chocolate indo e voltando sobre o topo (as voltas ficam fora da trufa e são recortadas). */
const DRIZZLE =
  "M36 56Q98 74 164 58Q102 86 36 76Q98 94 164 78Q102 104 36 96Q98 112 164 98";

/**
 * `topping` escolhe a cobertura; sem ele, `seed` (ex.: o slug do produto) sorteia
 * uma cobertura fixa, para cada produto ter sempre o mesmo desenho.
 */
export function TruffleArt({
  topping,
  seed = "",
  className,
}: {
  topping?: TruffleTopping;
  seed?: string;
  className?: string;
}) {
  const cover = topping ?? toppingFor(seed);
  const uid = useId().replace(/[^a-zA-Z0-9_-]/g, "");
  const id = (name: string) => `${name}-${uid}`;

  return (
    <svg viewBox="26 34 148 162" aria-hidden className={cn("block", className)}>
      <defs>
        <radialGradient id={id("sombra")}>
          <stop offset="0" style={{ stopColor: "var(--color-cacau-950)" }} stopOpacity="0.35" />
          <stop offset="1" style={{ stopColor: "var(--color-cacau-950)" }} stopOpacity="0" />
        </radialGradient>
        <radialGradient id={id("corpo")} cx="0.38" cy="0.3" r="0.78">
          <stop offset="0" style={{ stopColor: "var(--color-cacau-400)" }} />
          <stop offset="0.45" style={{ stopColor: "var(--color-cacau-700)" }} />
          <stop offset="1" style={{ stopColor: "var(--color-cacau-950)" }} />
        </radialGradient>
        <radialGradient id={id("brilho")}>
          <stop offset="0" style={{ stopColor: "var(--color-creme)" }} stopOpacity="0.55" />
          <stop offset="1" style={{ stopColor: "var(--color-creme)" }} stopOpacity="0" />
        </radialGradient>
        <linearGradient id={id("volume")} x1="0" x2="1">
          <stop offset="0" style={{ stopColor: "var(--color-cacau-950)" }} stopOpacity="0.45" />
          <stop offset="0.3" style={{ stopColor: "var(--color-cacau-950)" }} stopOpacity="0" />
          <stop offset="0.42" style={{ stopColor: "var(--color-creme)" }} stopOpacity="0.3" />
          <stop offset="0.55" style={{ stopColor: "var(--color-creme)" }} stopOpacity="0" />
          <stop offset="0.75" style={{ stopColor: "var(--color-cacau-950)" }} stopOpacity="0" />
          <stop offset="1" style={{ stopColor: "var(--color-cacau-950)" }} stopOpacity="0.5" />
        </linearGradient>
        <clipPath id={id("recorte-corpo")}>
          <path d={BODY} />
        </clipPath>
        <clipPath id={id("recorte-forminha")}>
          <path d={CUP_PATH} />
        </clipPath>
      </defs>

      {/* Sombra no chão */}
      <ellipse cx="100" cy="182" rx="66" ry="10" fill={`url(#${id("sombra")})`} />

      {/* Fundo da forminha (aparece atrás da trufa) */}
      <ellipse cx={RIM.cx} cy={RIM.cy} rx={RIM.rx} ry={RIM.ry} className="fill-dourado-escuro" />

      {/* Trufa */}
      <path d={BODY} fill={`url(#${id("corpo")})`} />
      <g clipPath={`url(#${id("recorte-corpo")})`}>
        {cover === "cacau" && (
          <>
            <path d={BODY} className="fill-cacau-500/30" />
            {SPECKLES.map((s, i) => (
              <circle key={i} cx={s.x} cy={s.y} r={s.r} className="fill-cacau-300/60" />
            ))}
          </>
        )}
        {(cover === "fios" || cover === "fios-brancos") && (
          <path
            d={DRIZZLE}
            fill="none"
            strokeWidth="3.2"
            strokeLinecap="round"
            strokeLinejoin="round"
            className={cover === "fios" ? "stroke-cacau-300" : "stroke-creme"}
          />
        )}
        {cover === "granulado" &&
          SPRINKLES.map((s, i) => (
            <rect
              key={i}
              x={s.x - 3.5}
              y={s.y - 1.3}
              width="7"
              height="2.6"
              rx="1.3"
              transform={`rotate(${s.angle} ${s.x} ${s.y})`}
              className={s.light ? "fill-creme" : "fill-dourado"}
            />
          ))}
      </g>
      <ellipse
        cx="80"
        cy="68"
        rx="20"
        ry="12"
        transform="rotate(-28 80 68)"
        fill={`url(#${id("brilho")})`}
      />
      <path
        d="M150 106C145 120 134 128 120 132"
        fill="none"
        strokeWidth="2"
        strokeLinecap="round"
        className="stroke-cacau-400/25"
      />

      {/* Frente da forminha, com pregas e volume */}
      <path d={CUP_PATH} className="fill-dourado" />
      <g clipPath={`url(#${id("recorte-forminha")})`}>
        {PLEAT_STRIPS.map((points) => (
          <polygon key={points} points={points} className="fill-dourado-escuro/45" />
        ))}
        <rect x="30" y="100" width="140" height="90" fill={`url(#${id("volume")})`} />
      </g>
      <path d={CUP_PATH} fill="none" strokeWidth="1" className="stroke-dourado-escuro/60" />
    </svg>
  );
}
