import { FILL, type Tone } from "../ornament";

/*
 * Peças dos bichinhos das datas comemorativas. Uma linguagem só, a mesma dos
 * enfeites: formas cheias e macias, sem contorno, olhos de bolinha com um
 * brilho e bochecha rosada. As cores vêm dos tokens (globals.css): cacau,
 * creme, neve, pele, rosado, laranja e --temporada-1..4 da data no ar.
 *
 * Partes animadas ficam num <g> sem atributo transform (o CSS do movimento
 * trocaria o transform do desenho) e com transform-box: fill-box
 * (transform-fill), para a origem do giro ser a da própria peça.
 */

type Point = readonly [number, number];

/** Olhos que piscam juntos. `white`: com o branco do olho (para fundo escuro, como a trufa). */
export function Eyes({
  at,
  r = 2.2,
  white = false,
  delay,
}: {
  at: Point[];
  r?: number;
  white?: boolean;
  delay?: string;
}) {
  return (
    <g className="origin-center animate-piscar transform-fill" style={delay ? { animationDelay: delay } : undefined}>
      {at.map(([cx, cy]) => (
        <g key={`${cx}-${cy}`}>
          {white && <circle className="fill-neve" cx={cx} cy={cy} r={r * 1.75} />}
          <circle className="fill-cacau-950" cx={cx + (white ? r * 0.3 : 0)} cy={cy + (white ? r * 0.25 : 0)} r={r} />
          <circle className="fill-neve" cx={cx + r * (white ? 0.65 : 0.38)} cy={cy - r * 0.3} r={r * 0.38} />
        </g>
      ))}
    </g>
  );
}

export function Cheeks({ at, r = 3 }: { at: Point[]; r?: number }) {
  return (
    <>
      {at.map(([cx, cy]) => (
        <circle key={`${cx}-${cy}`} className="fill-rosado/60" cx={cx} cy={cy} r={r} />
      ))}
    </>
  );
}

/** Coração centrado em (cx, cy), com `size` de largura. */
export function heartPath(cx: number, cy: number, size: number) {
  const s = size / 40;
  const p = (x: number, y: number) => `${Math.round((cx + x * s) * 10) / 10} ${Math.round((cy + y * s) * 10) / 10}`;
  return `M${p(0, 16)}C${p(-16, 6)} ${p(-20, -2)} ${p(-20, -8)}C${p(-20, -14)} ${p(-15, -18)} ${p(-10, -18)}C${p(-6, -18)} ${p(-2, -16)} ${p(0, -12)}C${p(2, -16)} ${p(6, -18)} ${p(10, -18)}C${p(15, -18)} ${p(20, -14)} ${p(20, -8)}C${p(20, -2)} ${p(16, 6)} ${p(0, 16)}Z`;
}

/* ── Ursinho cor de chocolate ao leite (caixa de 100 × 112) ───────────────
   Aparece no Dia dos Namorados (com um coração), no Dia dos Pais (de bigode e
   gravata, com o filhote) e no Dia das Crianças (pendurado nos balões). */
export function Bear({
  heart = false,
  mustache = false,
  bowtie,
  wave = false,
  armsUp = false,
  gift = false,
  blinkDelay,
}: {
  heart?: boolean;
  mustache?: boolean;
  bowtie?: Tone;
  wave?: boolean;
  armsUp?: boolean;
  gift?: boolean;
  blinkDelay?: string;
}) {
  const holding = heart || gift;
  return (
    <g>
      {/* Orelhas */}
      <circle className="fill-cacau-400" cx="28" cy="20" r="10" />
      <circle className="fill-cacau-400" cx="72" cy="20" r="10" />
      <circle className="fill-cacau-200" cx="28" cy="20" r="5.5" />
      <circle className="fill-cacau-200" cx="72" cy="20" r="5.5" />

      {/* Braços para cima (segurando os balões), atrás da cabeça */}
      {armsUp && (
        <>
          <ellipse className="fill-cacau-400" cx="29" cy="67" rx="6.5" ry="12" transform="rotate(-29 29 67)" />
          <ellipse className="fill-cacau-400" cx="71" cy="67" rx="6.5" ry="12" transform="rotate(29 71 67)" />
        </>
      )}

      {/* Corpo e barriga */}
      <ellipse className="fill-cacau-400" cx="50" cy="86" rx="25" ry="23.5" />
      <ellipse className="fill-cacau-200" cx="50" cy="91" rx="15" ry="14.5" />

      {/* Pés */}
      <ellipse className="fill-cacau-400" cx="36" cy="106" rx="10" ry="6" />
      <ellipse className="fill-cacau-400" cx="64" cy="106" rx="10" ry="6" />
      <ellipse className="fill-cacau-200" cx="36" cy="106.5" rx="5" ry="3" />
      <ellipse className="fill-cacau-200" cx="64" cy="106.5" rx="5" ry="3" />

      {/* Cabeça */}
      <circle className="fill-cacau-400" cx="50" cy="40" r="24" />
      <ellipse className="fill-cacau-200" cx="50" cy="49" rx="11" ry="8" />
      <ellipse className="fill-cacau-900" cx="50" cy="45.5" rx="4.2" ry="3" />
      {mustache ? (
        <path
          className="fill-cacau-800"
          d="M50 48.2c-2.4-2.4-7.6-2.6-11.4.6 3.6 1.8 8.2 1.6 11.4.2 3.2 1.4 7.8 1.6 11.4-.2-3.8-3.2-9-3-11.4-.6z"
        />
      ) : (
        <path
          className="fill-none stroke-cacau-900"
          strokeWidth={1.3}
          strokeLinecap="round"
          d="M50 48.5V51M46 52q4 3 8 0"
        />
      )}
      <Eyes at={[[41, 37], [59, 37]]} r={2.6} delay={blinkDelay} />
      <Cheeks at={[[35, 47], [65, 47]]} r={4} />

      {/* Gravata-borboleta */}
      {bowtie && (
        <>
          <path className={FILL[bowtie]} d="M50 65 37.5 58.5v13zM50 65l12.5-6.5v13z" />
          <circle className={FILL[bowtie]} cx="50" cy="65" r="3.2" />
          <circle className="fill-cacau-950/20" cx="50" cy="65" r="3.2" />
        </>
      )}

      {/* Braços para baixo (o direito pode acenar) */}
      {!armsUp && !holding && (
        <ellipse className="fill-cacau-400" cx="26" cy="85" rx="7" ry="12" transform="rotate(18 26 85)" />
      )}
      {!armsUp && !holding && !wave && (
        <ellipse className="fill-cacau-400" cx="74" cy="85" rx="7" ry="12" transform="rotate(-18 74 85)" />
      )}
      {wave && (
        <g className="origin-[25%_95%] animate-acenar transform-fill">
          <ellipse className="fill-cacau-400" cx="79" cy="66" rx="6.5" ry="12" transform="rotate(32 79 66)" />
          <circle className="fill-cacau-400" cx="85" cy="56" r="6.5" />
          <circle className="fill-cacau-200" cx="85.5" cy="55.5" r="3" />
        </g>
      )}

      {/* Coração no colo, batendo */}
      {heart && (
        <g className="origin-center animate-pulsar transform-fill">
          <path className="fill-temporada-1" d={heartPath(50, 90, 40)} />
          <ellipse className="fill-creme/45" cx="38" cy="80" rx="2.6" ry="4.2" />
        </g>
      )}

      {/* Presente no colo */}
      {gift && (
        <>
          <rect className="fill-temporada-2" x="35" y="80" width="30" height="22" rx="2" />
          <rect className="fill-temporada-2" x="33" y="75" width="34" height="8" rx="2" />
          <rect className="fill-cacau-950/15" x="33" y="81" width="34" height="2" />
          <rect className="fill-temporada-1" x="48" y="75" width="4" height="27" />
          <ellipse className="fill-temporada-1" cx="45" cy="72.5" rx="4.5" ry="3" transform="rotate(20 45 72.5)" />
          <ellipse className="fill-temporada-1" cx="55" cy="72.5" rx="4.5" ry="3" transform="rotate(-20 55 72.5)" />
        </>
      )}

      {/* Patinhas segurando (coração, presente ou os balões) */}
      {holding && (
        <>
          <circle className="fill-cacau-400" cx="32" cy="88" r="6.5" />
          <circle className="fill-cacau-400" cx="68" cy="88" r="6.5" />
        </>
      )}
      {armsUp && (
        <>
          <circle className="fill-cacau-400" cx="24" cy="57" r="6" />
          <circle className="fill-cacau-400" cx="76" cy="57" r="6" />
        </>
      )}
    </g>
  );
}

/* ── Trufinha com carinha (caixa de 60 × 60) ─────────────────────────────
   Dia do Chocolate: três sabores pulando em fila. */
const TRUFFLE_FLAVORS = {
  amargo: { ball: "fill-cacau-800", shine: "fill-cacau-600/60", smile: "stroke-creme/80" },
  leite: { ball: "fill-cacau-500", shine: "fill-cacau-300/60", smile: "stroke-creme/85" },
  branco: { ball: "fill-cacau-50", shine: "fill-neve", smile: "stroke-cacau-700" },
} as const;

export type TruffleFlavor = keyof typeof TRUFFLE_FLAVORS;

export function TruffleBuddy({ flavor, blinkDelay }: { flavor: TruffleFlavor; blinkDelay?: string }) {
  const colors = TRUFFLE_FLAVORS[flavor];
  return (
    <g>
      <circle className={colors.ball} cx="30" cy="30" r="18" />
      <ellipse className={colors.shine} cx="22.5" cy="20.5" rx="4.5" ry="3" transform="rotate(-25 22.5 20.5)" />
      {flavor === "amargo" && (
        <path
          className="fill-none stroke-cacau-300/80"
          strokeWidth={1.6}
          strokeLinecap="round"
          d="M17 22q6-4 12 0t12 0M15.5 27q7-4 14 0t14 0"
        />
      )}
      {flavor === "leite" &&
        [
          [22, 15, 20],
          [30, 13, -30],
          [37, 16, 60],
          [26, 19, -70],
          [34, 20, 10],
        ].map(([x, y, angle], i) => (
          <rect
            key={`${x}-${y}`}
            className={i % 2 ? "fill-dourado" : "fill-creme"}
            x={x - 1}
            y={y - 2.6}
            width="2"
            height="5.2"
            rx="1"
            transform={`rotate(${angle} ${x} ${y})`}
          />
        ))}
      {flavor === "branco" && (
        <path
          className="fill-none stroke-dourado/70"
          strokeWidth={1.4}
          strokeLinecap="round"
          d="M19 19.5q5.5 3 11 0t11 0"
        />
      )}
      <Eyes at={[[24, 31], [36, 31]]} r={2} white delay={blinkDelay} />
      <Cheeks at={[[19.5, 37], [40.5, 37]]} r={2.4} />
      <path className={`fill-none ${colors.smile}`} strokeWidth={1.5} strokeLinecap="round" d="M27 38q3 2.6 6 0" />
      {/* Forminha */}
      <path className="fill-dourado" d="M10.5 40h39l-5 18h-29z" />
      <path
        className="fill-none stroke-dourado-escuro/70"
        strokeWidth={1.2}
        d="M18 40l1.6 18M25.5 40l.6 18M34.5 40l-.6 18M42 40l-1.6 18"
      />
    </g>
  );
}
