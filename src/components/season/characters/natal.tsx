import { Cheeks, Eyes } from "./parts";

/* Natal: Papai Noel no trenó, puxado por uma rena (atravessa o topo), e o
   boneco de neve que acena ao lado das trufas. */

const TRAIL = [
  [5, 64, 1.6],
  [13, 57, 2.2],
  [21, 67, 1.4],
  [9, 50, 1.2],
  [27, 60, 1.8],
] as const;

export function Treno({ className }: { className?: string }) {
  return (
    <svg viewBox="0 -8 236 92" className={className}>
      {/* Rastro de brilhinhos */}
      {TRAIL.map(([cx, cy, r], i) => (
        <circle
          key={`${cx}-${cy}`}
          className="origin-center animate-cintilar fill-temporada-3 transform-fill"
          cx={cx}
          cy={cy}
          r={r}
          style={{ animationDelay: `${i * 0.4}s` }}
        />
      ))}

      <g transform="translate(24 0)">
        {/* Presentes atrás do Papai Noel */}
        <g transform="rotate(-8 22 28)">
          <rect className="fill-temporada-2" x="11" y="17" width="21" height="21" rx="2" />
          <rect className="fill-temporada-3" x="19.5" y="17" width="4" height="21" />
          <rect className="fill-temporada-3" x="11" y="25.5" width="21" height="4" />
        </g>
        <rect className="fill-temporada-3" x="26" y="23" width="15" height="15" rx="2" />
        <rect className="fill-temporada-1" x="31.8" y="23" width="3.4" height="15" />

        {/* Papai Noel */}
        <path className="fill-temporada-1" d="M40 44c0-17 6-25 16-25s16 8 16 25z" />
        <circle className="fill-pele" cx="58" cy="14" r="7.2" />
        <path className="fill-creme" d="M50.5 15c0 9 3.6 14.5 7.6 14.5s7.6-5.5 7.6-14.5c-2.4 3-5 4-7.6 4s-5.3-1-7.6-4z" />
        <path
          className="fill-creme"
          d="M54 18.6c2-1.7 4-1.7 4.6 0 .6-1.7 2.6-1.7 4.6 0-1.6 1.7-3.4 1.9-4.6.6-1.2 1.3-3 1.1-4.6-.6z"
        />
        <circle className="fill-rosado" cx="60.6" cy="16.3" r="1.7" />
        <Eyes at={[[61.4, 11.8]]} r={1.25} />
        <Cheeks at={[[64, 15]]} r={1.8} />
        {/* Gorro caído para trás, com pompom */}
        <path className="fill-temporada-1" d="M48.5 9c0-8 6-12.5 12-11.4 5 .9 7.6 5 7.4 10.4z" />
        <path className="fill-temporada-1" d="M53 1.2c-6.4-2.4-12.2-.4-15 5.2l3.4 1.6c2-3.6 5.8-4.6 10.4-3.4z" />
        <circle className="fill-creme" cx="38.4" cy="7.4" r="3.6" />
        <rect className="fill-creme" x="47" y="5.6" width="22.4" height="5.6" rx="2.8" transform="rotate(-4 58 8.4)" />
        {/* Braço segurando as rédeas */}
        <path className="fill-none stroke-temporada-1" strokeWidth={7} strokeLinecap="round" d="M65 27l14 4" />
        <circle className="fill-creme" cx="79.6" cy="31" r="3.8" />
        <circle className="fill-cacau-900" cx="84" cy="31.6" r="3.6" />

        {/* Trenó */}
        <path className="fill-temporada-1" d="M6 28c-2 19 7 32 24 32h52c10 0 15-7 17-17l1-4H36c-6 0-9-4-10-11z" />
        <path className="fill-cacau-950/15" d="M8 47c3 8.6 10 13 22 13h52c8 0 13-4 15.4-9.6z" />
        <path
          className="fill-none stroke-temporada-3"
          strokeWidth={2.4}
          strokeLinecap="round"
          d="M7 29.6c3.4 0 5.6 2.2 6.6 5.6.9 2.8 3.6 3.8 6.6 3.8M36 39h63"
        />
        <circle className="fill-none stroke-temporada-3" strokeWidth={2} cx="19" cy="48" r="4" />
        <path
          className="fill-none stroke-dourado"
          strokeWidth={3.2}
          strokeLinecap="round"
          d="M12 70h82c10 0 14-6 14-12 0-4-3-6-6-6M30 60v10M78 60v10"
        />

        {/* Rédeas */}
        <path className="fill-none stroke-cacau-200" strokeWidth={1.2} d="M86 31c18 8 34 9 52 6" />

        {/* Rena: pernas galopando (atrás do corpo) */}
        <g className="origin-[100%_0%] animate-galopar transform-fill">
          <path className="fill-none stroke-cacau-500" strokeWidth={4} strokeLinecap="round" d="M138 44l-10 13" />
        </g>
        <g className="origin-[100%_0%] animate-galopar transform-fill [animation-direction:alternate-reverse]">
          <path className="fill-none stroke-cacau-500" strokeWidth={4} strokeLinecap="round" d="M146 46l-8 13" />
        </g>
        <g className="origin-[0%_0%] animate-galopar transform-fill [animation-direction:alternate-reverse]">
          <path className="fill-none stroke-cacau-500" strokeWidth={4} strokeLinecap="round" d="M167 44l11 12" />
        </g>
        <g className="origin-[0%_0%] animate-galopar transform-fill">
          <path className="fill-none stroke-cacau-500" strokeWidth={4} strokeLinecap="round" d="M173 43l12 9" />
        </g>
        <circle className="fill-creme" cx="134" cy="36" r="3.6" />
        <ellipse className="fill-cacau-400" cx="156" cy="40" rx="22" ry="10.5" />
        <ellipse className="fill-cacau-200/70" cx="156" cy="45.5" rx="14" ry="4" />
        <path className="fill-cacau-400" d="M167 37c4.4-7 7.4-13 11-19.6l8.4 4c-3.6 6-7.6 12.4-9.6 20.6z" />
        <path className="fill-none stroke-temporada-2" strokeWidth={3} strokeLinecap="round" d="M170.5 33l8.4 3.6" />
        <path className="fill-none stroke-temporada-1" strokeWidth={3} d="M165.6 30.6c3.6 6.4 3.6 13 0 19.4" />
        <circle className="fill-temporada-3" cx="165.4" cy="52" r="2.6" />
        {/* Cabeça e galhada */}
        <path
          className="fill-none stroke-cacau-200"
          strokeWidth={2.2}
          strokeLinecap="round"
          strokeLinejoin="round"
          d="M180.4 10.4 177.6 2M178.8 5.8l-5.2-1.6M177.6 2l-1.8-5M185.6 9.6l2-8.4M186.6 5.4l5-2"
        />
        <ellipse className="fill-cacau-500" cx="177" cy="12.4" rx="4" ry="2" transform="rotate(-30 177 12.4)" />
        <ellipse className="fill-cacau-400" cx="184" cy="17" rx="8.6" ry="6.6" transform="rotate(15 184 17)" />
        <ellipse className="fill-cacau-300" cx="192" cy="21" rx="5" ry="4" />
        <circle className="fill-cacau-900" cx="195.6" cy="19.8" r="2.4" />
        <Eyes at={[[185, 14.4]]} r={1.4} delay="1.2s" />
      </g>
    </svg>
  );
}

export function BonecoDeNeve({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 100 132" className={className}>
      {/* Montinho de neve */}
      <ellipse className="fill-neve-sombra/60" cx="50" cy="126" rx="44" ry="6" />

      {/* Braços de galho (o direito acena) */}
      <path
        className="fill-none stroke-cacau-600"
        strokeWidth={2.6}
        strokeLinecap="round"
        d="M31 60 12 47M18 51l-4-8M18 51l-8 1"
      />
      <g className="origin-[0%_100%] animate-acenar transform-fill">
        <path
          className="fill-none stroke-cacau-600"
          strokeWidth={2.6}
          strokeLinecap="round"
          d="M69 60l19-14M82 50.5l2-8.5M82 50.5l8 1.5"
        />
      </g>

      {/* Três bolas de neve, com sombra em lua crescente */}
      <circle className="fill-neve stroke-neve-sombra" strokeWidth={1.5} cx="50" cy="98" r="28" />
      <path className="fill-neve-sombra/45" d="M71.45 80A28 28 0 0 1 45.14 125.57A30 30 0 0 0 71.45 80Z" />
      <circle className="fill-neve stroke-neve-sombra" strokeWidth={1.5} cx="50" cy="60" r="20" />
      <path className="fill-neve-sombra/45" d="M65.32 47.14A20 20 0 0 1 46.53 79.7A22 22 0 0 0 65.32 47.14Z" />
      <circle className="fill-neve stroke-neve-sombra" strokeWidth={1.5} cx="50" cy="30" r="15" />
      <path className="fill-neve-sombra/45" d="M61.49 20.36A15 15 0 0 1 47.4 44.77A17 17 0 0 0 61.49 20.36Z" />

      {/* Botões */}
      <circle className="fill-cacau-900" cx="50" cy="55" r="1.9" />
      <circle className="fill-cacau-900" cx="50" cy="64" r="1.9" />
      <circle className="fill-cacau-900" cx="50" cy="90" r="2.2" />

      {/* Rosto: olhos, nariz de cenoura e sorriso */}
      <Eyes at={[[45, 27], [55, 27]]} r={1.9} delay="0.6s" />
      <Cheeks at={[[41, 33], [59, 34]]} r={2.6} />
      <path className="fill-laranja" d="M50 30.6 66 33.6 50 35.6z" />
      <path className="fill-none stroke-cacau-900" strokeWidth={1.4} strokeLinecap="round" d="M44.5 37.4q5.5 3.6 11 0" />

      {/* Gorro com pompom */}
      <path className="fill-temporada-1" d="M36 25c0-10 6-16 14-16s14 6 14 16z" />
      <path className="fill-none stroke-creme/50" strokeWidth={2} strokeLinecap="round" d="M39 17q11-4 22 0" />
      <rect className="fill-creme" x="34" y="21" width="32" height="7" rx="3.5" />
      <circle className="fill-creme" cx="50" cy="8" r="4.6" />

      {/* Cachecol: a ponta balança */}
      <rect className="fill-temporada-2" x="35" y="42" width="30" height="7" rx="3.5" />
      <g className="origin-[30%_0%] animate-balancar transform-fill">
        <path className="fill-temporada-2" d="M55.5 45h6.5l3.4 21h-7.6z" />
        <path className="fill-none stroke-creme/60" strokeWidth={1.6} d="M57 52.4h6.2M57.8 58.6h6.4" />
        <path
          className="fill-none stroke-temporada-2"
          strokeWidth={1.4}
          strokeLinecap="round"
          d="M58.6 66v3M61.2 66v3M63.8 66v3"
        />
      </g>
    </svg>
  );
}
