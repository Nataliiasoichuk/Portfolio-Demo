"use client";

import { useEffect, useId, useRef, useState } from "react";
import { gsap, useGSAP } from "@/lib/gsap";
import { petalPath, veinPath } from "../flower/shapes";
import "./blossoms.css";

type Card = { x: number; y: number; width: number; height: number };

// Seconds one blossom flies, and between one birth and the next.
const FLIGHT = 4.5;
const TURN = 0.9;
// The part of the flight a blossom first grows in the heart of the flower before it leaves.
const BIRTH = 0.18;

const PETAL_ANGLES = [-72, -36, 0, 36, 72];

/** Position inside `root` without transforms: cards that are still sliding in do not count. */
function measureCards(root: HTMLElement): Card[] {
  const cards: Card[] = [];
  for (const el of root.querySelectorAll<HTMLElement>("[data-drop-target]")) {
    let x = 0;
    let y = 0;
    for (let node: HTMLElement | null = el; node && node !== root; node = node.offsetParent as HTMLElement | null) {
      x += node.offsetLeft;
      y += node.offsetTop;
    }
    cards.push({ x: x + el.offsetWidth / 2, y, width: el.offsetWidth, height: el.offsetHeight });
  }
  return cards;
}

/**
 * The small blossoms of the Projects section. Once the flower of the first screen is open they are
 * born one by one in its heart (`[data-blossom-source]`), one for each card, glide down in an arc and
 * open on their cards from above while the frames light up. The flight runs on its own time, not with
 * the scroll, and the blossoms stay on the cards. Cards are the elements with `data-drop-target` in
 * the parent, which must be `relative`. Hidden with reduced motion.
 */
export function Blossoms() {
  const ref = useRef<SVGSVGElement>(null);
  const [cards, setCards] = useState<Card[]>([]);
  // Seconds since the flower opened, kept when the section is measured again.
  const clock = useRef(0);
  const id = useId();

  useEffect(() => {
    const root = ref.current?.parentElement;
    if (!root) return;
    let frame = 0;
    const measure = () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        const next = measureCards(root);
        setCards((old) => (JSON.stringify(old) === JSON.stringify(next) ? old : next));
      });
    };
    // The page height changes when fonts or cards arrive, the width when the window does.
    const observer = new ResizeObserver(measure);
    observer.observe(root);
    observer.observe(document.body);
    return () => {
      cancelAnimationFrame(frame);
      observer.disconnect();
    };
  }, []);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        const svg = ref.current;
        if (!svg || cards.length === 0) return;
        const source = document.querySelector<SVGCircleElement>("[data-blossom-source]");
        const blossoms = Array.from(svg.querySelectorAll<SVGGElement>("[data-blossom]"));
        const frames = Array.from(svg.querySelectorAll<SVGRectElement>("[data-card]"));
        const landed = cards.map(() => false);
        const ease = gsap.parseEase("sine.inOut");

        // The frame of the card lights up when its blossom arrives.
        const land = (i: number) => {
          landed[i] = true;
          gsap.to(frames[i], { opacity: 1, duration: 0.6 });
        };

        const tick = (_time: number, delta: number) => {
          // They wait for the flower to open.
          if (source && !source.ownerSVGElement?.dataset.open) return;
          clock.current += Math.min(delta, 50) / 1000;
          const own = svg.getBoundingClientRect();
          const box = source?.getBoundingClientRect();
          // Without the first screen (Storybook) they start at the top of the section.
          const from = box ? { x: box.x + box.width / 2 - own.x, y: box.y + box.height / 2 - own.y } : { x: own.width / 2, y: 24 };

          cards.forEach((card, i) => {
            const p = gsap.utils.clamp(0, 1, (clock.current - i * TURN) / FLIGHT);
            if (p === 0) return;

            const way = gsap.utils.clamp(0, 1, (p - BIRTH) / (1 - BIRTH));
            const e = ease(way);
            // Sideways it is over the card before it is down, so it settles from straight above.
            const across = ease(Math.min(1, way / 0.8));
            const x = from.x + (card.x - from.x) * across;
            const y = from.y + (card.y - 8 - from.y) * e - Math.sin(Math.PI * way) * 60;
            const open = ease(gsap.utils.clamp(0, 1, (way - 0.65) / 0.35));
            // A slow rocking instead of turning over.
            const turn = Math.sin(way * Math.PI * 2) * 24 * (i % 2 ? -1 : 1);
            const size = gsap.utils.clamp(0.6, 1.1, card.width / 380);
            const born = ease(Math.min(1, p / BIRTH));
            gsap.set(blossoms[i], { x, y, opacity: Math.min(1, p / 0.08) });
            blossoms[i].firstElementChild?.setAttribute("transform", `rotate(${turn}) scale(${size * (0.15 + 0.85 * born)})`);
            blossoms[i].querySelectorAll("[data-leaf]").forEach((leaf, j) => {
              const angle = (j - 2) * (14 + 24 * open);
              leaf.setAttribute("transform", `rotate(${angle}) scale(${0.7 + 0.3 * open} ${0.7 + 0.1 * open})`);
            });

            if (way > 0.97 && !landed[i]) land(i);
          });
          // All have arrived and stay: nothing more to do in each frame.
          if (clock.current >= (cards.length - 1) * TURN + FLIGHT) gsap.ticker.remove(tick);
        };

        gsap.ticker.add(tick);
        return () => gsap.ticker.remove(tick);
      });
    },
    { scope: ref, dependencies: [cards], revertOnUpdate: true },
  );

  return (
    <svg ref={ref} aria-hidden focusable="false" className="pointer-events-none absolute left-0 top-0 z-20 h-full w-full overflow-visible">
      <defs>
        <linearGradient id={id} gradientUnits="userSpaceOnUse" x1="0" y1="0" x2="0" y2="-70">
          <stop offset="0" style={{ stopColor: "var(--color-accent)" }} stopOpacity=".95" />
          <stop offset="1" style={{ stopColor: "var(--color-ink)" }} stopOpacity=".45" />
        </linearGradient>
      </defs>
      {cards.map((c, i) => (
        <rect key={i} data-card="" className="card-frame" x={c.x - c.width / 2} y={c.y} width={c.width} height={c.height} opacity={0} />
      ))}
      {cards.map((_, i) => (
        <g key={i} data-blossom="" className="blossom" opacity={0}>
          <g>
            {PETAL_ANGLES.map((angle) => (
              <g key={angle} data-leaf="" transform={`rotate(${angle})`}>
                <path d={petalPath(70, 22)} fill={`url(#${id})`} strokeWidth="1" style={{ stroke: "var(--color-ink)" }} />
                <path d={veinPath(70, 22, 5)} fill="none" strokeWidth=".5" style={{ stroke: "var(--color-ink)" }} strokeOpacity=".6" />
              </g>
            ))}
            <circle r="6" style={{ fill: "var(--color-accent)" }} />
          </g>
        </g>
      ))}
    </svg>
  );
}
