import { Cheeks, Eyes } from "./parts";

/* Páscoa: coelhinho atravessando aos pulos e pintinho saindo do ovo
   (com a casca de chapéu) ao lado das trufas. */

export function Coelho({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 84 78" className={className}>
      {/* Orelha de trás */}
      <ellipse className="fill-cacau-100" cx="46" cy="18" rx="5" ry="15" transform="rotate(-12 46 18)" />
      {/* Corpo, coxa, pé e rabinho */}
      <circle className="fill-neve" cx="12" cy="46" r="6.5" />
      <ellipse className="fill-neve" cx="34" cy="52" rx="21" ry="16" />
      <ellipse className="fill-neve" cx="24" cy="57" rx="12" ry="11" />
      <ellipse className="fill-cacau-100" cx="28" cy="67" rx="11" ry="4" />
      <ellipse className="fill-neve" cx="52" cy="66" rx="5.5" ry="3.5" />
      {/* Cabeça */}
      <circle className="fill-neve" cx="56" cy="37" r="13" />
      {/* Orelha da frente, que mexe */}
      <g className="origin-[40%_100%] animate-balancar transform-fill">
        <ellipse className="fill-neve" cx="51" cy="15" rx="5.5" ry="15" transform="rotate(-22 51 15)" />
        <ellipse className="fill-temporada-4" cx="51" cy="16" rx="2.6" ry="10.5" transform="rotate(-22 51 16)" />
      </g>
      <Eyes at={[[61, 34]]} r={2.2} />
      <Cheeks at={[[60, 41]]} r={3} />
      <ellipse className="fill-temporada-4" cx="68.6" cy="38" rx="2" ry="1.6" />
      <path className="fill-none stroke-cacau-300" strokeWidth={0.8} strokeLinecap="round" d="M66 41l10-2M66 42.5l10 3" />
    </svg>
  );
}

export function Pintinho({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 90 104" className={className}>
      {/* Asinhas batendo, atrás do corpo */}
      <g className="origin-[100%_70%] animate-balancar transform-fill [animation-duration:0.9s]">
        <ellipse className="fill-temporada-3" cx="24" cy="54" rx="6" ry="9" transform="rotate(40 24 54)" />
      </g>
      <g className="origin-[0%_70%] animate-balancar transform-fill [animation-direction:alternate-reverse] [animation-duration:0.9s]">
        <ellipse className="fill-temporada-3" cx="66" cy="54" rx="6" ry="9" transform="rotate(-40 66 54)" />
      </g>
      {/* Corpo */}
      <circle className="fill-temporada-3" cx="45" cy="50" r="21" />
      <ellipse className="fill-neve/30" cx="36" cy="42" rx="4" ry="6" transform="rotate(30 36 42)" />
      <Eyes at={[[38, 47], [52, 47]]} r={2.4} delay="0.3s" />
      <Cheeks at={[[33, 53], [57, 53]]} r={3} />
      <path className="fill-laranja" d="M41.6 51.6h6.8l-3.4 5.2z" />

      {/* Casca de cima, de chapéu, balançando */}
      <g className="origin-[50%_100%] animate-balancar transform-fill [animation-duration:2.2s]">
        <path
          className="fill-temporada-1"
          d="M27 36l5-6 5 6 5-6 5 6 5-6 5 6 4.6-5c-.6-11-8.6-18-17.6-18S27.6 20 27 36z"
        />
        <circle className="fill-creme/70" cx="38" cy="22" r="2.2" />
        <circle className="fill-temporada-4" cx="51" cy="20" r="2.6" />
      </g>

      {/* Casca de baixo, enfeitada */}
      <path
        className="fill-temporada-1"
        d="M10 60l8-6 8 7 8-7 8 7 8-7 8 7 8-7 8 7 6-5c2 28-14 44-35 44S8 88 10 60z"
      />
      <path
        className="fill-none stroke-temporada-3"
        strokeWidth={3.4}
        strokeLinecap="round"
        d="M14 80q7.6-5 15.2 0t15.2 0 15.2 0 15.2 0"
      />
      <circle className="fill-temporada-2" cx="24" cy="70" r="3" />
      <circle className="fill-temporada-4" cx="45" cy="69" r="3.4" />
      <circle className="fill-temporada-2" cx="65" cy="70" r="3" />
      <circle className="fill-temporada-4" cx="32" cy="91" r="3" />
      <circle className="fill-temporada-2" cx="57" cy="91" r="3.2" />
      <ellipse className="fill-creme/40" cx="18" cy="74" rx="2.4" ry="6" />
    </svg>
  );
}
