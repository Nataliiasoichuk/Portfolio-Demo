"use client";

import { useId, useRef } from "react";
import { gsap, useGSAP } from "@/lib/gsap";
import { petalPath, veinPath } from "./shapes";
import "./flower.css";

// [angle when open, length, width]; the back petals first.
const PETALS: [number, number, number][] = [
  [-12, 330, 72],
  [12, 300, 66],
  [-42, 315, 75],
  [-100, 320, 64],
  [-70, 345, 82],
  [-118, 270, 54],
  [-26, 268, 71],
  [-86, 285, 74],
  [-55, 250, 72],
  [-38, 200, 54],
  [-72, 205, 57],
];

const round = (v: number) => Math.round(v * 10) / 10;

const STAMENS = Array.from({ length: 26 }, (_, i) => {
  const a = ((-95 + ((i * 47) % 80)) * Math.PI) / 180;
  const r = 55 + ((i * 37) % 70);
  const x = round(Math.cos(a) * r);
  const y = round(Math.sin(a) * r);
  return { d: `M0 0Q${round(x * 0.3)} ${round(y * 0.8)} ${x} ${y}`, x, y, r: round(2 + (i % 3) * 0.6) };
});

/** Seconds the opening waits after the page has loaded, and how long one petal takes. */
const DELAY = 0.8;
const OPEN = 2.4;
// A visitor who scrolls early gets the rest of the opening this many times faster.
const HURRY = 4;

/**
 * The flower of the first screen. It opens from a bud, the front petals first, and then keeps
 * breathing. `data-open` appears on it once it is open: the blossoms of the Projects section wait
 * for that and are born at `[data-blossom-source]`. With reduced motion it is simply open.
 */
export function HeroFlower({ className = "" }: { className?: string }) {
  const ref = useRef<SVGSVGElement>(null);
  const id = useId();

  useGSAP(
    () => {
      const svg = ref.current!;
      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        const petals = gsap.utils.toArray<SVGGElement>("[data-petal]", svg);
        const opening = gsap.timeline({
          delay: DELAY,
          onComplete: () => {
            svg.dataset.open = "true";
            // Breathing.
            petals.forEach((petal, i) => {
              gsap.to(petal, { rotation: 1.2, duration: 2.4, delay: (i % 5) * 0.3, repeat: -1, yoyo: true, ease: "sine.inOut" });
            });
          },
        });
        petals.forEach((petal, i) => {
          const open = PETALS[i][0];
          const closed = -42 + (open + 55) * 0.12;
          opening.fromTo(
            petal,
            { rotation: closed - open, scaleX: 0.3, scaleY: 0.62, svgOrigin: "0 0" },
            { rotation: 0, scaleX: 1, scaleY: 1, duration: OPEN, ease: "power3.inOut" },
            (PETALS.length - 1 - i) * 0.12,
          );
        });
        opening.fromTo("[data-heart]", { opacity: 0 }, { opacity: 1, duration: 1.4 }, 1.6);
        svg.dataset.live = "true";

        const hurry = () => {
          if (window.scrollY < 40) return;
          opening.delay(0).timeScale(HURRY);
          window.removeEventListener("scroll", hurry);
        };
        window.addEventListener("scroll", hurry, { passive: true });
        hurry();
        return () => window.removeEventListener("scroll", hurry);
      });
      mm.add("(prefers-reduced-motion: reduce)", () => {
        svg.dataset.open = "true";
      });
    },
    { scope: ref },
  );

  return (
    <svg ref={ref} className={`flower ${className}`} viewBox="-380 -380 520 660" aria-hidden focusable="false">
      <defs>
        <radialGradient id={`${id}petal`} gradientUnits="userSpaceOnUse" cx="0" cy="0" r="330">
          <stop offset=".05" style={{ stopColor: "var(--flower-gold)" }} stopOpacity=".55" />
          <stop offset=".55" style={{ stopColor: "var(--flower-water)" }} stopOpacity=".14" />
          <stop offset="1" style={{ stopColor: "var(--flower-water)" }} stopOpacity=".2" />
        </radialGradient>
        <radialGradient id={`${id}heart`}>
          <stop offset="0" style={{ stopColor: "var(--flower-pearl)" }} stopOpacity=".8" />
          <stop offset=".35" style={{ stopColor: "var(--flower-gold)" }} stopOpacity=".55" />
          <stop offset="1" style={{ stopColor: "var(--flower-gold)" }} stopOpacity="0" />
        </radialGradient>
      </defs>

      <path d="M0 28C70 110 75 170 40 232" fill="none" strokeWidth="2" strokeLinecap="round" style={{ stroke: "var(--flower-gold)" }} />
      {[
        [70, 13, 0.6],
        [130, 24, 0.35],
        [200, 36, 0.18],
      ].map(([rx, ry, opacity]) => (
        <ellipse key={rx} cx="40" cy="232" rx={rx} ry={ry} opacity={opacity} fill="none" style={{ stroke: "var(--flower-gold)" }} />
      ))}

      {PETALS.map(([angle, length, width]) => (
        <g key={angle} transform={`rotate(${angle})`}>
          <g data-petal="">
            <path d={petalPath(length, width)} fill={`url(#${id}petal)`} strokeWidth="1.2" style={{ stroke: "var(--flower-pearl)" }} strokeOpacity=".75" />
            <path d={veinPath(length, width)} fill="none" strokeWidth=".7" style={{ stroke: "var(--flower-pearl)" }} strokeOpacity=".35" />
          </g>
        </g>
      ))}

      <g data-heart="">
        <circle cx="0" cy="-30" r="75" fill={`url(#${id}heart)`} opacity=".6" />
        {STAMENS.map((s) => (
          <g key={s.d}>
            <path d={s.d} fill="none" strokeWidth=".8" style={{ stroke: "var(--flower-gold)" }} />
            <circle cx={s.x} cy={s.y} r={s.r} style={{ fill: "var(--flower-pearl)" }} />
          </g>
        ))}
      </g>
      <path d="M-18 -4C-20 30 6 36 14 34C22 12 12 -10 -18 -4Z" style={{ fill: "var(--flower-gold)" }} opacity=".9" />
      <circle data-blossom-source="" cx="-16" cy="-12" r="1" fill="none" />
    </svg>
  );
}
