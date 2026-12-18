import type { Garland as GarlandSpec, OrnamentName, SeasonDefinition } from "@/config/seasons";
import { cn } from "@/lib/cn";
import { FILL, Ornament, type Tone } from "./ornament";

/*
 * Guirlanda da data comemorativa: uma faixa decorativa que se repete na largura
 * toda (um <pattern> de SVG). Vai no topo da página inicial (fundo escuro) e no
 * topo da seção especial (fundo claro).
 *
 * O id do <pattern> vem do lugar (topo/secao): cada lugar aparece uma vez por página.
 */

type Place = "topo" | "secao";

const HEIGHT = 50;
const TONES: Tone[] = [1, 2, 3, 4];

/** Cordão: escuro sobre o claro, cacau claro sobre o escuro. */
const CORD: Record<Place, string> = {
  topo: "stroke-cacau-300/45",
  secao: "stroke-cacau-400/70",
};

/** Ponto de uma curva quadrática (para pendurar coisas no cordão). */
function quad(t: number, p0: number, c: number, p2: number) {
  return (1 - t) * (1 - t) * p0 + 2 * (1 - t) * t * c + t * t * p2;
}

/* ── Festão: cordão em ondas com um enfeite pendurado em cada onda ─────── */
function Festao({ hang, peak, place }: { hang: OrnamentName[]; peak?: OrnamentName; place: Place }) {
  const segment = 78;
  const count = 6;
  const top = 6;
  const dip = 22; // ponto de controle: a onda desce até ~14
  const width = segment * count;
  const cord = Array.from({ length: count }, (_, i) => {
    const x = i * segment;
    return `M${x} ${top}Q${x + segment / 2} ${dip} ${x + segment} ${top}`;
  }).join("");

  return (
    <>
      <path className={cn("fill-none", CORD[place])} strokeWidth={1.2} d={cord} />
      {Array.from({ length: count }, (_, i) => {
        const cx = i * segment + segment / 2;
        const lowest = quad(0.5, top, dip, top);
        const size = 23;
        return (
          <g key={i}>
            <path className={cn("fill-none", CORD[place])} strokeWidth={1} d={`M${cx} ${lowest}V${lowest + 4}`} />
            <Ornament
              name={hang[i % hang.length]}
              tone={TONES[i % TONES.length]}
              x={cx - size / 2}
              y={lowest + 3}
              size={size}
            />
            {peak && (
              <Ornament
                name={peak}
                tone={TONES[(i + 2) % TONES.length]}
                x={i * segment - 8.5}
                y={-1.5}
                size={17}
              />
            )}
          </g>
        );
      })}
      {/* O enfeite do pico na emenda do padrão aparece inteiro do outro lado. */}
      {peak && <Ornament name={peak} tone={TONES[(count + 2) % TONES.length]} x={width - 8.5} y={-1.5} size={17} />}
    </>
  );
}

/* ── Calda de chocolate escorrendo (Dia do Chocolate) ──────────────────── */
const DRIPS = [
  { cx: 214, w: 5, length: 22 },
  { cx: 174, w: 3.5, length: 12 },
  { cx: 128, w: 6, length: 32 },
  { cx: 80, w: 4, length: 16 },
  { cx: 36, w: 5, length: 26 },
];
const DRIP_PATH = (() => {
  const base = 7;
  let d = `M0 0H240V${base}`;
  for (const { cx, w, length } of DRIPS) {
    const bottom = base + length;
    d += `L${cx + w + 4} ${base}Q${cx + w} ${base} ${cx + w} ${base + 4}V${bottom - w}`;
    d += `A${w} ${w} 0 0 1 ${cx - w} ${bottom - w}V${base + 4}Q${cx - w} ${base} ${cx - w - 4} ${base}`;
  }
  return `${d}L0 ${base}Z`;
})();

function Calda({ place }: { place: Place }) {
  return (
    <>
      <path className={place === "topo" ? "fill-cacau-600" : "fill-cacau-800"} d={DRIP_PATH} />
      <path
        className="fill-none stroke-creme/20"
        strokeWidth={1.4}
        strokeLinecap="round"
        d="M126 14v12M212 12v8M34 12v10"
      />
    </>
  );
}

/* ── Confete (Dia das Crianças) ───────────────────────────────────────── */
const CONFETTI = [
  { x: 8, y: 10, shape: "rect", rotate: 24 },
  { x: 30, y: 28, shape: "dot" },
  { x: 48, y: 8, shape: "dot" },
  { x: 66, y: 22, shape: "rect", rotate: -30 },
  { x: 88, y: 34, shape: "rect", rotate: 60 },
  { x: 104, y: 12, shape: "dot" },
  { x: 124, y: 26, shape: "rect", rotate: 12 },
  { x: 146, y: 6, shape: "rect", rotate: -48 },
  { x: 160, y: 32, shape: "dot" },
  { x: 182, y: 16, shape: "rect", rotate: 36 },
  { x: 204, y: 30, shape: "dot" },
  { x: 216, y: 8, shape: "rect", rotate: -18 },
] as const;

function Confete() {
  return (
    <>
      {CONFETTI.map((piece, index) => {
        const tone = FILL[TONES[index % TONES.length]];
        return piece.shape === "dot" ? (
          <circle key={index} className={tone} cx={piece.x} cy={piece.y} r="2.6" />
        ) : (
          <rect
            key={index}
            className={tone}
            x={piece.x - 4}
            y={piece.y - 1.4}
            width="8"
            height="2.8"
            rx=".7"
            transform={`rotate(${piece.rotate} ${piece.x} ${piece.y})`}
          />
        );
      })}
    </>
  );
}

const TILE_WIDTH: Record<GarlandSpec["style"], number> = {
  festao: 78 * 6,
  calda: 240,
  confete: 232,
};

export function Garland({
  season,
  place,
  className,
}: {
  season: SeasonDefinition;
  place: Place;
  className?: string;
}) {
  const spec = season.garland;
  const id = `guirlanda-${place}`;

  return (
    <svg
      aria-hidden
      width="100%"
      height={HEIGHT}
      className={cn("pointer-events-none block", className)}
    >
      <defs>
        <pattern id={id} width={TILE_WIDTH[spec.style]} height={HEIGHT} patternUnits="userSpaceOnUse">
          {spec.style === "festao" && <Festao hang={spec.hang} peak={spec.peak} place={place} />}
          {spec.style === "calda" && <Calda place={place} />}
          {spec.style === "confete" && <Confete />}
        </pattern>
      </defs>
      <rect width="100%" height={HEIGHT} fill={`url(#${id})`} />
    </svg>
  );
}
