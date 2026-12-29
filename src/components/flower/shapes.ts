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

/** The midrib and the side veins of a petal, as one path. */
export function veinPath(length: number, width: number) {
  let d = `M0 0V${n(-length * 0.9)}`;
  for (let k = 1; k < 6; k++) {
    const y = -length * (0.2 + k * 0.11);
    const x = width * (0.5 - Math.abs(k - 3) * 0.07);
    for (const side of [-1, 1]) d += `M0 ${n(y)}Q${n(side * x * 0.55)} ${n(y - length * 0.02)} ${n(side * x * 0.8)} ${n(y - length * 0.13)}`;
  }
  return d;
}
