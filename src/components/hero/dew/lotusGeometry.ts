// Places on the lotus behind the first screen, in units of the desktop artboard (1440 × 1200).
// The lines themselves are in lotusPaths.ts. DewAnimation draws them, morningDew lights them up.

export type Point = [number, number];

/** The axis of the flower: the stem the dew drop rolls down. */
export const X = 1165;
export const TOP = 120;
/** Where the petals meet on the water; the big drop lands here. */
export const WATER = 668;
/** The end of the axis under the pair of small leaves: the branch of the Projects section starts
    here, and the dew drop and the pulse of light both stop here. */
export const JOINT: Point = [X, 1145];

/** Points of a straight part of the axis, for the light and the way of the drop. */
export const axis = (fromY: number, toY: number) => `M${X} ${fromY}V${toY}`;
