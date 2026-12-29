// The pointed petal of the flower on the first screen and of the small blossoms that leave it.
// A petal grows upwards from 0,0.

const n = (v: number) => Math.round(v * 10) / 10;

// [angle when open, length, width]; the back petals first.
export const PETALS: [number, number, number][] = [
  [-12, 330, 72],
  [12, 300, 66],
  [-42, 315, 75],
  [-100, 320, 64],
  [-70, 345, 82],
  [-118, 270, 54],
  [-26, 268, 71],
  [-86, 285, 74],
  [-55, 250, 72],
  [-38, 200, 54],
  [-72, 205, 57],
];

export function petalPath(length: number, width: number) {
  const l = (k: number) => n(-length * k);
  const w = (k: number) => n(width * k);
  return `M0 0C${w(-0.5)} ${l(0.14)} ${w(-1.05)} ${l(0.48)} ${w(-0.5)} ${l(0.78)}Q${w(-0.14)} ${l(0.9)} 0 ${l(1)}Q${w(0.14)} ${l(0.9)} ${w(0.5)} ${l(0.78)}C${w(1.05)} ${l(0.48)} ${w(0.5)} ${l(0.14)} 0 0Z`;
}

type Spot = [number, number];

/** A point of the petal: `h` from the foot (0) to the tip (1), `t` from one edge (-1) to the other (1). */
function spot(length: number, width: number, h: number, t: number): Spot {
  const half = width * 0.82 * Math.sin(Math.PI * Math.min(1, h) ** 0.95);
  // The veins are never quite straight.
  const wave = width * 0.022 * h * Math.sin(h * 13 + t * 9);
  return [n(half * t + wave), n(-length * h)];
}

/** A smooth line through the points. */
function through(points: Spot[]) {
  let d = `M${points[0][0]} ${points[0][1]}`;
  for (let i = 1; i < points.length - 1; i++) {
    const [x, y] = points[i];
    d += `Q${x} ${y} ${n((x + points[i + 1][0]) / 2)} ${n((y + points[i + 1][1]) / 2)}`;
  }
  const [x, y] = points[points.length - 1];
  return `${d}L${x} ${y}`;
}

/** Where the veins run across the petal. */
const spread = (count: number) => Array.from({ length: count }, (_, i) => -0.88 + (1.76 * i) / (count - 1));
/** The veins near the edges are shorter. */
const reach = (t: number) => 0.95 - Math.abs(t) * 0.14;

/** The long veins that fan out from the foot of a petal, as one path. */
export function veinPath(length: number, width: number, count = 11) {
  return spread(count)
    .map((t) => through(Array.from({ length: 11 }, (_, i) => spot(length, width, (reach(t) * i) / 10, t))))
    .join("");
}

/** The fine net towards the tip: forks off the long veins and short links between neighbours. */
export function netPath(length: number, width: number, count = 11) {
  const veins = spread(count);
  const step = veins[1] - veins[0];
  let d = "";
  veins.forEach((t, i) => {
    const side = i % 2 ? 1 : -1;
    for (const [from, turn] of [
      [0.42 + (i % 3) * 0.05, side],
      [0.6 + (i % 4) * 0.035, -side],
    ]) {
      const to = Math.min(from + 0.24, reach(t) + 0.02);
      d += through([spot(length, width, from, t), spot(length, width, from + 0.09, t + turn * step * 0.4), spot(length, width, to, t + turn * step * 0.55)]);
    }
    if (i === veins.length - 1) return;
    for (let k = 0; k < 4; k++) {
      const h = 0.5 + k * 0.11 + (i % 2) * 0.045;
      if (h > reach(t) - 0.03) continue;
      d += through([spot(length, width, h, t), spot(length, width, h + 0.055, t + step * 0.5), spot(length, width, h + 0.035, t + step)]);
    }
  });
  return d;
}
