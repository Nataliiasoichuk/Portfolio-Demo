"use client";

import { useEffect, useId, useRef, useState } from "react";
import { gsap, useGSAP } from "@/lib/gsap";
import { petalPath, veinPath } from "../flower/shapes";
import "./blossoms.css";

type Card = { x: number; y: number; width: number; height: number; place: number };

// The blossoms leave the heart of the flower with the first scroll and follow it down. Scrolled this
// far, in pixels, the first one is born.
const START = 20;
// By the scroll a blossom would reach its card when the card's top is at this height of the window.
const ARRIVE = 0.76;
// Once a card's top is above this height of the window, its blossom does not wait for the scroll.
const IN_SIGHT = 0.82;
// Seconds of the whole way at the fastest, and of the way back.
const FLIGHT = 2;
const BACK = 1.2;
// Cards in one row take turns: each next one is born this many seconds later.
const TURN = 0.35;
// When the scroll has rested this long, blossoms still waiting for their card fade so as not to
// cover the text.
const REST = 1200;
const FADED = 0.25;
// Once everything has settled and faded, nothing is measured until the next scroll, ms.
const SLEEP = 2500;
// Cards with tops closer than this share a row.
const SAME_ROW = 120;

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
 * screen (`[data-blossom-source]`), one for each card, glide down in an arc as the page scrolls, and
 * open on their cards from above while the frames light up. Scrolling back takes them home. Cards are the
 * elements with `data-drop-target` in the parent, which must be `relative`. Hidden with reduced
 * motion.
 */
export function Blossoms() {
  const ref = useRef<SVGSVGElement>(null);
  const [cards, setCards] = useState<Card[]>([]);
  // Each flight: how far it is (0 … 1) and how long it has waited to be born, kept when the section
  // is measured again.
  const way = useRef<{ p: number; wait: number }[]>([]);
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
        let scrolled = window.scrollY;
        let still = 0;
        let settled = false;

        // The frame of the card lights up while its blossom is on it.
        const land = (i: number, down: boolean) => {
          landed[i] = down;
          gsap.to(frames[i], { opacity: down ? 1 : 0, duration: 0.4, overwrite: "auto" });
        };

        const ease = gsap.parseEase("sine.inOut");
        let solid = 1;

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
          const seconds = Math.min(delta, 50) / 1000;

          settled = Boolean(ready);
          cards.forEach((card, i) => {
            const flight = (way.current[i] ??= { p: 0, wait: 0 });
            // How far the scroll has taken it; all the way once its card can be seen.
            const arrival = Math.max(START + 1, top + card.y - height * ARRIVE);
            let goal = gsap.utils.clamp(0, 1, (window.scrollY - START) / (arrival - START));
            if (window.scrollY > START && own.y + card.y < height * IN_SIGHT) goal = 1;
            if (!ready) goal = 0;

            if (flight.p === 0) {
              flight.wait = goal > 0 ? flight.wait + seconds : 0;
              if (goal === 0 || flight.wait < card.place * TURN) {
                if (goal > 0) settled = false;
                gsap.set(blossoms[i], { opacity: 0 });
                return;
              }
            }

            const step = gsap.utils.clamp(-seconds / BACK, seconds / FLIGHT, goal - flight.p);
            const p = gsap.utils.clamp(0, 1, flight.p + step);
            flight.p = p;
            if (p !== goal) settled = false;

            const e = ease(p);
            // Sideways it is over the card before it is down, so it settles from straight above.
            const across = ease(Math.min(1, p / 0.8));
            const x = from.x + (card.x - from.x) * across;
            const y = from.y + (card.y - 8 - from.y) * e - Math.sin(Math.PI * p) * 60;
            const open = ease(gsap.utils.clamp(0, 1, (p - 0.65) / 0.35));
            // A slow rocking instead of turning over.
            const turn = Math.sin(p * Math.PI * 2) * 24 * (i % 2 ? -1 : 1);
            const size = gsap.utils.clamp(0.6, 1.1, card.width / 380);
            const born = ease(Math.min(1, p / 0.2));
            gsap.set(blossoms[i], { x, y, opacity: Math.min(1, p / 0.06) * (p < 0.97 ? solid : 1) });
            blossoms[i].firstElementChild?.setAttribute("transform", `rotate(${turn}) scale(${size * (0.3 + 0.7 * born)})`);
            blossoms[i].querySelectorAll("[data-leaf]").forEach((leaf, j) => {
              const angle = (j - 2) * (14 + 24 * open);
              leaf.setAttribute("transform", `rotate(${angle}) scale(${0.7 + 0.3 * open} ${0.7 + 0.1 * open})`);
            });

            const down = p > 0.97;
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
