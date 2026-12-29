"use client";

import { useRef, type ReactNode, type RefObject } from "react";
import { gsap, SplitText, useGSAP } from "@/lib/gsap";

/** Role of an element in the intro, set as `data-intro="..."`. */
export type IntroRole = "logo" | "title" | "letters" | "text" | "button" | "photo";

// When each role starts and how long it runs, in seconds. Everything ends by 1.5 s,
// except the `letters` headline of the home page, which is slower on purpose (2.5 s).
// `spread` is the time between the first and the last element (or word) of the role.
const SCHEDULE: Record<IntroRole, { at: number; duration: number; spread: number }> = {
  logo: { at: 0, duration: 0.7, spread: 0 },
  title: { at: 0.1, duration: 0.8, spread: 0.3 },
  letters: { at: 0.1, duration: 1.2, spread: 1.2 },
  text: { at: 0.35, duration: 0.8, spread: 0.1 },
  photo: { at: 0.35, duration: 0.8, spread: 0.15 },
  button: { at: 0.5, duration: 0.8, spread: 0.2 },
};

// How far an element travels up while it fades in, in pixels. A short way reads as calm.
const RISE = 10;
// How far a letter of the `letters` headline travels in from the right, in pixels.
const SLIDE = 150;
// Longest wait for the fonts before the intro starts anyway, in milliseconds.
const FONT_WAIT = 1000;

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
      mm.add("(prefers-reduced-motion: no-preference) and (min-width: 600px)", () => {
        // Only what is still hidden: if the script came too late and CSS has already
        // shown an element, hiding it again would make the screen blink.
        const items = Array.from(root.current?.querySelectorAll<HTMLElement>("[data-intro]") ?? []).filter(
          (el) => getComputedStyle(el).visibility === "hidden",
        );
        // Shown to CSS now; the tweens below set their hidden start before the next paint.
        items.forEach((el) => el.setAttribute("data-intro-done", ""));

        const timeline = gsap.timeline({ paused: true, defaults: { ease: "sine.out" } });
        (Object.keys(SCHEDULE) as IntroRole[]).forEach((role) => {
          const elements = items.filter((el) => el.dataset.intro === role);
          if (elements.length === 0) return;
          const { at, duration, spread } = SCHEDULE[role];
          const stagger = { amount: spread };

          // Nothing is reset when a tween ends (no SplitText revert, no clearProps on text):
          // that would repaint the text and make it twitch. Unmounting reverts everything.
          if (role === "title") {
            const split = SplitText.create(elements, { type: "words" });
            timeline.from(split.words, { opacity: 0, y: RISE, duration, stagger }, at);
          } else if (role === "letters") {
            // Letter by letter from the right, after GSAP's "revert after animation" demo.
            // "words" keeps every word whole when the line wraps.
            const split = SplitText.create(elements, { type: "words, chars" });
            timeline.from(split.chars, { opacity: 0, x: SLIDE, duration, stagger, ease: "power3.out" }, at);
          } else if (role === "photo") {
            timeline.fromTo(
              elements,
              { clipPath: PHOTO_HIDDEN },
              { clipPath: PHOTO_SHOWN, duration, stagger, ease: "sine.inOut", clearProps: "clipPath" },
              at,
            );
          } else {
            timeline.from(elements, { opacity: 0, y: RISE, duration, stagger }, at);
          }
        });

        // Start when the fonts are in and the page has been painted, so that neither a font
        // swap nor the start-up work of the page lands in the middle of the movement.
        let cancelled = false;
        let frame = 0;
        let started = false;
        const fonts = document.fonts?.ready ?? Promise.resolve();
        Promise.race([fonts, new Promise((done) => setTimeout(done, FONT_WAIT))]).then(() => {
          if (cancelled) return;
          frame = requestAnimationFrame(() => {
            frame = requestAnimationFrame(() => {
              started = true;
              timeline.play();
            });
          });
        });

        return () => {
          cancelled = true;
          cancelAnimationFrame(frame);
          // Once played it stays shown; before that it goes back to waiting.
          if (!started) items.forEach((el) => el.removeAttribute("data-intro-done"));
        };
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
