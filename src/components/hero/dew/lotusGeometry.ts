// Shapes of the lotus on the water behind the first screen, in units of the desktop artboard
// (1440 × 1200). DewAnimation draws them, morningDew lights them up.

export type Point = [number, number];

/** The axis of the flower: the stem the dew drop rolls down. */
export const X = 1164;
export const TOP = 120;
/** Where the petals meet on the water; the big drop lands here. */
export const WATER = 667;
/** The end of the axis under the pair of small leaves: the branch of the Projects section starts
    here, and the dew drop and the pulse of light both stop here. */
export const JOINT: Point = [X, 1145];

/** Rings on the water, from the closest one. */
export const RIPPLES = [
  { rx: 74, ry: 11, opacity: 0.9 },
  { rx: 135, ry: 18, opacity: 0.75 },
  { rx: 202, ry: 31, opacity: 0.55 },
  { rx: 270, ry: 62, opacity: 0.3 },
].map((r) => ({ ...r, cx: X, cy: WATER + 3 }));

/** One edge of a petal: two control points and the tip, from the base of the flower. */
type Edge = [number, number, number, number, number, number];
const f = (v: number) => Number(v.toFixed(1));
const curve = ([x1, y1, x2, y2, x, y]: Edge) => `M${X} ${WATER}C${f(x1)} ${f(y1)} ${f(x2)} ${f(y2)} ${f(x)} ${f(y)}`;
const mirrored = ([x1, y1, x2, y2, x, y]: Edge): Edge => [2 * X - x1, y1, 2 * X - x2, y2, 2 * X - x, y];

// How many veins run inside a petal.
const RIBS = 5;

function petal(a: Edge, b: Edge, filled: boolean) {
  const tip = [a[4], a[5]];
  return {
    edges: [curve(a), curve(b)],
    /** The veins fan out between the two edges, from the base to the tip. */
    ribs: Array.from({ length: RIBS }, (_, i) => {
      const t = (i + 1) / (RIBS + 1);
      return curve(a.map((v, k) => v + (b[k] - v) * t) as Edge);
    }).join(""),
    /** The closed shape, for the soft fill of the side petals. */
    fill: filled ? `${curve(a)}C${f(b[2])} ${f(b[3])} ${f(b[0])} ${f(b[1])} ${X} ${WATER}Z` : "",
    tip,
  };
}

// Left halves of the side petals; the right ones are their mirror image.
const middle: [Edge, Edge] = [
  [1085, 625, 1008, 545, 1006, 433],
  [1150, 575, 1095, 475, 1006, 433],
];
const outer: [Edge, Edge] = [
  [1070, 668, 985, 640, 934, 565],
  [1095, 590, 1010, 555, 934, 565],
];
const tall: [Edge, Edge] = [
  [1084, 577, 1094, 470, X, 351],
  [2 * X - 1084, 577, 2 * X - 1094, 470, X, 351],
];
const pair = ([a, b]: [Edge, Edge]) => [petal(a, b, true), petal(mirrored(a), mirrored(b), true)];

/** Petals in layers, from the middle one outwards. */
export const PETALS = [[petal(...tall, false)], pair(middle), pair(outer)];

/** Turns a shape over the water line and presses it flat: the reflection. */
export const MIRROR = `matrix(1 0 0 -0.62 0 ${f(1.62 * WATER + 6)})`;

/** Points of a straight part of the axis, for the light and the way of the drop. */
export const axis = (fromY: number, toY: number) => `M${X} ${fromY}V${toY}`;
