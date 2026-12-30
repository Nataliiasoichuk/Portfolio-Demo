"use client";

import { useRef, type ReactNode, type RefObject } from "react";
import { gsap, ScrollTrigger, SplitText, useGSAP } from "@/lib/gsap";

/** How an element appears, set as `data-reveal="..."`. */
export type RevealKind = "title" | "item" | "line" | "photo" | "photo-right";

// An element appears when its top passes this point of the window. `clamp` keeps the
// point reachable for elements at the very bottom of a page.
const START = "clamp(top 88%)";
// Time between neighbours that appear together, and the longest wait for the last of them.
const STEP = 0.12;
const LONGEST_WAIT = 0.6;
// How far a photo travels while the page scrolls past it, in pixels each way.
const DRIFT = 20;
// How far to the right a `photo-right` photo starts, in pixels.
const SLIDE = 80;

const PHOTO_HIDDEN = "inset(0% 0% 100% 0%)";
const PHOTO_SHOWN = "inset(0% 0% 0% 0%)";

/**
 * Scroll animations for the `[data-reveal]` and `[data-parallax]` elements inside `root`,
 * which must carry `data-reveal-root`. Each element appears once.
 */
export function useScrollReveal(root: RefObject<HTMLElement | null>) {
  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", (context) => {
        const all = (selector: string) => Array.from(root.current?.querySelectorAll<HTMLElement>(selector) ?? []);

        // Not seen yet: still hidden by CSS, or below the window. The rest stays as it is,
        // because hiding something the visitor already sees would blink.
        const waiting = all("[data-reveal]").filter(
          (el) =>
            !el.dataset.revealed &&
            (getComputedStyle(el).visibility === "hidden" || el.getBoundingClientRect().top > window.innerHeight),
        );
        const words = new Map<HTMLElement, Element[]>();

        waiting.forEach((el) => {
          el.setAttribute("data-reveal-ready", "");
          const kind = el.dataset.reveal as RevealKind;
          if (kind === "title") {
            const split = SplitText.create(el, { type: "words" });
            words.set(el, split.words);
            gsap.set(split.words, { opacity: 0, y: "0.6em" });
          } else if (kind === "line") {
            gsap.set(el, { scaleX: 0, transformOrigin: "left center" });
          } else if (kind === "photo") {
            gsap.set(el, { clipPath: PHOTO_HIDDEN });
          } else if (kind === "photo-right") {
            gsap.set(el, { opacity: 0, x: SLIDE });
          } else {
            gsap.set(el, { opacity: 0, y: 40 });
          }
        });

        const show = (el: HTMLElement, delay: number) => {
          // Not an empty value: the `dataset.revealed` checks would read it as "not shown".
          el.setAttribute("data-revealed", "true");
          const kind = el.dataset.reveal as RevealKind;
          if (kind === "title") {
            // 0.5 s a word plus 0.25 s between the first and the last: 750 ms in all.
            gsap.to(words.get(el) ?? [], { opacity: 1, y: 0, duration: 0.5, stagger: { amount: 0.25 }, delay, ease: "power3.out" });
          } else if (kind === "line") {
            gsap.to(el, { scaleX: 1, duration: 0.8, delay, ease: "power2.inOut" });
          } else if (kind === "photo") {
            gsap.to(el, { clipPath: PHOTO_SHOWN, duration: 0.8, delay, ease: "power2.inOut", clearProps: "clipPath" });
          } else if (kind === "photo-right") {
            // Only `x`: the parallax drift of the same element moves its `y`.
            gsap.to(el, { opacity: 1, x: 0, duration: 0.8, delay, ease: "power3.out" });
          } else {
            gsap.to(el, { opacity: 1, y: 0, duration: 0.7, delay, ease: "power3.out", clearProps: "transform" });
          }
        };

        const reveal = (batch: Element[]) => {
          const fresh = (batch as HTMLElement[]).filter((el) => !el.dataset.revealed);
          const step = Math.min(STEP, LONGEST_WAIT / fresh.length);
          // `context.add` lets these tweens be reverted together with the rest.
          context.add(() => fresh.forEach((el, i) => show(el, i * step)));
        };

        ScrollTrigger.batch(waiting, {
          start: START,
          once: true,
          interval: 0.1,
          onEnter: reveal,
        });

        all("[data-parallax]").forEach((el) => {
          // What is on the screen at the start stays where the design puts it and only moves up.
          const onScreen = el.getBoundingClientRect().top < window.innerHeight;
          gsap.fromTo(
            el,
            { y: onScreen ? 0 : DRIFT },
            { y: -DRIFT, ease: "none", scrollTrigger: { trigger: el, start: "clamp(top bottom)", end: "bottom top", scrub: true } },
          );
        });

        // What is on the screen must not wait for a scroll: a START point above the top of the
        // page is clamped to 0, which an unscrolled page never passes.
        const showOnScreen = () =>
          reveal(
            waiting.filter((el) => {
              // Where the element belongs, without the offset it starts its animation from.
              const top = el.getBoundingClientRect().top - Number(gsap.getProperty(el, "y"));
              return el.getClientRects().length > 0 && top < window.innerHeight;
            }),
          );
        // One frame later, so that a new page is already scrolled to its place.
        const firstLook = requestAnimationFrame(showOnScreen);
        window.addEventListener("resize", showOnScreen);

        // The last elements of a page may never reach the START point: show them at the bottom.
        const atBottom = () => {
          if (window.innerHeight + window.scrollY < document.documentElement.scrollHeight - 4) return;
          reveal(waiting.filter((el) => el.getBoundingClientRect().top < window.innerHeight && el.offsetParent !== null));
        };
        window.addEventListener("scroll", atBottom, { passive: true });

        // The height of the page changes (another page, a case that arrives later, fonts):
        // measure all triggers again.
        let timer = 0;
        const observer = new ResizeObserver(() => {
          window.clearTimeout(timer);
          timer = window.setTimeout(() => {
            ScrollTrigger.refresh();
            showOnScreen();
          }, 200);
        });
        observer.observe(document.body);

        return () => {
          cancelAnimationFrame(firstLook);
          window.removeEventListener("resize", showOnScreen);
          window.removeEventListener("scroll", atBottom);
          observer.disconnect();
          window.clearTimeout(timer);
          // What has not appeared yet goes back to waiting.
          waiting.filter((el) => !el.dataset.revealed).forEach((el) => el.removeAttribute("data-reveal-ready"));
        };
      });
    },
    { scope: root },
  );
}

export type ScrollRevealProps = {
  /** Content with `data-reveal` and `data-parallax` marks. */
  children: ReactNode;
};

/**
 * Wrapper for server pages: animates the marked elements inside as they scroll into view.
 * It adds no box of its own, so the layout stays the same.
 */
export function ScrollReveal({ children }: ScrollRevealProps) {
  const root = useRef<HTMLDivElement>(null);
  useScrollReveal(root);
  return (
    <div ref={root} data-reveal-root="" className="contents">
      {children}
    </div>
  );
}
