// Shapes and the path of the branch that the project cards hang on.

export type Point = { x: number; y: number };

export type Segment = {
  key: string;
  d: string;
  /** Order inside one appearance: segments are drawn one after another. */
  step: number;
  /** A small leaf that grows on the branch at the end of this segment. */
  leaf?: Point & { angle: number };
  /** A pair of leaves that hides where this segment joins the stem of the big leaf. */
  joint?: Point;
  /** The segment ends on the leaves of a card: the way of the drop can end there. */
  rest?: boolean;
};

/** A leaf 50 units long that starts at 0,0 and points to the right. */
export const leafOutline = "M0 0C8 -18 32 -22 50 0C32 22 8 18 0 0Z";
export const leafVein = "M0 0C14 -3 26 -2 38 0";

/** How far above the top of a cover the branch touches it: the leaves hide the joint. */
export const TOUCH = 6;

/** Top centre of `el` inside `root`, without transforms: cards that are still sliding in do not count. */
export function place(el: HTMLElement, root: HTMLElement): Point {
  let x = el.offsetWidth / 2;
  let y = 0;
  for (let node: HTMLElement | null = el; node && node !== root; node = node.offsetParent as HTMLElement | null) {
    x += node.offsetLeft;
    y += node.offsetTop;
  }
  return { x, y };
}

const f = (v: number) => v.toFixed(1);
const c = (x1: number, y1: number, x2: number, y2: number, x: number, y: number) =>
  `C${f(x1)} ${f(y1)} ${f(x2)} ${f(y2)} ${f(x)} ${f(y)}`;

/** Cards with tops closer than this share a row (the middle card sits a step lower). */
const SAME_ROW = 120;

function toRows(tops: Point[]) {
  const rows: Point[][] = [];
  for (const p of [...tops].sort((a, b) => a.y - b.y)) {
    const row = rows.find((r) => Math.abs(r[0].y - p.y) < SAME_ROW);
    if (row) row.push(p);
    else rows.push([p]);
  }
  // The branch comes from the right.
  return rows.map((r) => r.sort((a, b) => b.x - a.x));
}

/**
 * Path of the branch.
 * @param tops the top centre of every cover, relative to the section
 * @param width width of the section
 * @param start end of the big leaf's stem, if it is on the screen
 */
export function buildBranch(tops: Point[], width: number, start: Point | null): Segment[] {
  if (tops.length === 0) return [];
  const rows = toRows(tops);
  const phone = width < 640;
  const from = start && start.x < width - 16 ? start : null;
  // The line that goes down the right side.
  const side = width - (width < 1024 ? 10 : 40);
  const segments: Segment[] = [];
  let sideY: number | null = null;

  rows.forEach((row, r) => {
    const rowTop = Math.min(...row.map((p) => p.y));
    const first = row[0];
    const y = first.y - TOUCH;

    if (!phone && r === 0) {
      // From the stem (or the edge of the screen) to the rightmost card.
      const d = from
        ? `M${f(from.x)} ${f(from.y)}` +
          // First on in the direction of the stem, then over to the right.
          c(from.x + 9, from.y + 40, side, from.y - 6, side - 6, from.y + 62) +
          c(side - 20, first.y - 110, first.x + 190, y, first.x, y)
        : `M${f(width + 4)} ${f(y - 80)}` + c(width - 60, y - 80, first.x + 120, y, first.x, y);
      segments.push({ key: "start", d, step: 0, rest: true });
      // With more rows the branch also has to go on down the right side.
      if (rows.length > 1) sideY = from ? from.y + 62 : y - 80;
    } else {
      // Down the right side to the height of this row, then over to the first card.
      const turn = rowTop - 82;
      if (sideY === null) {
        const sx = from ? from.x : width + 4;
        const sy = from ? from.y : Math.max(0, turn - 280);
        const bend = Math.min(sy + 100, turn);
        segments.push({ key: `side-${r}`, d: `M${f(sx)} ${f(sy)}` + c(side, sy + 10, side, sy + 50, side, bend) + `L${f(side)} ${f(turn)}`, step: 0 });
      } else {
        segments.push({ key: `side-${r}`, d: `M${f(side)} ${f(sideY)}L${f(side)} ${f(turn)}`, step: 0 });
      }
      sideY = turn;
      const d =
        `M${f(side)} ${f(turn)}` +
        c(side, turn + 34, first.x + 60, first.y - 54, first.x, first.y - 48) +
        c(first.x - 30, first.y - 44, first.x + 16, first.y - 30, first.x, y);
      segments.push({ key: `start-${r}`, d, step: 1, rest: true });
    }

    // Over a crest from card to card, to the left.
    for (let i = 1; i < row.length; i++) {
      const p = row[i - 1];
      const q = row[i];
      const half = (p.x - q.x) / 2;
      const top = { x: q.x + half, y: Math.min(p.y, q.y) - 52 };
      segments.push({
        key: `up-${r}-${i}`,
        d: `M${f(p.x)} ${f(p.y - TOUCH)}` + c(p.x - half * 0.6, p.y - TOUCH, top.x + half * 0.6, top.y, top.x, top.y),
        step: i * 2 - 1,
        leaf: { ...top, angle: -100 },
      });
      segments.push({
        key: `down-${r}-${i}`,
        d: `M${f(top.x)} ${f(top.y)}` + c(top.x - half * 0.6, top.y, q.x + half * 0.6, q.y - TOUCH, q.x, q.y - TOUCH),
        step: i * 2,
        rest: true,
      });
    }

    // The first row ends by leaving the screen on the left.
    if (!phone && r === 0) {
      const last = row[row.length - 1];
      const end = last.y - TOUCH;
      segments.push({
        key: "end",
        d: `M${f(last.x)} ${f(end)}` + c(last.x - 100, end, last.x - 190, end - 74, -10, end - 44),
        step: row.length * 2 - 1,
      });
    }
  });

  if (from && segments[0]) segments[0].joint = from;

  return segments;
}
