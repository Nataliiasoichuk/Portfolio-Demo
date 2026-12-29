import { petalPath, veinPath } from "./shapes";

// The lower petals that hold the flower from below, in place of a cup: [angle, length, width],
// the back ones first; 180° points straight down.
const SEPALS: [number, number, number][] = [
  [-97, 128, 26],
  [97, 128, 26],
  [-122, 112, 32],
  [122, 112, 32],
  [-150, 80, 30],
  [150, 80, 30],
];

// The front one, cupped around the foot of the flower, with a notch at the top.
const FRONT = "M-46 -10C-42 22 -18 42 0 48C18 42 42 22 46 -10C28 0 10 0 0 -10C-10 0 -28 0 -46 -10Z";
const FRONT_VEINS = "M0 -10V44M0 30Q-16 18 -28 2M0 30Q16 18 28 2M0 40Q-10 34 -20 26M0 40Q10 34 20 26";

function Petal({ d, veins, tip }: { d: string; veins: string; tip: string }) {
  return (
    <>
      <path d={d} style={{ fill: "var(--color-surface)" }} fillOpacity=".8" />
      <path d={d} fill={`url(#${tip})`} strokeWidth="1.2" style={{ stroke: "var(--color-ink)" }} strokeOpacity=".55" />
      <path d={veins} fill="none" strokeWidth=".7" style={{ stroke: "var(--color-ink)" }} strokeOpacity=".3" />
    </>
  );
}

/** Drawn around 0,0, the foot of the flower. `tip` is the gradient the petals are glazed with. */
export function Sepals({ tip }: { tip: string }) {
  return (
    <g>
      {SEPALS.map(([angle, length, width]) => (
        <g key={angle} transform={`rotate(${angle})`}>
          <Petal d={petalPath(length, width)} veins={veinPath(length, width, 7)} tip={tip} />
        </g>
      ))}
      <Petal d={FRONT} veins={FRONT_VEINS} tip={tip} />
    </g>
  );
}
