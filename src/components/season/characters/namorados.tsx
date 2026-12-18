import { FILL, type Tone } from "../ornament";
import { Bear, Cheeks, Eyes, heartPath } from "./parts";

/* Dia dos Namorados: um casal de passarinhos levando um coração (atravessa o
   topo) e o ursinho abraçado a um coração que bate, ao lado das trufas. */

function Bird({ x, y, tone, wing, delay }: { x: number; y: number; tone: Tone; wing: Tone; delay?: string }) {
  return (
    <g>
      <path className={FILL[tone]} d={`M${x - 10} ${y - 2}l-10-6.6 2 10.6z`} />
      <circle className={FILL[tone]} cx={x} cy={y} r="12" />
      <ellipse className="fill-creme/55" cx={x + 2} cy={y + 5} rx="7" ry="4.6" />
      <path className="fill-dourado" d={`M${x + 11} ${y - 2.4}l6.4 2.4-6.4 2.4z`} />
      <Eyes at={[[x + 5, y - 3.6]]} r={1.6} delay={delay} />
      <Cheeks at={[[x + 6, y + 1.6]]} r={2} />
      <g className="origin-[80%_80%] animate-bater-asas transform-fill [animation-duration:0.22s]" style={{ animationDelay: delay }}>
        <ellipse className={FILL[wing]} cx={x - 3} cy={y - 3} rx="8.6" ry="5" transform={`rotate(-24 ${x - 3} ${y - 3})`} />
      </g>
    </g>
  );
}

export function Passarinhos({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 150 96" className={className}>
      {/* Fitinhas até o coração */}
      <path className="fill-none stroke-cacau-300" strokeWidth={1.1} d="M42 35c6 12 14 18 24 22M106 29c-4 12-10 20-20 26" />
      <g className="origin-[50%_0%] animate-balancar transform-fill [animation-duration:1.8s]">
        <g className="origin-center animate-pulsar transform-fill">
          <path className="fill-temporada-3" d={heartPath(76, 74, 36)} />
          <ellipse className="fill-creme/40" cx="66" cy="66" rx="2.4" ry="3.8" />
        </g>
      </g>
      <Bird x={40} y={24} tone={1} wing={3} />
      <Bird x={106} y={18} tone={2} wing={1} delay="-0.1s" />
    </svg>
  );
}

export function UrsinhoCoracao({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 100 114" className={className}>
      <Bear heart />
    </svg>
  );
}
