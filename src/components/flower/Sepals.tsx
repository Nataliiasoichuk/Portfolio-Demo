import { petalPath, veinPath } from "./shapes";

// The lower petals that hold the flower from below, in place of a cup: [angle, length, width],
// the back ones first; 180° points straight down. Slim and clear, so they stay light.
const SEPALS: [number, number, number][] = [
  [-101, 104, 15],
  [101, 104, 15],
  [-137, 76, 15],
  [137, 76, 15],
  [180, 44, 14],
];

/** Drawn around 0,0, the foot of the flower. `tip` is the gradient the petals are glazed with. */
export function Sepals({ tip }: { tip: string }) {
  return (
    <g>
      {SEPALS.map(([angle, length, width]) => (
        <g key={angle} transform={`rotate(${angle})`}>
          <path d={petalPath(length, width)} fill={`url(#${tip})`} strokeWidth=".9" style={{ stroke: "var(--color-ink)" }} strokeOpacity=".5" />
          <path d={veinPath(length, width, 3)} fill="none" strokeWidth=".5" style={{ stroke: "var(--color-ink)" }} strokeOpacity=".3" />
        </g>
      ))}
    </g>
  );
}
