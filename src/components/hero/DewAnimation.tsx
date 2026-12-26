"use client";

import { useEffect, useMemo, useRef } from "react";
import { buildLeaf, lateralPath, MIDRIB_STEPS, type Point, polylinePath, tertiaryPath } from "./dew/leafGeometry";
import { DESKTOP_DEW, type DewOptions, playMorningDew } from "./dew/morningDew";

// On smaller artboards the leaf is scaled and shifted (see styles.css), so the drop
// lands higher up the midrib, in a spot that is free of the headline and portrait.
const DEW_BY_SCREEN: { query: string; opts: DewOptions }[] = [
  { query: "(max-width: 599px)", opts: { impactAt: 0.75, fall: 190, dropScale: 1.7 } },
  { query: "(max-width: 1023px)", opts: { impactAt: 0.7, fall: 60, dropScale: 1.35 } },
];

// The midrib goes on into the branch of the Projects section at this point, just above its base,
// so the leaves that cover the joint stay clear of the text below.
const JOINT_AT = 5;
// The end of the midrib, this many of its points, narrows from 4.5 to the width of the branch (2.3).
const TAPER = 20;

function taperedEnd(midrib: Point[]) {
  const pts = midrib.slice(JOINT_AT, JOINT_AT + TAPER + 1).reverse();
  const sides = pts.map(([x, y], i) => {
    const [ax, ay] = pts[Math.max(0, i - 1)];
    const [bx, by] = pts[Math.min(pts.length - 1, i + 1)];
    const length = Math.hypot(bx - ax, by - ay) || 1;
    const half = 2.25 - (1.1 * i) / (pts.length - 1);
    const nx = (-(by - ay) / length) * half;
    const ny = ((bx - ax) / length) * half;
    return [[x + nx, y + ny], [x - nx, y - ny]] as [Point, Point];
  });
  return `${polylinePath([...sides.map((p) => p[0]), ...sides.map((p) => p[1]).reverse()])}Z`;
}

// The drop waits for the first screen to appear (PageIntro): drawing both at once stutters.
const AFTER_INTRO_MS = 2200;

const dewOptions = () => DEW_BY_SCREEN.find((s) => window.matchMedia(s.query).matches)?.opts ?? DESKTOP_DEW;

/**
 * Golden leaf veins behind the first screen, with the "Morning dew" intro:
 * a dew drop falls on the midrib and a pulse of golden light runs through the veins.
 * Plays once per page load; skipped when the visitor prefers reduced motion.
 */
export default function DewAnimation() {
  const leaf = useMemo(() => buildLeaf(), []);
  const glowRef = useRef<SVGGElement>(null);
  const fxRef = useRef<SVGGElement>(null);
  const routeRef = useRef<SVGPathElement>(null);

  useEffect(() => {
    const glow = glowRef.current;
    const fx = fxRef.current;
    const route = routeRef.current;
    if (!glow || !fx || !route) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let stop: (() => void) | undefined;
    let cancelled = false;
    let timer = 0;
    // Start once the fonts are in, so the headline does not jump while the drop falls.
    (document.fonts ? document.fonts.ready : Promise.resolve()).then(() => {
      if (cancelled) return;
      timer = window.setTimeout(() => {
        const opts = dewOptions();
        // The way down from where the drop lands: the midrib, then the petiole.
        const impact = Math.round(opts.impactAt * MIDRIB_STEPS);
        route.setAttribute("d", polylinePath(leaf.midrib.slice(JOINT_AT, impact + 1).reverse()));
        stop = playMorningDew(glow, fx, leaf, opts, () => {
          route.dataset.settled = "true";
        });
      }, AFTER_INTRO_MS);
    });
    return () => {
      cancelled = true;
      window.clearTimeout(timer);
      stop?.();
      delete route.dataset.settled;
    };
  }, [leaf]);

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

      <g className="dew__veins" fill="none" style={{ stroke: "var(--color-accent)" }} strokeLinecap="round" strokeLinejoin="round" opacity={0.62}>
        <path d={leaf.tertiary.map(tertiaryPath).join("")} strokeWidth={1.1} />
        {leaf.laterals.map((l, i) => (
          <path key={i} d={lateralPath(l)} strokeWidth={2.3} />
        ))}
        <path d={polylinePath(leaf.midrib.slice(JOINT_AT + TAPER))} strokeWidth={4.5} />
        <path d={taperedEnd(leaf.midrib)} stroke="none" style={{ fill: "var(--color-accent)" }} />
      </g>
      {/* Where the branch of the Projects section starts: the end of the midrib */}
      <circle data-branch-start="" cx={leaf.midrib[JOINT_AT][0]} cy={leaf.midrib[JOINT_AT][1]} r={1} fill="none" />
      <path ref={routeRef} data-dew-route="" fill="none" />
      <g ref={glowRef} fill="none" strokeLinecap="round" strokeLinejoin="round" filter="url(#dew-glow)" />
      <g ref={fxRef} className="dew__fx" />
    </svg>
  );
}
