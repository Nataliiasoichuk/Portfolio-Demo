"use client";

import { usePathname } from "next/navigation";
import { useEffect, useRef, useState, type ReactNode } from "react";
import { gsap, useGSAP } from "@/lib/gsap";
import { Button } from "../button/Button";

export type FloatingActionsProps = {
  /** Show the panel at once, without waiting for the scroll (for Storybook). */
  alwaysVisible?: boolean;
};

/** Label that shows next to its button on hover and keyboard focus. Escape hides it. */
function WithTooltip({ label, children }: { label: string; children: ReactNode }) {
  const [dismissed, setDismissed] = useState(false);
  return (
    <div
      className="group relative flex"
      onKeyDown={(e) => e.key === "Escape" && setDismissed(true)}
      onMouseLeave={() => setDismissed(false)}
      onBlur={() => setDismissed(false)}
    >
      {children}
      {/* The padding, not a margin, makes the gap, so the pointer can move onto the label. */}
      <span
        aria-hidden
        className={`invisible absolute bottom-full right-0 pb-2 opacity-0 transition-all lg:bottom-auto lg:right-full lg:top-1/2 lg:-translate-y-1/2 lg:pb-0 lg:pr-3 ${
          dismissed ? "" : "group-hover:visible group-hover:opacity-100 group-has-focus-visible:visible group-has-focus-visible:opacity-100"
        }`}
      >
        <span className="block whitespace-nowrap rounded-control bg-surface px-3 py-2 font-body text-caption text-ink">
          {label}
        </span>
      </span>
    </div>
  );
}

const icon = "size-4 fill-none stroke-current stroke-2";
// Square icon button; the same border width keeps both buttons the same size.
const square = "size-8 justify-center! px-0! py-0!";

/**
 * Small floating panel with "Back to top" and "Contact Me". It appears once the
 * first screen is scrolled away. A row below 1024px, a column in the right margin on wider screens.
 * "Contact Me" steps aside while the contact form is on the screen.
 */
export function FloatingActions({ alwaysVisible = false }: FloatingActionsProps) {
  const root = useRef<HTMLDivElement>(null);
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [atContact, setAtContact] = useState(false);
  const [goingDown, setGoingDown] = useState(false);
  const visible = alwaysVisible || (scrolled && !goingDown);

  useEffect(() => {
    let lastY = window.scrollY;
    const update = () => {
      const height = window.innerHeight;
      // Below 1024px the panel lies over the text, so it leaves while the visitor reads on.
      // At the end of the page there is room for it. Tiny jitters do not count.
      const atEnd = window.scrollY + height >= document.documentElement.scrollHeight - 8;
      const moved = window.scrollY - lastY;
      if (window.matchMedia("(min-width: 1024px)").matches || atEnd) setGoingDown(false);
      else if (Math.abs(moved) >= 8) setGoingDown(moved > 0);
      if (Math.abs(moved) >= 8) lastY = window.scrollY;
      // Wait until the whole first screen of the home page is gone; other pages have no hero.
      const hero = document.querySelector(".hero")?.getBoundingClientRect();
      setScrolled(hero && hero.height > 0 ? hero.bottom <= 0 : window.scrollY > height * 0.6);
      // A missing or hidden section has no height.
      const contact = document.getElementById("contact")?.getBoundingClientRect();
      setAtContact(!!contact && contact.height > 0 && contact.top < height * 0.75);
    };
    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => {
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, [pathname]);

  useGSAP(
    () => {
      const media = gsap.matchMedia();
      media.add(
        { motion: "(prefers-reduced-motion: no-preference)", reduced: "(prefers-reduced-motion: reduce)" },
        (context) => {
          gsap.to(root.current, {
            autoAlpha: visible ? 1 : 0,
            y: visible || context.conditions?.reduced ? 0 : 16,
            duration: context.conditions?.reduced ? 0 : 0.6,
            ease: "power2.out",
          });
        },
      );
    },
    { scope: root, dependencies: [visible] },
  );

  const backToTop = () => {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    // The panel hides at the top, so keyboard focus moves to the page first.
    const main = document.querySelector("main");
    main?.setAttribute("tabindex", "-1");
    main?.focus({ preventScroll: true });
    window.scrollTo({ top: 0, behavior: reduced ? "auto" : "smooth" });
  };

  return (
    <div
      ref={root}
      role="group"
      aria-label="Quick actions"
      className="invisible fixed bottom-2 right-3 z-30 flex gap-2 opacity-0 lg:bottom-6 lg:flex-col"
    >
      <WithTooltip label="Back to top">
        <Button variant="secondary" size="sm" onClick={backToTop} className={`${square} bg-canvas`}>
          <svg aria-hidden viewBox="0 0 16 16" className={icon}>
            <path d="M8 14V2M3 7l5-5 5 5" />
          </svg>
          <span className="sr-only">Back to top</span>
        </Button>
      </WithTooltip>
      {atContact ? null : (
        <WithTooltip label="Contact Me">
          <Button size="sm" href="/#contact" className={square}>
            <svg aria-hidden viewBox="0 0 16 16" className={icon}>
              <path d="M2 3h12v10H2zM2 4l6 5 6-5" />
            </svg>
            <span className="sr-only">Contact Me</span>
          </Button>
        </WithTooltip>
      )}
    </div>
  );
}
