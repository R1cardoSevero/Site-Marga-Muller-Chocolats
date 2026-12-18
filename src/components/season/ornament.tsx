import type { OrnamentName } from "@/config/seasons";

/*
 * Enfeites das datas comemorativas, desenhados em SVG (caixa de 24 × 24).
 * Uma linguagem só: formas cheias e macias na cor da data, com um brilho ou
 * um detalhe em creme. As cores vêm de --temporada-1..4 (globals.css), então
 * o mesmo desenho muda de cor conforme a data no ar.
 *
 * `tone` escolhe a cor principal (1 a 4); enfeites de duas cores usam a
 * seguinte como segunda. Funciona sozinho (<Ornament className="size-6" />)
 * ou dentro de outro SVG (x, y, size), como na guirlanda.
 */

export type Tone = 1 | 2 | 3 | 4;

export const FILL: Record<Tone, string> = {
  1: "fill-temporada-1",
  2: "fill-temporada-2",
  3: "fill-temporada-3",
  4: "fill-temporada-4",
};
const STROKE: Record<Tone, string> = {
  1: "stroke-temporada-1",
  2: "stroke-temporada-2",
  3: "stroke-temporada-3",
  4: "stroke-temporada-4",
};
const next = (tone: Tone) => ((tone % 4) + 1) as Tone;

const round = (n: number) => Math.round(n * 100) / 100;
const polar = (radius: number, degrees: number, cx = 12, cy = 12) => {
  const angle = (degrees * Math.PI) / 180;
  return [round(cx + radius * Math.cos(angle)), round(cy + radius * Math.sin(angle))] as const;
};

/* Floco de neve: três hastes e um "v" na ponta de cada braço. */
const SNOWFLAKE = [0, 60, 120, 180, 240, 300]
  .map((deg) => {
    const [x, y] = polar(9, deg - 90);
    const [bx, by] = polar(5.6, deg - 90);
    const [l1, l2] = polar(2.4, deg - 90 - 55, bx, by);
    const [r1, r2] = polar(2.4, deg - 90 + 55, bx, by);
    return `M12 12L${x} ${y}M${l1} ${l2}L${bx} ${by}L${r1} ${r2}`;
  })
  .join("");

/* Flor: cinco pétalas em volta do miolo. */
const PETALS = Array.from({ length: 5 }, (_, i) => polar(5.2, i * 72 - 90));

const SHAPES: Record<OrnamentName, (tone: Tone) => React.ReactNode> = {
  coracao: (tone) => (
    <>
      <path
        className={FILL[tone]}
        d="M12 20.6c-.4 0-.8-.1-1.1-.4C7.3 17.1 3 13.7 3 9.4 3 6.4 5.3 4 8.1 4c1.6 0 3 .8 3.9 2.1C12.9 4.8 14.3 4 15.9 4 18.7 4 21 6.4 21 9.4c0 4.3-4.3 7.7-7.9 10.8-.3.3-.7.4-1.1.4z"
      />
      <ellipse className="fill-creme/35" cx="7.6" cy="8.6" rx="1.6" ry="2.2" transform="rotate(-30 7.6 8.6)" />
    </>
  ),
  ovo: (tone) => (
    <>
      <path
        className={FILL[tone]}
        d="M12 2.5C8 2.5 5 8.6 5 13.6c0 4.3 3.1 7.9 7 7.9s7-3.6 7-7.9c0-5-3-11.1-7-11.1z"
      />
      <path
        className="fill-none stroke-creme/80"
        strokeWidth={1.4}
        strokeLinecap="round"
        strokeLinejoin="round"
        d="M5.6 11.6l2.1-1.6 2.1 1.6 2.2-1.6 2.1 1.6 2.1-1.6 2.2 1.6"
      />
      <circle className="fill-creme/70" cx="8.6" cy="15.4" r=".95" />
      <circle className="fill-creme/70" cx="12" cy="16.2" r=".95" />
      <circle className="fill-creme/70" cx="15.4" cy="15.4" r=".95" />
    </>
  ),
  coelho: (tone) => (
    <>
      <ellipse className={FILL[tone]} cx="9" cy="7.4" rx="2.4" ry="5.6" transform="rotate(-12 9 7.4)" />
      <ellipse className={FILL[tone]} cx="15" cy="7.4" rx="2.4" ry="5.6" transform="rotate(12 15 7.4)" />
      <ellipse className="fill-creme/55" cx="9" cy="7.4" rx="1" ry="3.7" transform="rotate(-12 9 7.4)" />
      <ellipse className="fill-creme/55" cx="15" cy="7.4" rx="1" ry="3.7" transform="rotate(12 15 7.4)" />
      <circle className={FILL[tone]} cx="12" cy="15.6" r="6.2" />
      <circle className="fill-cacau-950/70" cx="9.7" cy="14.8" r=".85" />
      <circle className="fill-cacau-950/70" cx="14.3" cy="14.8" r=".85" />
      <ellipse className={FILL[next(tone)]} cx="12" cy="17" rx="1.1" ry=".8" />
    </>
  ),
  flor: (tone) => (
    <>
      {PETALS.map(([cx, cy]) => (
        <circle key={`${cx}-${cy}`} className={FILL[tone]} cx={cx} cy={cy} r="4.3" />
      ))}
      <circle className="fill-creme/90" cx="12" cy="12" r="2.9" />
      <circle className={FILL[next(tone)]} cx="12" cy="12" r="1.5" />
    </>
  ),
  folha: (tone) => (
    <>
      <path className={FILL[tone]} d="M4.5 19.5C4.5 10 10 4.5 19.5 4.5c0 9.5-5.5 15-15 15z" />
      <path
        className="fill-none stroke-creme/50"
        strokeWidth={1.2}
        strokeLinecap="round"
        d="M5.4 18.6 15.6 8.4M9.6 14.4l-.4-3.2M12.4 11.6l2.8.6"
      />
    </>
  ),
  estrela: (tone) => (
    <>
      <path
        className={FILL[tone]}
        strokeLinejoin="round"
        d="M12 2.6l2.7 5.9 6.4.7-4.8 4.4 1.4 6.4L12 16.7 6.3 20l1.4-6.4-4.8-4.4 6.4-.7z"
      />
      <path className="fill-creme/30" d="M12 2.6l2.7 5.9L12 12z" />
    </>
  ),
  brilho: (tone) => (
    <path
      className={FILL[tone]}
      d="M12 2c.7 5.6 2.9 8.6 10 10-7.1 1.4-9.3 4.4-10 10-.7-5.6-2.9-8.6-10-10 7.1-1.4 9.3-4.4 10-10z"
    />
  ),
  bola: (tone) => (
    <>
      <circle
        className="fill-none stroke-temporada-3"
        strokeWidth={1.2}
        cx="12"
        cy="3.4"
        r="1.4"
      />
      <rect className="fill-temporada-3" x="9.8" y="4.6" width="4.4" height="2.8" rx=".7" />
      <circle className={FILL[tone]} cx="12" cy="14.4" r="7.6" />
      <path
        className="fill-none stroke-creme/60"
        strokeWidth={1.2}
        strokeLinecap="round"
        d="M4.7 13.4c4.7 1.9 9.9 1.9 14.6 0"
      />
      <circle className="fill-creme/35" cx="9.2" cy="11" r="1.9" />
    </>
  ),
  azevinho: (tone) => (
    <>
      <path className={FILL[next(tone)]} d="M12 13C8.8 13 4.4 11 2.4 6.4 7 5.7 11 8.1 12 13z" />
      <path className={FILL[next(tone)]} d="M12 13c3.2 0 7.6-2 9.6-6.6C17 5.7 13 8.1 12 13z" />
      <path
        className="fill-none stroke-creme/45"
        strokeWidth={1}
        strokeLinecap="round"
        d="M11.4 12.2C9 10.2 6.4 8.4 3.8 7.2M12.6 12.2c2.4-2 5-3.8 7.6-5"
      />
      <circle className={FILL[tone]} cx="10" cy="14.6" r="2.3" />
      <circle className={FILL[tone]} cx="14" cy="14.6" r="2.3" />
      <circle className={FILL[tone]} cx="12" cy="17.9" r="2.3" />
      <circle className="fill-creme/45" cx="9.3" cy="13.9" r=".6" />
      <circle className="fill-creme/45" cx="13.3" cy="13.9" r=".6" />
    </>
  ),
  floco: (tone) => (
    <path
      className={`fill-none ${STROKE[tone]}`}
      strokeWidth={1.8}
      strokeLinecap="round"
      strokeLinejoin="round"
      d={SNOWFLAKE}
    />
  ),
  confete: () => (
    <>
      <rect className="fill-temporada-1" x="2.6" y="4.6" width="6" height="2.4" rx=".6" transform="rotate(28 5.6 5.8)" />
      <circle className="fill-temporada-2" cx="16.6" cy="5.4" r="2.1" />
      <rect className="fill-temporada-3" x="12.4" y="15" width="7" height="2.4" rx=".6" transform="rotate(-32 15.9 16.2)" />
      <circle className="fill-temporada-4" cx="6.8" cy="17.4" r="1.9" />
      <path className="fill-temporada-2" d="M10.2 10.6l3.2-.6-1 3z" />
    </>
  ),
  balao: (tone) => (
    <>
      <path
        className="fill-none stroke-cacau-400"
        strokeWidth={0.9}
        strokeLinecap="round"
        d="M12 19.6c-1.1 1.2 1.1 1.7 0 3.1"
      />
      <path
        className={FILL[tone]}
        d="M12 2.2c-3.9 0-6.9 3.3-6.9 7.5 0 4.6 3.6 8.3 6.9 8.3s6.9-3.7 6.9-8.3c0-4.2-3-7.5-6.9-7.5z"
      />
      <path className={FILL[tone]} d="M10.8 17.8h2.4l-.6 1.6h-1.2z" />
      <ellipse className="fill-creme/40" cx="9.2" cy="7.2" rx="1.4" ry="2.3" transform="rotate(-20 9.2 7.2)" />
    </>
  ),
  gravata: (tone) => (
    <>
      <path
        className={FILL[tone]}
        d="M3 8.3c0-.8.8-1.3 1.5-.9l5.9 3.2v2.8l-5.9 3.2c-.7.4-1.5-.1-1.5-.9zM21 8.3c0-.8-.8-1.3-1.5-.9l-5.9 3.2v2.8l5.9 3.2c.7.4 1.5-.1 1.5-.9z"
      />
      <rect className={FILL[tone]} x="9.8" y="9.4" width="4.4" height="5.2" rx="1.3" />
      <rect className="fill-cacau-950/20" x="9.8" y="9.4" width="4.4" height="5.2" rx="1.3" />
      <circle className="fill-creme/50" cx="5.6" cy="10.4" r=".8" />
      <circle className="fill-creme/50" cx="6.8" cy="13.4" r=".8" />
      <circle className="fill-creme/50" cx="18.4" cy="10.4" r=".8" />
      <circle className="fill-creme/50" cx="17.2" cy="13.4" r=".8" />
    </>
  ),
  laco: (tone) => (
    <>
      <path
        className={FILL[tone]}
        d="M11.3 11.4 7.8 19.6l2.5-.6 1.7 1.5.8-9.1zM12.7 11.4l3.5 8.2-2.5-.6-1.7 1.5-.8-9.1z"
      />
      <path
        className={FILL[tone]}
        d="M12 11.2C9.7 7.6 5.2 6 3.9 7.7c-1.1 1.5.3 5.2 8.1 3.5zM12 11.2c2.3-3.6 6.8-5.2 8.1-3.5 1.1 1.5-.3 5.2-8.1 3.5z"
      />
      <circle className={FILL[tone]} cx="12" cy="11.2" r="1.9" />
      <circle className="fill-cacau-950/15" cx="12" cy="11.2" r="1.9" />
    </>
  ),
  gota: (tone) => (
    <>
      <path
        className={FILL[tone]}
        d="M12 2.4c2.2 4.7 6.6 7.7 6.6 12.4a6.6 6.6 0 0 1-13.2 0c0-4.7 4.4-7.7 6.6-12.4z"
      />
      <path
        className="fill-none stroke-creme/40"
        strokeWidth={1.3}
        strokeLinecap="round"
        d="M8.9 12.6c-.7 1.2-.9 2.5-.6 3.8"
      />
    </>
  ),
};

export function Ornament({
  name,
  tone = 1,
  className,
  x,
  y,
  size,
}: {
  name: OrnamentName;
  tone?: Tone;
  className?: string;
  /** Posição e tamanho dentro de outro SVG (guirlanda). */
  x?: number;
  y?: number;
  size?: number;
}) {
  return (
    <svg
      aria-hidden
      viewBox="0 0 24 24"
      className={className}
      x={x}
      y={y}
      width={size}
      height={size}
      overflow="visible"
    >
      {SHAPES[name](tone)}
    </svg>
  );
}
