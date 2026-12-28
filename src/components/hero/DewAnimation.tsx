"use client";

import { useEffect, useRef } from "react";
import { axis, JOINT, TOP, WATER } from "./dew/lotusGeometry";
import { FILLS, MIDVEINS, PETALS, REFLECTION, RIBS, RIPPLES } from "./dew/lotusPaths";
import { DESKTOP_DEW, type DewOptions, playMorningDew } from "./dew/morningDew";

// Smaller artboards shrink and shift the lotus (see hero.css), so the drop is made a bit bigger.
const DEW_BY_SCREEN: { query: string; opts: DewOptions }[] = [
  { query: "(max-width: 599px)", opts: { fall: 190, dropScale: 1.7 } },
  { query: "(max-width: 1023px)", opts: { fall: 200, dropScale: 1.35 } },
];

// The drop waits for the first screen to appear (PageIntro): drawing both at once stutters.
const AFTER_INTRO_MS = 2200;
// A visitor who scrolls does not wait: the drop falls at once and everything plays this much faster.
const HURRY = 4;
const SCROLLED = 40;

const dewOptions = () => DEW_BY_SCREEN.find((s) => window.matchMedia(s.query).matches)?.opts ?? DESKTOP_DEW;

/**
 * A golden lotus on the water behind the first screen, with the "Morning dew" intro:
 * a dew drop falls onto the water and a pulse of golden light runs through the lines.
 * Plays once per page load, faster if the visitor scrolls before it ends; skipped when the visitor prefers reduced motion.
 */
export default function DewAnimation() {
  const glowRef = useRef<SVGGElement>(null);
  const fxRef = useRef<SVGGElement>(null);
  const routeRef = useRef<SVGPathElement>(null);

  useEffect(() => {
    const glow = glowRef.current;
    const fx = fxRef.current;
    const route = routeRef.current;
    if (!glow || !fx || !route) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let dew: ReturnType<typeof playMorningDew> | undefined;
    let cancelled = false;
    let timer = 0;
    let hurried = false;
    const start = () => {
      window.clearTimeout(timer);
      const opts = dewOptions();
      // The way down from where the drop lands: the axis, to the two small leaves.
      route.setAttribute("d", axis(WATER, JOINT[1]));
      dew = playMorningDew(glow, fx, opts, () => {
        route.dataset.settled = "true";
      });
      if (hurried) dew.hurry(HURRY);
    };
    let ready = false;
    const onScroll = () => {
      if (hurried || window.scrollY <= SCROLLED) return;
      hurried = true;
      if (dew) dew.hurry(HURRY);
      else if (ready) start();
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    // Start once the fonts are in, so the headline does not jump while the drop falls.
    (document.fonts ? document.fonts.ready : Promise.resolve()).then(() => {
      if (cancelled) return;
      ready = true;
      timer = window.setTimeout(start, AFTER_INTRO_MS);
      // The page may open already scrolled.
      onScroll();
    });
    return () => {
      cancelled = true;
      window.clearTimeout(timer);
      window.removeEventListener("scroll", onScroll);
      dew?.stop();
      delete route.dataset.settled;
    };
  }, []);

  return (
    <svg className="dew" viewBox="0 0 1440 1200" aria-hidden focusable="false">
      <defs>
        <filter id="dew-glow" filterUnits="userSpaceOnUse" x="0" y="0" width="1440" height="1200">
          <feGaussianBlur stdDeviation="3.5" result="b" />
          <feMerge>
            <feMergeNode in="b" />
            <feMergeNode in="b" />
            <feMergeNode in="SourceGraphic" />
          </feMerge>
        </filter>
        <radialGradient id="dew-body" cx=".5" cy=".6" r=".62">
          <stop offset="0" style={{ stopColor: "var(--color-ink)" }} stopOpacity=".03" />
          <stop offset=".62" style={{ stopColor: "var(--color-ink)" }} stopOpacity=".08" />
          <stop offset=".88" style={{ stopColor: "var(--dew-gold)" }} stopOpacity=".28" />
          <stop offset="1" style={{ stopColor: "var(--dew-gold)" }} stopOpacity=".55" />
        </radialGradient>
        <radialGradient id="dew-flash">
          <stop offset="0" style={{ stopColor: "var(--dew-light)" }} stopOpacity=".95" />
          <stop offset=".4" style={{ stopColor: "var(--dew-gold)" }} stopOpacity=".45" />
          <stop offset="1" style={{ stopColor: "var(--color-accent)" }} stopOpacity="0" />
        </radialGradient>
      </defs>

      <g className="dew__veins" fill="none" style={{ stroke: "var(--color-accent)" }} strokeLinecap="round" strokeLinejoin="round" opacity={0.8}>
        {FILLS.map((d) => (
          <path key={d} d={d} stroke="none" style={{ fill: "var(--color-surface)" }} opacity={0.7} />
        ))}
        {REFLECTION.map((d) => (
          <path key={d} d={d} strokeWidth={1.2} opacity={0.34} />
        ))}
        <path d={RIBS} strokeWidth={1} opacity={0.75} />
        {MIDVEINS.map((d) => (
          <path key={d} d={d} strokeWidth={1.5} />
        ))}
        {PETALS.flat().map((d) => (
          <path key={d} d={d} strokeWidth={2.3} />
        ))}
        {RIPPLES.map((r) => (
          <path key={r.d} d={r.d} strokeWidth={r.width} opacity={r.opacity} />
        ))}
        <path d={axis(TOP, WATER)} strokeWidth={1.3} />
        <path d={axis(WATER, JOINT[1])} strokeWidth={2.4} opacity={0.75} />
      </g>
      {/* Where the branch of the Projects section starts: the end of the axis */}
      <circle data-branch-start="" cx={JOINT[0]} cy={JOINT[1]} r={1} fill="none" />
      <path ref={routeRef} data-dew-route="" fill="none" />
      <g ref={glowRef} fill="none" strokeLinecap="round" strokeLinejoin="round" filter="url(#dew-glow)" />
      <g ref={fxRef} className="dew__fx" />
    </svg>
  );
}
