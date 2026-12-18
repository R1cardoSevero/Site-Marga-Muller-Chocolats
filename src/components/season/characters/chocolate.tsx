import { Cheeks, Eyes, TruffleBuddy, type TruffleFlavor } from "./parts";

/* Dia do Chocolate: três trufinhas (amargo, ao leite e branco) atravessando
   aos pulos, em fila, e a trufa confeiteira acenando com o batedor. */

const ROW: { flavor: TruffleFlavor; delay: string }[] = [
  { flavor: "branco", delay: "-0.36s" },
  { flavor: "leite", delay: "-0.18s" },
  { flavor: "amargo", delay: "0s" },
];

export function Trufinhas({ className }: { className?: string }) {
  return (
    <div className={`flex items-end gap-[6%] ${className ?? ""}`}>
      {ROW.map(({ flavor, delay }, i) => (
        <div key={flavor} className="w-[29%] origin-bottom animate-saltar" style={{ animationDelay: delay }}>
          <svg viewBox="0 0 60 60" className="w-full overflow-visible">
            <TruffleBuddy flavor={flavor} blinkDelay={`${i * 0.7}s`} />
          </svg>
        </div>
      ))}
    </div>
  );
}

export function TrufaConfeiteira({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 106 122" className={className}>
      {/* Mão na cintura */}
      <path
        className="fill-none stroke-cacau-800"
        strokeWidth={3}
        strokeLinecap="round"
        strokeLinejoin="round"
        d="M24 74 11 82l5 8"
      />
      {/* Braço acenando com o batedor */}
      <g className="origin-[0%_100%] animate-acenar transform-fill">
        <path className="fill-none stroke-cacau-800" strokeWidth={3} strokeLinecap="round" d="M76 68 89 52" />
        <path className="fill-none stroke-cacau-300" strokeWidth={2.6} strokeLinecap="round" d="M89 52l4-10" />
        <ellipse className="fill-none stroke-cacau-300" strokeWidth={1.4} cx="95.6" cy="33.6" rx="4.4" ry="8.6" transform="rotate(18 95.6 33.6)" />
        <ellipse className="fill-none stroke-cacau-300" strokeWidth={1.4} cx="95.6" cy="33.6" rx="1.6" ry="8.6" transform="rotate(18 95.6 33.6)" />
      </g>

      {/* Trufa */}
      <circle className="fill-cacau-600" cx="50" cy="68" r="28" />
      <ellipse className="fill-cacau-400/50" cx="37" cy="55" rx="6.4" ry="4" transform="rotate(-28 37 55)" />
      <path
        className="fill-none stroke-creme/60"
        strokeWidth={2.4}
        strokeLinecap="round"
        d="M26.6 57.6q5.8-4.6 11.6 0t11.6 0 11.6 0 11.6 0"
      />
      <Eyes at={[[41, 67], [59, 67]]} r={2.9} white delay="0.5s" />
      <Cheeks at={[[32.5, 75], [67.5, 75]]} r={3.6} />
      <path className="fill-none stroke-creme" strokeWidth={1.8} strokeLinecap="round" d="M45 77q5 4.4 10 0" />

      {/* Chapéu de confeiteiro */}
      <circle className="fill-neve stroke-neve-sombra" strokeWidth={1.2} cx="39" cy="28" r="10" />
      <circle className="fill-neve stroke-neve-sombra" strokeWidth={1.2} cx="61" cy="28" r="10" />
      <circle className="fill-neve stroke-neve-sombra" strokeWidth={1.2} cx="50" cy="22" r="12" />
      <rect className="fill-neve stroke-neve-sombra" strokeWidth={1.2} x="36" y="32" width="28" height="12" rx="3" />
      <path className="fill-none stroke-neve-sombra" strokeWidth={1.2} d="M44 33v10M50 33v10M56 33v10" />

      {/* Forminha */}
      <path className="fill-dourado" d="M19 86h62l-8 32H27z" />
      <path
        className="fill-none stroke-dourado-escuro/70"
        strokeWidth={1.4}
        d="M30 86l2.4 32M40 86l.8 32M50 86v32M60 86l-.8 32M70 86l-2.4 32"
      />
    </svg>
  );
}
