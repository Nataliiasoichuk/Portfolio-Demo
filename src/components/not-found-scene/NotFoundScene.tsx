"use client";

import { useId, useRef } from "react";
import { gsap, useGSAP } from "@/lib/gsap";
import { Button } from "../button/Button";
import { Sepals } from "../flower/Sepals";
import { PETALS, netPath, petalPath, veinPath } from "../flower/shapes";

// Rings on the water: half-width, half-height and opacity, from the closest one.
const RINGS = [
  [34, 8, 0.95],
  [70, 16, 0.65],
  [112, 25, 0.4],
  [156, 33, 0.22],
];

// How open the bud is, from 0 (closed) to 1 (the flower of the first screen): at rest and while the
// visitor points at a button.
const REST = 0.18;
const OPEN = 0.5;

const round = (v: number) => Math.round(v * 1000) / 1000;

/** The petal that opens to `angle` on the first screen, in a bud that stands upright. */
function pose(angle: number, open: number) {
  const lean = (angle + 55) * (0.12 + 0.88 * open);
  return `rotate(${round(lean)}) scale(${round(0.3 + 0.7 * open)} ${round(0.62 + 0.38 * open)})`;
}

/** The attribute of every petal of the bud that is open this much. */
const petals = (open: number) => ({ transform: (i: number) => pose(PETALS[i][0], open) });

/**
 * The "Page not found" screen with the flower of the first screen still in bud. It opens a little
 * while the visitor points at a button or focuses it. With reduced motion it is a still picture.
 */
export function NotFoundScene() {
  const root = useRef<HTMLDivElement>(null);
  const id = useId();

  // Plays once. The drawing in the markup is the last frame, so without motion nothing is hidden.
  useGSAP(
    () => {
      gsap.matchMedia().add("(prefers-reduced-motion: no-preference)", () => {
        gsap.fromTo("[data-petal]", { attr: petals(0) }, { attr: petals(REST), duration: 1.6, delay: 0.2, ease: "sine.inOut" });
        gsap.from("[data-bud]", { y: 16, opacity: 0, duration: 0.8, ease: "sine.out" });
      });
    },
    { scope: root },
  );

  // The bud opens a little while the visitor points at a button or focuses it.
  const { contextSafe } = useGSAP({ scope: root });
  const bloom = contextSafe((open: boolean) => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    gsap.to("[data-petal]", { attr: petals(open ? OPEN : REST), duration: 0.8, ease: "sine.inOut", overwrite: "auto" });
  });

  return (
    <div ref={root} className="px-6 pb-section lg:px-offset">
      <div className="mx-auto grid max-w-page items-center gap-block pt-block lg:grid-cols-2">
        <div className="flex flex-col items-start gap-4">
          <p className="font-body text-label uppercase text-accent">404</p>
          <h1 className="font-display text-heading text-ink">Page not found</h1>
          <p className="font-body text-body text-ink-muted">
            Nothing has bloomed here yet. The page does not exist or is not published yet.
          </p>
          <div
            className="mt-4 flex flex-wrap gap-4"
            onPointerEnter={() => bloom(true)}
            onPointerLeave={() => bloom(false)}
            onFocus={() => bloom(true)}
            onBlur={() => bloom(false)}
          >
            <Button href="/work" arrow>
              See all work
            </Button>
            <Button href="/" variant="secondary">
              Home
            </Button>
          </div>
        </div>
        <div className="flex justify-center">
          <svg viewBox="-200 -295 400 395" aria-hidden className="w-full max-w-page overflow-visible sm:w-2/3 lg:w-full">
            <defs>
              <radialGradient id={id} gradientUnits="userSpaceOnUse" cx="0" cy="0" r="300">
                <stop offset=".05" style={{ stopColor: "var(--color-accent)" }} stopOpacity=".55" />
                <stop offset=".55" style={{ stopColor: "var(--color-ink-muted)" }} stopOpacity=".14" />
                <stop offset="1" style={{ stopColor: "var(--color-ink-muted)" }} stopOpacity=".2" />
              </radialGradient>
            </defs>
            <g data-bud="">
              {RINGS.map(([rx, ry, opacity]) => (
                <ellipse key={rx} cx="0" cy="62" rx={rx} ry={ry} opacity={opacity} className="fill-none stroke-accent" />
              ))}
              <path d="M0 0V62" strokeWidth="2" className="stroke-accent" />
              {PETALS.map(([angle, length, width]) => (
                <g key={angle} data-petal="" transform={pose(angle, REST)}>
                  <path d={petalPath(length, width)} fill={`url(#${id})`} strokeWidth="1.2" vectorEffect="non-scaling-stroke" className="stroke-ink" strokeOpacity=".75" />
                  <path d={veinPath(length, width)} fill="none" strokeWidth=".7" vectorEffect="non-scaling-stroke" className="stroke-ink" strokeOpacity=".35" />
                  <path d={netPath(length, width)} fill="none" strokeWidth=".4" vectorEffect="non-scaling-stroke" className="stroke-ink" strokeOpacity=".28" />
                </g>
              ))}
              <Sepals tip={id} />
            </g>
          </svg>
        </div>
      </div>
    </div>
  );
}
