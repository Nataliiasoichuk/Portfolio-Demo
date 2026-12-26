import { leafOutline, leafVein } from "./geometry";
import "./branch.css";

// Two leaves spreading to both sides of the point where the branch meets the card.
const ANGLES = [152, 28];

/**
 * Decorative pair of leaves on the top edge of a card, so it looks like the card hangs on them.
 * Put it inside a `relative` box. The leaves are filled with `canvas` to read on light covers.
 */
export function HangingLeaves() {
  return (
    <svg aria-hidden focusable="false" width="1" height="1" className="pointer-events-none absolute left-1/2 top-0 z-10 overflow-visible">
      <g className="branch-vein scale-75 fill-canvas sm:scale-100" style={{ strokeOpacity: "var(--vein-opacity)" }}>
        {ANGLES.map((angle) => (
          <g key={angle} transform={`translate(0 -6) rotate(${angle}) scale(1.16)`} strokeLinecap="round" strokeLinejoin="round">
            <path d={leafOutline} vectorEffect="non-scaling-stroke" />
            <path d={leafVein} fill="none" vectorEffect="non-scaling-stroke" />
          </g>
        ))}
      </g>
    </svg>
  );
}
