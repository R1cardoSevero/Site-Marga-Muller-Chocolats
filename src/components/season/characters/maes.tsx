import { FILL, type Tone } from "../ornament";
import { Eyes } from "./parts";

/* Dia das Mães: beija-flor que atravessa o topo parando no ar, e um buquê
   com uma borboleta ao lado das trufas. */

export function BeijaFlor({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 96 60" className={className}>
      {/* Cauda */}
      <path className="fill-temporada-3" d="M6 25.6 25 27l-3 7.4zM3.6 38.4 24 31.4l1.6 6z" />
      {/* Corpo, barriga e cabeça */}
      <path className="fill-temporada-3" d="M20 32c8-10 26-12 38-8 8 3 8 12 0 15-12 4-30 1-38-7z" />
      <path className="fill-creme/70" d="M30 36c10 5 22 4 28 0-6 6-20 7-28 0z" />
      <circle className="fill-temporada-3" cx="64" cy="26" r="9" />
      <path className="fill-temporada-1" d="M58 30c4 6 10 5 13 0-3 3-9 3-13 0z" />
      <path className="fill-cacau-800" d="M72 24.5 94 22l-22 5z" />
      <Eyes at={[[66.4, 23.6]]} r={1.8} />
      {/* Asa batendo rápido */}
      <g className="origin-[60%_100%] animate-bater-asas transform-fill">
        <ellipse className="fill-temporada-4/85" cx="40" cy="17" rx="16" ry="7" transform="rotate(-25 40 17)" />
        <ellipse className="fill-creme/35" cx="36" cy="15" rx="8" ry="2.6" transform="rotate(-25 36 15)" />
      </g>
    </svg>
  );
}

/* Flor de cinco pétalas que balança no talo. */
const FLOWERS: { cx: number; cy: number; r: number; tone: Tone; delay: string }[] = [
  { cx: 24, cy: 62, r: 9, tone: 2, delay: "-0.6s" },
  { cx: 72, cy: 60, r: 9, tone: 1, delay: "-1.8s" },
  { cx: 35, cy: 45, r: 12, tone: 1, delay: "-1.2s" },
  { cx: 61, cy: 43, r: 11, tone: 2, delay: "-2.4s" },
  { cx: 48, cy: 29, r: 13, tone: 4, delay: "0s" },
];

function Flower({ cx, cy, r, tone, delay }: (typeof FLOWERS)[number]) {
  const petals = Array.from({ length: 5 }, (_, i) => {
    const angle = ((i * 72 - 90) * Math.PI) / 180;
    return [Math.round((cx + r * 0.52 * Math.cos(angle)) * 10) / 10, Math.round((cy + r * 0.52 * Math.sin(angle)) * 10) / 10];
  });
  return (
    <g className="origin-[50%_100%] animate-balancar transform-fill [animation-duration:3.4s]" style={{ animationDelay: delay }}>
      <path className="fill-none stroke-temporada-3" strokeWidth={2} strokeLinecap="round" d={`M${cx} ${cy}L48 92`} />
      {petals.map(([x, y]) => (
        <circle key={`${x}-${y}`} className={FILL[tone]} cx={x} cy={y} r={r * 0.5} />
      ))}
      <circle className="fill-dourado" cx={cx} cy={cy} r={r * 0.32} />
      <circle className="fill-creme/50" cx={cx - r * 0.1} cy={cy - r * 0.1} r={r * 0.1} />
    </g>
  );
}

export function Buque({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 100 122" className={className}>
      {/* Folhas */}
      <ellipse className="fill-temporada-3" cx="28" cy="74" rx="9" ry="3.6" transform="rotate(-35 28 74)" />
      <ellipse className="fill-temporada-3" cx="69" cy="74" rx="9" ry="3.6" transform="rotate(35 69 74)" />
      <ellipse className="fill-temporada-3" cx="40" cy="60" rx="7" ry="3" transform="rotate(-60 40 60)" />
      {FLOWERS.map((flower) => (
        <Flower key={`${flower.cx}-${flower.cy}`} {...flower} />
      ))}

      {/* Papel do buquê e laço */}
      <path className="fill-cacau-100" d="M22 76h56l-22 44h-12z" />
      <path className="fill-cacau-200" d="M22 76l27 4-5 40z" />
      <path className="fill-temporada-1" d="M48 92c-4-6-12-8-14-5s3 8 14 5zM52 92c4-6 12-8 14-5s-3 8-14 5z" />
      <path className="fill-temporada-1" d="M47 93l-5 12 4-1 2 3 1-13zM53 93l5 12-4-1-2 3-1-13z" />
      <circle className="fill-temporada-1" cx="50" cy="92.4" r="3" />
      <circle className="fill-cacau-950/15" cx="50" cy="92.4" r="3" />

      {/* Borboleta voando em volta */}
      <g className="animate-flutuar [animation-duration:3.6s]">
        <g className="origin-center animate-fechar-asas transform-fill">
          <ellipse className="fill-temporada-2" cx="82" cy="20" rx="6" ry="7.6" transform="rotate(-20 82 20)" />
          <ellipse className="fill-temporada-4" cx="83" cy="29" rx="4.4" ry="5" transform="rotate(20 83 29)" />
          <ellipse className="fill-temporada-2" cx="94" cy="20" rx="6" ry="7.6" transform="rotate(20 94 20)" />
          <ellipse className="fill-temporada-4" cx="93" cy="29" rx="4.4" ry="5" transform="rotate(-20 93 29)" />
        </g>
        <rect className="fill-cacau-800" x="86.8" y="16" width="2.4" height="17" rx="1.2" />
        <path className="fill-none stroke-cacau-800" strokeWidth={0.9} strokeLinecap="round" d="M87.4 16.4 84.6 11M88.6 16.4l2.8-5.4" />
      </g>
    </svg>
  );
}
