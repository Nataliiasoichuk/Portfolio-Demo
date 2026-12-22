"use client";

import { useRef, type ReactNode, type RefObject } from "react";
import { gsap, SplitText, useGSAP } from "@/lib/gsap";

/** Role of an element in the intro, set as `data-intro="..."`. */
export type IntroRole = "logo" | "title" | "text" | "button" | "photo";

// When each role starts and how long it runs, in seconds. Everything ends by 1.5 s.
// `spread` is the time between the first and the last element (or word) of the role.
const SCHEDULE: Record<IntroRole, { at: number; duration: number; spread: number }> = {
  logo: { at: 0, duration: 0.4, spread: 0 },
  title: { at: 0.15, duration: 0.45, spread: 0.35 },
  text: { at: 0.6, duration: 0.45, spread: 0.1 },
  photo: { at: 0.65, duration: 0.7, spread: 0.15 },
  button: { at: 0.8, duration: 0.45, spread: 0.2 },
};

// The photo is uncovered from top to bottom. The room around it keeps the shadow whole.
const PHOTO_HIDDEN = "inset(-20% -40% 120% -40%)";
const PHOTO_SHOWN = "inset(-20% -40% -40% -40%)";

/**
 * Plays the intro for the `[data-intro]` elements inside `root`, which must carry
 * `data-intro-root`. Until then CSS in globals.css keeps them hidden, so nothing flashes.
 */
export function usePageIntro(root: RefObject<HTMLElement | null>) {
  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        // Only what is still hidden: if the script came too late and CSS has already
        // shown an element, hiding it again would make the screen blink.
        const items = Array.from(root.current?.querySelectorAll<HTMLElement>("[data-intro]") ?? []).filter(
          (el) => getComputedStyle(el).visibility === "hidden",
        );
        // Shown to CSS now; the tweens below set their hidden start before the next paint.
        items.forEach((el) => el.setAttribute("data-intro-done", ""));

        const timeline = gsap.timeline({ defaults: { ease: "power2.out" } });
        (Object.keys(SCHEDULE) as IntroRole[]).forEach((role) => {
          const elements = items.filter((el) => el.dataset.intro === role);
          if (elements.length === 0) return;
          const { at, duration, spread } = SCHEDULE[role];
          const stagger = { amount: spread };

          if (role === "title") {
            const split = SplitText.create(elements, { type: "words" });
            timeline.from(
              split.words,
              { opacity: 0, y: 24, duration, stagger, onComplete: () => split.revert() },
              at,
            );
          } else if (role === "photo") {
            timeline.fromTo(
              elements,
              { clipPath: PHOTO_HIDDEN },
              { clipPath: PHOTO_SHOWN, duration, stagger, ease: "power2.inOut", clearProps: "clipPath" },
              at,
            );
          } else {
            timeline.from(elements, { opacity: 0, y: 16, duration, stagger, clearProps: "opacity,transform" }, at);
          }
        });

        return () => items.forEach((el) => el.removeAttribute("data-intro-done"));
      });
    },
    { scope: root },
  );
}

export type PageIntroProps = {
  /** Content with `data-intro` marks. */
  children: ReactNode;
};

/**
 * Wrapper for server pages: animates the marked elements inside when the page opens.
 * It adds no box of its own, so the layout stays the same.
 */
export function PageIntro({ children }: PageIntroProps) {
  const root = useRef<HTMLDivElement>(null);
  usePageIntro(root);
  return (
    <div ref={root} data-intro-root="" className="contents">
      {children}
    </div>
  );
}
