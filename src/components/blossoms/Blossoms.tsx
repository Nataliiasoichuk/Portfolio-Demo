"use client";

import { useEffect, useId, useRef, useState } from "react";
import { gsap, useGSAP } from "@/lib/gsap";
import { petalPath, veinPath } from "../flower/shapes";
import "./blossoms.css";

type Card = { x: number; y: number; width: number; height: number; place: number };

// The blossoms leave the flower with the first scroll and follow it: each one is on its card when
// the top of the card reaches this height of the window.
const ARRIVE = 0.76;
// Cards in one row take turns: each next one after this much more scroll, a share of the window.
const TURN = 0.3;
// Scroll before the first blossom is born, in pixels.
const START = 20;
// How fast a blossom catches up with the scroll; larger is quicker.
const FOLLOW = 4;
// When the scroll has rested this long, blossoms still in the air fade so as not to cover the text.
const REST = 1200;
const FADED = 0.2;
// Once everything has settled and faded, nothing is measured until the next scroll.
const SLEEP = 2500;
// Cards with tops closer than this share a row.
const SAME_ROW = 120;

// The rings on the water: half-width, half-height and opacity, from the closest one.
const RINGS = [
  [40, 8, 0.8],
  [72, 15, 0.5],
  [108, 23, 0.25],
];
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
    const place = cards.filter((c) => Math.abs(c.y - y) < SAME_ROW).length;
    cards.push({ x: x + el.offsetWidth / 2, y, width: el.offsetWidth, height: el.offsetHeight, place });
  }
  return cards;
}

/**
 * The small blossoms of the Projects section. They are born at the foot of the flower of the first
 * screen (`[data-blossom-source]`), one for each card, fly down turning as the page scrolls, and
 * open on their cards, where rings spread as on water. Scrolling back takes them home. Cards are the
 * elements with `data-drop-target` in the parent, which must be `relative`. Hidden with reduced
 * motion.
 */
export function Blossoms() {
  const ref = useRef<SVGSVGElement>(null);
  const [cards, setCards] = useState<Card[]>([]);
  // How far each blossom is on its way (0 … 1), kept when the section is measured again.
  const way = useRef<number[]>([]);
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
        const rings = Array.from(svg.querySelectorAll<SVGGElement>("[data-card]"));
        const landed = cards.map(() => false);
        let scrolled = window.scrollY;
        let still = 0;
        let solid = 1;
        let settled = false;

        const land = (i: number, down: boolean) => {
          landed[i] = down;
          if (!down) {
            gsap.to(rings[i], { opacity: 0, duration: 0.3, overwrite: "auto" });
            return;
          }
          gsap.fromTo(rings[i], { opacity: 0 }, { opacity: 1, duration: 0.2, overwrite: "auto" });
          gsap.fromTo(
            rings[i].querySelectorAll("ellipse"),
            { scale: 0.2, transformOrigin: "50% 50%" },
            { scale: 1, duration: 1, stagger: 0.16, ease: "power2.out", overwrite: "auto" },
          );
        };

        const tick = (_time: number, delta: number) => {
          still = window.scrollY === scrolled ? still + delta : 0;
          scrolled = window.scrollY;
          // A resting blossom is not measured again: that would be work in every frame for nothing.
          if (settled && still > SLEEP) return;
          solid += ((still > REST ? FADED : 1) - solid) * Math.min(1, delta / 250);
          // They wait for the flower to open.
          const ready = !source || source.ownerSVGElement?.dataset.open;
          const own = svg.getBoundingClientRect();
          const top = own.top + window.scrollY;
          const height = window.innerHeight;
          const box = source?.getBoundingClientRect();
          // Without the first screen (Storybook) they start at the top of the section.
          const from = box ? { x: box.x + box.width / 2 - own.x, y: box.y + box.height / 2 - own.y } : { x: own.width / 2, y: 24 };

          settled = Boolean(ready);
          cards.forEach((card, i) => {
            const arrival = Math.max(START + 1, top + card.y - height * ARRIVE + card.place * height * TURN);
            const goal = ready ? gsap.utils.clamp(0, 1, (window.scrollY - START) / (arrival - START)) : 0;
            const before = way.current[i] ?? 0;
            let p = before + (goal - before) * Math.min(1, (Math.min(delta, 50) / 1000) * FOLLOW);
            if (Math.abs(goal - p) < 0.002) p = goal;
            way.current[i] = p;
            if (p !== goal) settled = false;

            const air = Math.sin(Math.PI * p);
            const size = gsap.utils.clamp(0.6, 1.1, card.width / 380);
            // Side to side over the way, towards the card.
            const sway = Math.sin(p * Math.PI * 3) * Math.min(90, own.width * 0.12) * air * (i % 2 ? -1 : 1);
            const x = from.x + (card.x - from.x) * gsap.parseEase("sine.inOut")(p) + sway;
            const y = from.y + (card.y - 8 - from.y) * p;
            const open = gsap.utils.clamp(0, 1, (p - 0.8) / 0.2);
            const turn = p < 1 ? gsap.parseEase("sine.inOut")(p) * 360 : 0;
            const tilt = 1 - 0.6 * air * Math.abs(Math.sin(p * 9));
            const born = gsap.utils.clamp(0, 1, p / 0.18);
            gsap.set(blossoms[i], { x, y, opacity: gsap.utils.clamp(0, 1, p / 0.05) * (p < 0.98 ? solid : 1) });
            blossoms[i].firstElementChild?.setAttribute("transform", `rotate(${turn}) scale(${size * (0.3 + 0.7 * born)})`);
            blossoms[i].querySelectorAll("[data-leaf]").forEach((leaf, j) => {
              const angle = (j - 2) * (10 + 28 * open);
              leaf.setAttribute("transform", `rotate(${angle}) scale(${0.55 + (tilt - 0.55) * (1 - open) + 0.45 * open} ${0.65 + 0.15 * open})`);
            });

            const down = p > 0.98;
            if (down !== landed[i]) land(i, down);
          });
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
      {cards.map((c, i) => {
        const size = Math.min(1.15, Math.max(0.8, c.width / 350));
        return (
          <g key={i} data-card="" className="ripple" opacity={0}>
            <rect className="ripple__frame" x={c.x - c.width / 2} y={c.y} width={c.width} height={c.height} />
            {RINGS.map(([rx, ry, opacity]) => (
              <ellipse key={rx} cx={c.x} cy={c.y} rx={rx * size} ry={ry * size} opacity={opacity} />
            ))}
          </g>
        );
      })}
      {cards.map((_, i) => (
        <g key={i} data-blossom="" className="blossom" opacity={0}>
          <g>
            {PETAL_ANGLES.map((angle) => (
              <g key={angle} data-leaf="" transform={`rotate(${angle})`}>
                <path d={petalPath(70, 22)} fill={`url(#${id})`} strokeWidth="1" style={{ stroke: "var(--color-ink)" }} />
                <path d={veinPath(70, 22)} fill="none" strokeWidth=".5" style={{ stroke: "var(--color-ink)" }} strokeOpacity=".6" />
              </g>
            ))}
            <circle r="6" style={{ fill: "var(--color-accent)" }} />
          </g>
        </g>
      ))}
    </svg>
  );
}
