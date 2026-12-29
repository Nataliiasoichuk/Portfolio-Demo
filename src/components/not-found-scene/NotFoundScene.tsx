"use client";

import { useRef } from "react";
import { gsap, useGSAP } from "@/lib/gsap";
import { Button } from "../button/Button";

// Rings on the water: half-width, half-height and opacity, from the closest one.
const RINGS = [
  [34, 8, 0.95],
  [70, 16, 0.65],
  [112, 25, 0.4],
  [156, 33, 0.22],
];

// Petals of the bud, all growing from the point (180, 236): outline and the angle that keeps it closed in the bud.
const PETALS = [
  { d: "M180 236C132 220 108 172 116 112C154 134 180 176 180 236Z", closed: 19 },
  { d: "M180 236C228 220 252 172 244 112C206 134 180 176 180 236Z", closed: -19 },
  { d: "M180 236C148 208 140 156 160 92C184 128 194 182 180 236Z", closed: 9 },
  { d: "M180 236C212 208 220 156 200 92C176 128 166 182 180 236Z", closed: -9 },
  { d: "M180 236C148 188 148 128 180 64C212 128 212 188 180 236Z", closed: 0 },
];

/**
 * The "Page not found" screen with a closed lotus bud that opens a little while the visitor points
 * at a button or focuses it. With reduced motion it is a still picture.
 */
export function NotFoundScene() {
  const root = useRef<HTMLDivElement>(null);

  // Plays once. The drawing in the markup is the last frame, so without motion nothing is hidden.
  useGSAP(
    () => {
      gsap.matchMedia().add("(prefers-reduced-motion: no-preference)", () => {
        gsap.from("[data-petal]", { rotation: (i: number) => PETALS[i].closed * 1.3, svgOrigin: "180 236", duration: 1.6, delay: 0.2, ease: "sine.inOut" });
        gsap.from("[data-bud]", { y: 16, opacity: 0, duration: 0.8, ease: "sine.out" });
      });
    },
    { scope: root },
  );

  // The bud opens a little while the visitor points at a button or focuses it.
  const { contextSafe } = useGSAP({ scope: root });
  const bloom = contextSafe((open: boolean) => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    gsap.to("[data-petal]", {
      rotation: (i: number) => PETALS[i].closed * (open ? 0.2 : 1),
      svgOrigin: "180 236",
      duration: 0.8,
      ease: "sine.inOut",
      overwrite: "auto",
    });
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
          <svg viewBox="0 0 360 300" aria-hidden className="w-full max-w-page overflow-visible sm:w-2/3 lg:w-full">
            <g data-bud="">
              {RINGS.map(([rx, ry, opacity]) => (
                <ellipse key={rx} cx="180" cy="236" rx={rx} ry={ry} opacity={opacity} className="fill-none stroke-accent" />
              ))}
              <path d="M180 236V292" className="stroke-accent" />
              {PETALS.map((petal) => (
                <path
                  key={petal.d}
                  data-petal=""
                  d={petal.d}
                  transform={`rotate(${petal.closed} 180 236)`}
                  className="fill-surface stroke-accent"
                />
              ))}
            </g>
          </svg>
        </div>
      </div>
    </div>
  );
}
