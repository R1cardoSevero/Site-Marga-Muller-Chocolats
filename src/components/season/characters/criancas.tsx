import { FILL, type Tone } from "../ornament";
import { Bear, Cheeks, Eyes } from "./parts";

/* Dia das Crianças: ursinho subindo pendurado nos balões, e um dinossaurinho
   de chapéu de festa ao lado das trufas. */

const BALLOONS: { cx: number; cy: number; rx: number; ry: number; tone: Tone; string: string }[] = [
  { cx: 28, cy: 38, rx: 15, ry: 19, tone: 1, string: "M28 58q-5 30 1 62" },
  { cx: 54, cy: 26, rx: 17, ry: 21, tone: 2, string: "M54 48q10 36 17 72" },
  { cx: 79, cy: 44, rx: 14, ry: 18, tone: 3, string: "M79 63q-2 30-8 57" },
];

export function Baloes({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 100 168" className={className}>
      {BALLOONS.map(({ string }) => (
        <path key={string} className="fill-none stroke-cacau-300" strokeWidth={1} d={string} />
      ))}
      {BALLOONS.map(({ cx, cy, rx, ry, tone }) => (
        <g key={`${cx}-${cy}`}>
          <path className={FILL[tone]} d={`M${cx - 2.4} ${cy + ry + 2.6}h4.8l-2.4-3.4z`} />
          <ellipse className={FILL[tone]} cx={cx} cy={cy} rx={rx} ry={ry} />
          <ellipse
            className="fill-creme/40"
            cx={cx - rx * 0.42}
            cy={cy - ry * 0.38}
            rx={rx * 0.17}
            ry={ry * 0.3}
            transform={`rotate(-20 ${cx - rx * 0.42} ${cy - ry * 0.38})`}
          />
        </g>
      ))}
      <g transform="translate(10 76) scale(0.8)">
        <Bear armsUp />
      </g>
    </svg>
  );
}

export function Dinossauro({ className }: { className?: string }) {
  return (
    <svg viewBox="0 -14 112 114" className={className}>
      {/* Rabo abanando */}
      <g className="origin-[100%_50%] animate-balancar transform-fill [animation-duration:0.8s]">
        <path className="fill-temporada-4" d="M33 72c-12 2-24-4-30-16 10 6 20 6 30 2z" />
      </g>
      {/* Espinhos das costas */}
      <path className="fill-temporada-2" d="M41 47l2-10 6 9zM30 53l-1-10 7.5 5.5zM20 61l-4-8 9 5zM59 25l-3-10 9.6 5z" />
      {/* Pernas */}
      <rect className="fill-temporada-4" x="35" y="78" width="12" height="18" rx="6" />
      <rect className="fill-temporada-4" x="57" y="80" width="12" height="16" rx="6" />
      <circle className="fill-creme/70" cx="38.5" cy="93.5" r="1.3" />
      <circle className="fill-creme/70" cx="43.5" cy="93.5" r="1.3" />
      <circle className="fill-creme/70" cx="60.5" cy="93.5" r="1.3" />
      <circle className="fill-creme/70" cx="65.5" cy="93.5" r="1.3" />
      {/* Corpo, pescoço e cabeça */}
      <ellipse className="fill-temporada-4" cx="48" cy="66" rx="24" ry="20" />
      <path className="fill-temporada-4" d="M54 50c4-8 8-12 14-12l8 12c-6 4-14 6-22 0z" />
      <ellipse className="fill-creme/60" cx="54" cy="72" rx="13" ry="12" />
      <circle className="fill-cacau-950/10" cx="34" cy="62" r="3" />
      <circle className="fill-cacau-950/10" cx="42" cy="56" r="2.2" />
      <ellipse className="fill-temporada-4" cx="76" cy="34" rx="20" ry="17" />
      <ellipse className="fill-temporada-4" cx="68" cy="66" rx="4" ry="7.5" transform="rotate(-35 68 66)" />
      <Eyes at={[[82, 29]]} r={3.2} delay="0.4s" />
      <Cheeks at={[[84, 38.5]]} r={3.4} />
      <circle className="fill-cacau-900/60" cx="93.5" cy="29.5" r="1" />
      <path className="fill-none stroke-cacau-900" strokeWidth={1.5} strokeLinecap="round" d="M81 42.6q6.6 3.6 12.4-2" />
      {/* Chapéu de festa */}
      <path className="fill-temporada-1" d="M67.6 19.4 78.4-9.6 86.4 18z" />
      <path className="fill-none stroke-temporada-2" strokeWidth={2.4} d="M71.2 10.4l12.6 1M74.6 1.2l7.2.6" />
      <circle className="fill-temporada-2" cx="78.4" cy="-10" r="3.4" />
    </svg>
  );
}
