"use client";

import { useRef } from "react";
import { gsap, useGSAP } from "@/lib/gsap";
import { place, TOUCH, type Point, type Segment } from "./geometry";

// The drop keeps to this height of the window while the page scrolls.
const LINE = 0.72;
// Slowest speed of the drop, in pixels per second; farther behind, it hurries.
const SPEED = 520;
const HURRY = 4;
const SAMPLE = 6;
// How long the drop takes to fade in, ms.
const APPEAR = 600;
// Tablet and phone have no lines: from the joint the drop moves over to the first card. It does so
// when the card reaches this height of the window, fading out, then falling in from a little above.
const NARROW = "(max-width: 1023px)";
const ARRIVE = 0.85;
const LEAVE = 200;
const FALL = 40;

const gap = (a: Point, b: Point) => Math.hypot(a.x - b.x, a.y - b.y);

/** Points of a path every few pixels, moved into the coordinates of the section. */
function sample(path: SVGPathElement, move = (p: Point): Point => p, step = SAMPLE) {
  const length = path.getTotalLength();
  const count = Math.max(1, Math.ceil(length / step));
  return Array.from({ length: count + 1 }, (_, i) => move(path.getPointAtLength((length * i) / count)));
}

/**
 * The way of the drop: down the lotus axis from the water where it landed (`[data-dew-route]`) to the pair of
 * leaves at the joint. Without the lotus it follows the branch to the leaves of the first card.
 */
function buildRoute(svg: SVGSVGElement, leaf: SVGPathElement | null) {
  const points: Point[] = [];
  if (leaf?.getAttribute("d") && leaf.ownerSVGElement) {
    const from = leaf.ownerSVGElement.getBoundingClientRect();
    const to = svg.getBoundingClientRect();
    const scale = from.width / leaf.ownerSVGElement.viewBox.baseVal.width;
    points.push(...sample(leaf, (p) => ({ x: from.x - to.x + p.x * scale, y: from.y - to.y + p.y * scale })));
  }
  const branch = points.length ? [] : (svg.parentElement?.querySelectorAll<SVGPathElement>("[data-branch]") ?? []);
  for (const path of branch) {
    if (path.hasAttribute("data-from-joint")) break;
    points.push(...sample(path));
    if (path.hasAttribute("data-rest")) break;
  }
  const lengths = [0];
  // How low the line of the window has to be for the drop to reach each point; it only grows.
  const due = [points[0]?.y ?? 0];
  for (let i = 1; i < points.length; i++) {
    lengths.push(lengths[i - 1] + gap(points[i - 1], points[i]));
    due.push(Math.max(due[i - 1], points[i].y));
  }
  return { points, lengths, due };
}

/**
 * The dew drop that rolls on after the big one has landed on the water, down to the first pair of small
 * leaves. It follows the scroll, forwards and back. On tablet and phone it then moves over to the
 * leaves of the first card. Hidden with reduced motion.
 * Without the first screen (Storybook) it starts at the beginning of the branch.
 */
export function BranchDrop({ segments }: { segments: Segment[] }) {
  const drop = useRef<SVGGElement>(null);
  const shape = useRef<SVGGElement>(null);
  // How far the drop has got; kept when the branch is measured again.
  const travelled = useRef(0);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        const node = drop.current;
        const svg = node?.ownerSVGElement;
        if (!node || !svg || segments.length === 0) return;
        const leaf = document.querySelector<SVGPathElement>("[data-dew-route]");
        let route: ReturnType<typeof buildRoute> | null = null;

        const narrow = window.matchMedia(NARROW);
        const root = svg.parentElement as HTMLElement;
        let shown = 0;
        let onCard = false;
        const tick = (_time: number, delta: number) => {
          // Waits until the light of the first drop has run through the lotus.
          if (leaf && !leaf.dataset.settled) return;
          route ??= buildRoute(svg, leaf);
          const { points, lengths, due } = route;
          if (points.length < 2) return;

          const top = svg.getBoundingClientRect().top;
          const card = narrow.matches && leaf ? root.querySelector<HTMLElement>("[data-hang]") : null;
          const target = card && place(card, root);
          const toCard = !!target && window.innerHeight * ARRIVE - top >= target.y;
          if (toCard !== onCard) {
            shown = Math.max(0, shown - delta / LEAVE);
            gsap.set(node, { opacity: shown });
            if (shown > 0) return;
            onCard = toCard;
            // Coming back, the drop shows up again at the joint.
            if (onCard) travelled.current = lengths[lengths.length - 1];
          }
          shown = Math.min(1, shown + delta / APPEAR);
          if (onCard && target) {
            const fall = FALL * (1 - gsap.parseEase("power2.in")(shown));
            gsap.set(node, { x: target.x, y: target.y - TOUCH - fall, opacity: shown });
            shape.current?.setAttribute("transform", "");
            return;
          }

          const reach = window.innerHeight * LINE - top;
          const below = due.findIndex((y) => y > reach);
          const wanted = lengths[below < 0 ? points.length - 1 : Math.max(0, below - 1)];
          const behind = wanted - travelled.current;
          const step = Math.min(Math.abs(behind), Math.max(SPEED, Math.abs(behind) * HURRY) * (Math.min(delta, 50) / 1000));
          travelled.current = Math.min(travelled.current + Math.sign(behind) * step, lengths[lengths.length - 1]);

          let i = lengths.findIndex((l) => l >= travelled.current);
          i = Math.max(1, i < 0 ? points.length - 1 : i);
          const a = points[i - 1];
          const b = points[i];
          const k = gsap.utils.clamp(0, 1, (travelled.current - lengths[i - 1]) / (lengths[i] - lengths[i - 1] || 1));

          const x = a.x + (b.x - a.x) * k;
          const y = a.y + (b.y - a.y) * k;
          // Passes behind the photo of the first screen, not over the face on it.
          const photo = document.querySelector(".portrait")?.getBoundingClientRect();
          const left = svg.getBoundingClientRect().left;
          const behindPhoto = !!photo?.width && left + x > photo.left && left + x < photo.right && top + y > photo.top && top + y < photo.bottom;
          gsap.set(node, { x, y, opacity: behindPhoto ? 0 : shown });
          // Stretches along the way while it rolls; round again when it rests.
          const stretch = 1 + Math.min(0.5, (step / Math.max(delta, 1)) * 0.6);
          const angle = (Math.atan2(b.y - a.y, b.x - a.x) * 180) / Math.PI + (behind < 0 ? 180 : 0);
          shape.current?.setAttribute("transform", step > 0.05 ? `rotate(${angle}) scale(${stretch} ${1 / Math.sqrt(stretch)})` : "");
        };

        gsap.ticker.add(tick);
        return () => gsap.ticker.remove(tick);
      });
    },
    { dependencies: [segments], revertOnUpdate: true },
  );

  return (
    <svg aria-hidden focusable="false" className="pointer-events-none absolute left-0 top-0 z-20 h-full w-full overflow-visible">
      <g ref={drop} data-drop="" opacity={0}>
        <g className="branch-drop">
          <g ref={shape}>
            <circle r="6" className="branch-drop__body" />
          </g>
          <circle cx="-2" cy="-2" r="1.7" className="branch-drop__light" />
        </g>
      </g>
    </svg>
  );
}
