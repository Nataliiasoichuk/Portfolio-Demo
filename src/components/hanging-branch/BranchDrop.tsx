"use client";

import { useRef } from "react";
import { gsap, useGSAP } from "@/lib/gsap";
import type { Point, Segment } from "./geometry";

// The drop is on the first card by the time the top of the section reaches this height of the window.
const ARRIVE = 0.5;
// Further down it keeps to this height of the window while the page scrolls.
const LINE = 0.72;
// Slowest speed of the drop, in pixels per second; farther behind, it hurries.
const SPEED = 800;
const HURRY = 7;
const SAMPLE = 6;
// Scroll spent on a pixel of the way that does not go down: flat stretches are not crossed at once.
const FLAT = 0.3;
// Rest on each pair of leaves: this many seconds, and this much more scroll before going on.
const REST = 0.25;
const DWELL = 160;
// On the first card it stays for longer: this share of the window height.
const GOAL_DWELL = 0.5;

const gap = (a: Point, b: Point) => Math.hypot(a.x - b.x, a.y - b.y);

/** Points of a path every few pixels, moved into the coordinates of the section. */
function sample(path: SVGPathElement, move = (p: Point): Point => p, step = SAMPLE) {
  const length = path.getTotalLength();
  const count = Math.max(1, Math.ceil(length / step));
  return Array.from({ length: count + 1 }, (_, i) => move(path.getPointAtLength((length * i) / count)));
}

/**
 * The whole way of the drop: down the big leaf from where it landed (`[data-dew-route]`), then along
 * the branch. Where the next part starts behind the end of the last one, the drop goes back to it.
 */
function buildRoute(svg: SVGSVGElement, leaf: SVGPathElement | null) {
  const points: Point[] = [];
  if (leaf?.getAttribute("d") && leaf.ownerSVGElement) {
    const from = leaf.ownerSVGElement.getBoundingClientRect();
    const to = svg.getBoundingClientRect();
    const scale = from.width / leaf.ownerSVGElement.viewBox.baseVal.width;
    points.push(...sample(leaf, (p) => ({ x: from.x - to.x + p.x * scale, y: from.y - to.y + p.y * scale })));
  }
  const branchFrom = points.length;
  // Points where a pair of leaves is: the joint with the big leaf and the top of every card.
  const stops = new Set<number>();
  let goal = -1;
  svg.parentElement?.querySelectorAll<SVGPathElement>("[data-branch]:not([data-exit])").forEach((path) => {
    const part = sample(path);
    const last = points.at(-1);
    if (last && gap(last, part[0]) > SAMPLE * 2) {
      let near = -1;
      for (let i = points.length - 1; i >= branchFrom; i--) {
        if (gap(points[i], part[0]) < SAMPLE * 2) {
          near = i;
          break;
        }
      }
      if (near >= 0) points.push(...points.slice(near).reverse());
    }
    if (path.hasAttribute("data-from-joint")) stops.add(points.length);
    points.push(...part);
    if (path.hasAttribute("data-rest")) stops.add(points.length - 1);
    if (path.hasAttribute("data-goal")) goal = points.length - 1;
  });
  const lengths = [0];
  // How low the line of the window has to be for the drop to reach each point; it only grows.
  const due = [points[0]?.y ?? 0];
  for (let i = 1; i < points.length; i++) {
    const step = gap(points[i - 1], points[i]);
    lengths.push(lengths[i - 1] + step);
    due.push(Math.max(due[i - 1] + (stops.has(i - 1) ? (i - 1 === goal ? window.innerHeight * GOAL_DWELL : DWELL) : step * FLAT), points[i].y));
  }
  return { points, lengths, due, goal: goal < 0 ? points.length - 1 : goal, rests: [...stops].map((i) => lengths[i]) };
}

/**
 * The dew drop that rolls on after it has landed on the big leaf: down to the branch, past every
 * card, where it stays. It follows the scroll, forwards and back. Hidden with reduced motion.
 * Without the first screen (Storybook) it starts at the beginning of the branch.
 */
export function BranchDrop({ segments }: { segments: Segment[] }) {
  const drop = useRef<SVGGElement>(null);
  const shape = useRef<SVGGElement>(null);
  // How far the drop has got; kept when the branch is measured again.
  const travelled = useRef(0);
  // Seconds left to rest on the leaves it has reached.
  const resting = useRef(0);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        const node = drop.current;
        const svg = node?.ownerSVGElement;
        if (!node || !svg || segments.length === 0) return;
        const leaf = document.querySelector<SVGPathElement>("[data-dew-route]");
        let route: ReturnType<typeof buildRoute> | null = null;

        const tick = (_time: number, delta: number) => {
          if (resting.current > 0) {
            resting.current -= delta / 1000;
            return;
          }
          // Waits for the drop of the first screen to land.
          if (leaf && !leaf.dataset.landed) return;
          route ??= buildRoute(svg, leaf);
          const { points, lengths, due, goal, rests } = route;
          if (points.length < 2) return;

          const top = svg.getBoundingClientRect().top;
          const line = window.innerHeight * LINE - top;
          // Scroll at which the section counts as open, and how much of it is done.
          const open = window.scrollY + top - window.innerHeight * ARRIVE;
          const progress = open > 0 ? gsap.utils.clamp(0, 1, window.scrollY / open) : 1;
          const reach = Math.max(line, due[0] + (due[goal] - due[0]) * progress);
          const below = due.findIndex((y) => y > reach);
          const wanted = lengths[below < 0 ? points.length - 1 : Math.max(0, below - 1)];
          const behind = wanted - travelled.current;
          const step = Math.min(Math.abs(behind), Math.max(SPEED, Math.abs(behind) * HURRY) * (Math.min(delta, 50) / 1000));
          const next = travelled.current + Math.sign(behind) * step;
          // Forwards and back it stops on every pair of leaves on the way.
          const passed = rests.filter((at) =>
            behind > 0
              ? at > travelled.current + 0.5 && at <= next + 0.5
              : at < travelled.current - 0.5 && at >= next - 0.5,
          );
          const rest = behind > 0 ? passed[0] : passed.at(-1);
          travelled.current = rest ?? next;

          let i = lengths.findIndex((l) => l >= travelled.current);
          i = Math.max(1, i < 0 ? points.length - 1 : i);
          const a = points[i - 1];
          const b = points[i];
          const k = gsap.utils.clamp(0, 1, (travelled.current - lengths[i - 1]) / (lengths[i] - lengths[i - 1] || 1));
          const end = lengths[lengths.length - 1];

          // No rest where nobody sees it.
          const screen = a.y + svg.getBoundingClientRect().top;
          if (rest !== undefined && screen > 0 && screen < window.innerHeight) resting.current = REST;
          gsap.set(node, { x: a.x + (b.x - a.x) * k, y: a.y + (b.y - a.y) * k });
          gsap.to(node, {
            // It stays where the way ends; without leaves there (nothing to rest on) it goes out.
            opacity: travelled.current >= end - 1 && !rests.some((at) => at >= end - 1) ? 0 : 1,
            duration: 0.3,
            overwrite: "auto",
          });
          // Stretches along the way while it rolls; round again when it rests.
          const stretch = resting.current > 0 ? 1 : 1 + Math.min(0.5, (step / Math.max(delta, 1)) * 0.6);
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
