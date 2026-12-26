"use client";

import { useEffect, useRef, useState } from "react";
import { gsap, useGSAP } from "@/lib/gsap";
import { buildBranch, leafOutline, leafVein, type Point, type Segment } from "./geometry";
import "./branch.css";
import { BranchDrop } from "./BranchDrop";
import { LeafPair } from "./HangingLeaves";

// Position inside `root` without transforms: cards that are still sliding in do not count.
function place(el: HTMLElement, root: HTMLElement): Point {
  let x = el.offsetWidth / 2;
  let y = 0;
  for (let node: HTMLElement | null = el; node && node !== root; node = node.offsetParent as HTMLElement | null) {
    x += node.offsetLeft;
    y += node.offsetTop;
  }
  return { x, y };
}

/**
 * One-line branch that the cards of a section hang on. It starts at the stem of the big leaf on the
 * first screen (`[data-branch-start]`) or at the right edge, and touches the top of every
 * `[data-hang]` element of its parent. The parent must be `relative`.
 * Each part draws itself once when it is scrolled into view.
 */
export function HangingBranch() {
  const ref = useRef<SVGSVGElement>(null);
  const drawn = useRef(new Set<string>());
  const [segments, setSegments] = useState<Segment[]>([]);

  useEffect(() => {
    const root = ref.current?.parentElement;
    if (!root) return;
    let frame = 0;
    const measure = () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        const tops = Array.from(root.querySelectorAll<HTMLElement>("[data-hang]"), (el) => place(el, root));
        const marker = document.querySelector("[data-branch-start]")?.getBoundingClientRect();
        const box = root.getBoundingClientRect();
        const start = marker?.width ? { x: marker.x + marker.width / 2 - box.x, y: marker.y + marker.height / 2 - box.y } : null;
        const next = buildBranch(tops, root.clientWidth, start);
        setSegments((old) => (JSON.stringify(old) === JSON.stringify(next) ? old : next));
      });
    };
    // The page height changes when fonts or cards arrive, the width when the window does.
    const observer = new ResizeObserver(measure);
    observer.observe(root);
    observer.observe(document.body);
    window.addEventListener("resize", measure);
    return () => {
      cancelAnimationFrame(frame);
      observer.disconnect();
      window.removeEventListener("resize", measure);
    };
  }, []);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        ref.current?.querySelectorAll<SVGGElement>("[data-segment]").forEach((group) => {
          const key = group.dataset.segment as string;
          const path = group.querySelector<SVGPathElement>("[data-branch]");
          if (!path || drawn.current.has(key)) return;
          const length = path.getTotalLength();
          const delay = Number(group.dataset.step) * 0.25;
          const timeline = gsap.timeline({
            delay,
            scrollTrigger: { trigger: path, start: "clamp(top 88%)", once: true },
            onComplete: () => void drawn.current.add(key),
          });
          timeline.fromTo(
            path,
            { opacity: 0, strokeDasharray: `${length} ${length + 10}`, strokeDashoffset: length },
            { opacity: 1, strokeDashoffset: 0, duration: 0.6, ease: "power1.inOut", clearProps: "all" },
          );
          const leaf = group.querySelector("[data-branch-leaf]");
          if (leaf) timeline.from(leaf, { opacity: 0, duration: 0.3 }, ">-0.2");
        });
      });
    },
    { scope: ref, dependencies: [segments], revertOnUpdate: true },
  );

  return (
    <>
      <svg ref={ref} aria-hidden focusable="false" className="pointer-events-none absolute left-0 top-0 h-full w-full overflow-visible">
        {/* Under the branch: the line from the stem is never covered. */}
        {segments.map(
          (s) =>
            s.joint && (
              <g key={s.key} data-joint="" transform={`translate(${s.joint.x} ${s.joint.y + 6})`}>
                <LeafPair joint />
              </g>
            ),
        )}
        <g className="branch-vein fill-none opacity-(--vein-opacity)" strokeLinecap="round" strokeLinejoin="round">
          {segments.map((s) => (
            <g key={s.key} data-segment={s.key} data-step={s.step}>
              <path data-branch="" data-from-joint={s.joint ? "" : undefined} data-rest={s.rest ? "" : undefined} data-exit={s.exit ? "" : undefined} data-goal={s.goal ? "" : undefined} d={s.d} />
              {s.leaf && (
                <g transform={`translate(${s.leaf.x} ${s.leaf.y}) rotate(${s.leaf.angle}) scale(0.5)`}>
                  <g data-branch-leaf="">
                    <path d={leafOutline} vectorEffect="non-scaling-stroke" />
                    <path d={leafVein} vectorEffect="non-scaling-stroke" />
                  </g>
                </g>
              )}
            </g>
          ))}
        </g>
      </svg>
      {/* Above the leaves of the cards, so the drop is seen resting on them. */}
      <BranchDrop segments={segments} />
    </>
  );
}
