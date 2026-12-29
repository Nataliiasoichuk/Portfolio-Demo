"use client";

import { useEffect, useRef, useState } from "react";
import { gsap, useGSAP } from "@/lib/gsap";
import "./drop-ripples.css";

type Point = { x: number; y: number };
type Card = { x: number; y: number; width: number; height: number; place: number };

// On the stem the drop keeps to this height of the window while the page scrolls.
const LINE = 0.72;
// Slowest speed along the stem, in pixels per second; farther behind, it hurries.
const SPEED = 1200;
const HURRY = 7;
// A card gets the drop when its top reaches this height of the window. Cards in one row take turns:
// each next one after this much more scroll, as a share of the window height.
const ARRIVE = 0.78;
const TURN = 0.2;
// Seconds of the jump from the stem to a card and from card to card.
const FLIGHT = 0.6;
// How long the drop takes to fade in, ms.
const APPEAR = 600;
// Room left between the buttons of the first screen and the drop, in pixels.
const CLEAR = 16;
// Cards with tops closer than this share a row.
const SAME_ROW = 120;
// How long the drop keeps being measured after the last scroll or resize, ms. Then it rests.
const AWAKE = 1500;

// The rings on the water: half-width, half-height and opacity, from the closest one.
const RINGS = [
  [26, 6, 0.95],
  [52, 12, 0.65],
  [86, 19, 0.4],
  [124, 27, 0.22],
];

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

/** The stem of the lotus below the water (`[data-dew-route]`), in the coordinates of the section. */
function measureStem(svg: SVGSVGElement, stem: SVGPathElement | null) {
  const from = stem?.getAttribute("d") ? stem.ownerSVGElement : null;
  if (!stem || !from) {
    // Without the first screen (Storybook) the drop waits at the top of the section.
    const x = svg.clientWidth / 2;
    return { start: { x, y: 24 }, end: { x, y: 25 } };
  }
  const box = from.getBoundingClientRect();
  const own = svg.getBoundingClientRect();
  const scale = box.width / from.viewBox.baseVal.width;
  const move = (p: Point) => ({ x: box.x - own.x + p.x * scale, y: box.y - own.y + p.y * scale });
  const start = move(stem.getPointAtLength(0));
  // The drop lies above the page, so where the buttons and links of the first screen cross the stem
  // (the phone), it starts under them and not on top.
  const block = document.querySelector(".hero .intro");
  const sides = block?.getBoundingClientRect();
  if (block && sides && start.x + own.x > sides.left && start.x + own.x < sides.right) {
    const bottom = Math.max(...Array.from(block.querySelectorAll("a"), (a) => a.getBoundingClientRect().bottom));
    start.y = Math.max(start.y, bottom - own.y + CLEAR);
  }
  return { start, end: move(stem.getPointAtLength(stem.getTotalLength())) };
}

/**
 * The small dew drop of the projects section. After the light has run through the lotus it rolls down
 * the stem, then jumps from card to card as the page scrolls, forwards and back, and rings spread on
 * the card it lands on. Cards are the elements with `data-drop-target` in its parent, which must be
 * `relative`. Hidden with reduced motion.
 */
export function DropRipples() {
  const ref = useRef<SVGSVGElement>(null);
  const [cards, setCards] = useState<Card[]>([]);
  // Where the drop is, kept when the section is measured again: how far down the stem (0 … 1), the
  // card it sits on (-1 is the stem) and the jump it is making.
  const down = useRef(0);
  const on = useRef(-1);
  const jump = useRef<{ from: Point; to: number; t: number } | null>(null);
  const last = useRef<Point>({ x: 0, y: 0 });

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
        const node = svg?.querySelector<SVGGElement>("[data-drop]");
        if (!svg || !node || cards.length === 0) return;
        const stem = document.querySelector<SVGPathElement>("[data-dew-route]");
        const rings = Array.from(svg.querySelectorAll<SVGGElement>("[data-card]"));
        let shown = 0;
        // A resting drop is not measured again: that would be work in every frame for nothing.
        let until = 0;
        let moving = true;
        const wake = () => (until = performance.now() + AWAKE);
        wake();
        window.addEventListener("scroll", wake, { passive: true });
        window.addEventListener("resize", wake);

        const light = (i: number) => {
          gsap.fromTo(rings[i], { opacity: 0 }, { opacity: 1, duration: 0.2, overwrite: "auto" });
          gsap.fromTo(
            rings[i].querySelectorAll("ellipse"),
            { scale: 0.2, transformOrigin: "50% 50%" },
            { scale: 1, duration: 0.8, stagger: 0.1, ease: "power2.out", overwrite: "auto" },
          );
        };
        const dim = (i: number) => gsap.to(rings[i], { opacity: 0, duration: 0.3, overwrite: "auto" });
        if (on.current >= cards.length) on.current = -1;
        if (on.current >= 0) gsap.set(rings[on.current], { opacity: 1 });

        const tick = (_time: number, delta: number) => {
          // Waits until the light of the first drop has run through the lotus.
          if (stem && !stem.dataset.settled) return;
          if (!moving && !jump.current && shown >= 1 && performance.now() > until) return;
          const { start, end } = measureStem(svg, stem);
          const length = Math.max(1, end.y - start.y);
          const top = svg.getBoundingClientRect().top;
          const onStem = (): Point => ({ x: start.x + (end.x - start.x) * down.current, y: start.y + length * down.current });
          const onCard = (i: number): Point => ({ x: cards[i].x, y: cards[i].y - 3 });

          const reach = window.innerHeight * ARRIVE - top;
          let wanted = -1;
          cards.forEach((c, i) => {
            if (reach >= c.y + c.place * TURN * window.innerHeight) wanted = i;
          });

          let at: Point;
          let stretch = 1;
          let angle = 0;
          if (jump.current) {
            const flight = jump.current;
            flight.t = Math.min(1, flight.t + Math.min(delta, 50) / 1000 / FLIGHT);
            const to = flight.to < 0 ? onStem() : onCard(flight.to);
            const { from } = flight;
            // Over an arc.
            const peak = { x: (from.x + to.x) / 2, y: Math.min(from.y, to.y) - 90 };
            const t = gsap.parseEase("power1.inOut")(flight.t);
            const bend = (a: number, b: number, c: number) => (1 - t) ** 2 * a + 2 * (1 - t) * t * b + t ** 2 * c;
            at = { x: bend(from.x, peak.x, to.x), y: bend(from.y, peak.y, to.y) };
            stretch = 1 + 0.4 * Math.sin(Math.PI * flight.t);
            angle = (Math.atan2(at.y - last.current.y, at.x - last.current.x) * 180) / Math.PI;
            if (flight.t === 1) {
              on.current = flight.to;
              jump.current = null;
              if (flight.to >= 0) light(flight.to);
            }
          } else if (on.current >= 0) {
            at = onCard(on.current);
            if (wanted !== on.current) {
              dim(on.current);
              jump.current = { from: at, to: wanted, t: 0 };
            }
          } else {
            // Along the stem: after the scroll, or all the way down before jumping to a card.
            const goal = wanted >= 0 ? 1 : gsap.utils.clamp(0, 1, (window.innerHeight * LINE - top - start.y) / length);
            const behind = (goal - down.current) * length;
            const step = Math.min(Math.abs(behind), Math.max(SPEED, Math.abs(behind) * HURRY) * (Math.min(delta, 50) / 1000));
            down.current = gsap.utils.clamp(0, 1, down.current + (Math.sign(behind) * step) / length);
            at = onStem();
            stretch = 1 + Math.min(0.5, (step / Math.max(delta, 1)) * 0.6);
            angle = behind < 0 ? -90 : 90;
            if (wanted >= 0 && down.current >= 0.999) jump.current = { from: at, to: wanted, t: 0 };
          }
          moving = Math.hypot(at.x - last.current.x, at.y - last.current.y) > 0.5;
          last.current = at;

          shown = Math.min(1, shown + delta / APPEAR);
          // On the stem it passes behind the photo of the first screen, not over the face on it.
          const photo = on.current < 0 && !jump.current ? document.querySelector(".portrait")?.getBoundingClientRect() : null;
          const x = svg.getBoundingClientRect().left + at.x;
          const y = top + at.y;
          const behindPhoto = !!photo?.width && x > photo.left && x < photo.right && y > photo.top && y < photo.bottom;
          gsap.set(node, { x: at.x, y: at.y, opacity: behindPhoto ? 0 : shown });
          node.querySelector("[data-drop-shape]")?.setAttribute("transform", moving ? `rotate(${angle}) scale(${stretch} ${1 / Math.sqrt(stretch)})` : "");
        };

        gsap.ticker.add(tick);
        return () => {
          gsap.ticker.remove(tick);
          window.removeEventListener("scroll", wake);
          window.removeEventListener("resize", wake);
        };
      });
    },
    { scope: ref, dependencies: [cards], revertOnUpdate: true },
  );

  return (
    <svg ref={ref} aria-hidden focusable="false" className="pointer-events-none absolute left-0 top-0 z-20 h-full w-full overflow-visible">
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
      <g data-drop="" opacity={0}>
        <g className="drop">
          <g data-drop-shape="">
            <circle r="6" className="drop__body" />
          </g>
          <circle cx="-2" cy="-2" r="1.7" className="drop__light" />
        </g>
      </g>
    </svg>
  );
}
