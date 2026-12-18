import { Bear, Eyes } from "./parts";

/* Dia dos Pais: aviãozinho (pilotado por um ursinho) puxando uma faixa, e o
   papai urso de bigode e gravata acenando, com o filhote segurando um presente. */

export function Aviao({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 320 78" className={className}>
      {/* Faixa, tremulando */}
      <g className="origin-[100%_50%] animate-tremular transform-fill">
        <path className="fill-creme" d="M4 24q36-7 72 0t72 0v27q-36 7-72 0t-72 0z" />
        <path className="fill-temporada-1" d="M144 24.4q2-.3 4-.4v27q-2 .1-4 .4z" />
        <text
          x="76"
          y="42.5"
          textAnchor="middle"
          fontSize={15}
          className="fill-cacau-900 font-display"
        >
          Feliz Dia dos Pais!
        </text>
      </g>
      <path className="fill-none stroke-cacau-300" strokeWidth={1.2} d="M148 37.5c20 2 40 2 64 0" />

      {/* Leme e cauda */}
      <path className="fill-temporada-1" d="M214 37 205 17h13l11 16z" />
      <ellipse className="fill-temporada-2" cx="220" cy="40" rx="11" ry="3.2" />
      {/* Piloto: ursinho de cachecol */}
      <path className="fill-none stroke-temporada-3" strokeWidth={3.4} strokeLinecap="round" d="M226 27q-10 1-16 7" />
      <circle className="fill-cacau-400" cx="223" cy="14" r="3.2" />
      <circle className="fill-cacau-400" cx="234" cy="14" r="3.2" />
      <circle className="fill-cacau-400" cx="229" cy="21" r="8" />
      <ellipse className="fill-cacau-200" cx="234" cy="24" rx="3.6" ry="2.8" />
      <circle className="fill-cacau-900" cx="236.4" cy="23" r="1.3" />
      <Eyes at={[[231, 19]]} r={1.2} />
      {/* Fuselagem */}
      <path
        className="fill-temporada-1"
        d="M212 38c2-8 18-12 40-12l34 1c12 1 20 6 20 11s-8 10-20 11l-40 .6c-18 0-32-4-34-11.6z"
      />
      <path className="fill-none stroke-creme/45" strokeWidth={2} strokeLinecap="round" d="M220 39h80" />
      {/* Asas de biplano */}
      <rect className="fill-temporada-2" x="238" y="12" width="46" height="6" rx="3" />
      <rect className="fill-temporada-2" x="240" y="44" width="42" height="6" rx="3" />
      <path className="fill-none stroke-cacau-700" strokeWidth={1.6} d="M246 18v26M274 18v26" />
      {/* Roda */}
      <path className="fill-none stroke-cacau-700" strokeWidth={2} d="M262 49l2 7" />
      <circle className="fill-cacau-900" cx="264" cy="60" r="4.6" />
      <circle className="fill-cacau-400" cx="264" cy="60" r="1.6" />
      {/* Bico e hélice girando */}
      <circle className="fill-cacau-600" cx="306" cy="38" r="4.2" />
      <g className="origin-center animate-girar transform-fill">
        <ellipse className="fill-cacau-300/80" cx="310" cy="38" rx="2.2" ry="15" />
      </g>
    </svg>
  );
}

export function Ursos({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 152 114" className={className}>
      <Bear wave mustache bowtie={1} />
      <g transform="translate(92 46) scale(0.6)">
        <Bear gift bowtie={1} blinkDelay="0.8s" />
      </g>
    </svg>
  );
}
