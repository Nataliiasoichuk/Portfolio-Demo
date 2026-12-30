---
name: portfolio-animation
description: Animation rules for this portfolio (Next.js, GSAP) - smooth content appearance, scroll reveal, subtle hover effects, responsive and accessible motion, and the mandatory Persistent Visibility Rule for browser Back/Forward. Use whenever adding, changing, reviewing or debugging any animation, transition, hover effect or reveal on the site, or when content is missing, invisible or stuck after navigation.
---

# Portfolio animation

Animation supports the content. It is calm, short and never required in order to read or use a page.

## Do not change the design

An animation task changes motion only. Do not change colours, typography, spacing, sizes or layout. Use only the tokens from `@theme` in `src/app/globals.css`. A wrapper added for animation must not add a box of its own (use `className="contents"`, as `PageIntro` and `ScrollReveal` do). If an effect seems to need a design change, ask first.

## Persistent Visibility Rule (mandatory)

**Every content block must be visible when a visitor returns to a page with the browser Back or Forward buttons. No content may stay hidden because an animation was interrupted, JavaScript failed, or a scroll observer (`IntersectionObserver`, `ScrollTrigger`) did not fire.**

This rule wins over every other rule in this file. If an effect cannot satisfy it, do not add the effect.

### Visible by default

- HTML and CSS show the content. The animation script sets the hidden start state itself, just before it animates.
- Never write `opacity: 0`, `visibility: hidden`, `display: none`, a closing `clip-path` or an off-screen `transform` on content in JSX, Tailwind classes or plain CSS.
- The only CSS that may hide content before the script runs is the shared block in `globals.css` for `data-intro` and `data-reveal`. It applies only with `@media (scripting: enabled)` and without reduced motion, and `intro-failsafe` shows the content after 4 s. Reuse it. Never hide content in CSS without such a failsafe.
- The failsafe stops working once the script marks an element (`data-intro-done`, `data-reveal-ready`). From that moment the script must be able to finish or undo what it hid.
- Server pages render their content whether or not any animation component runs.

### Back and Forward

There are two ways a page comes back, and both must work:

1. **Client-side navigation.** `cacheComponents` is on, so Next.js hides the old page with React `<Activity>` and keeps its DOM. Effects are cleaned up on hide and run again on show, while DOM attributes, refs and state survive. See `node_modules/next/dist/docs/01-app/02-guides/preserving-ui-state.md`.
2. **Browser back/forward cache** (returning from another site). The page is restored as it was frozen and effects do not run again. The `pageshow` event with `event.persisted === true` marks this.

Therefore:

- Use `useGSAP` with a `scope`, so cleanup reverts inline styles. Create anything made later (in callbacks, observers, timers) inside `context.add`, so it is reverted too.
- On cleanup, the content goes back to visible, or to "waiting" with the failsafe active again. It never keeps an inline hidden style.
- When the effect runs again, leave alone what was already shown (`data-revealed`, `data-intro-done`). Do not hide or replay it.
- When the effect runs again, or on a persisted `pageshow`, show at once everything that is inside or above the window. Do not wait for a new scroll event: the browser may restore the scroll position without one.
- Do not rely on `onComplete`, `transitionend` or `animationend` to make content visible. They never fire for an interrupted animation.
- If setting up an animation can throw, catch it and show the content.

## Smooth appearance (page load)

- Use `PageIntro` / `usePageIntro` with `data-intro="logo|title|letters|text|button|photo"` inside `data-intro-root`.
- The whole intro ends within 1.5 s. The only exception is the letters of the home headline (up to 2.5 s).
- Do not animate the main paragraph under the heading on inner pages (`/work` and a case). It must be readable at once (LCP).

## Scroll reveal

- Use `ScrollReveal` / `useScrollReveal` with `data-reveal="title|item|line|photo|photo-right"` and `data-parallax`, inside `data-reveal-root`.
- Mark the parts of a new screen. Do not animate a whole section as one block.
- Each reveal takes 500-800 ms and happens once. Scrolling back up does not hide it again.
- Elements at the very bottom of a page must still appear.
- Draw dividers with the `Line` component.
- Do not add another observer or animation library.

## Subtle hover effects

- Small and quick: a colour, underline, brightness or shadow change, or a move of a few pixels, in about 150-250 ms.
- Follow what exists: `Button` (`transition-colors`), underlined card titles and links, the Resume button that steps up and to the left.
- Hover never reveals the only copy of important text or the only way to do an action. Anything shown on hover is also shown on keyboard focus.
- Put movement under `@media (hover: hover)`, so it does not stick after a tap.
- Keep visible focus styles.
- Hover must not shift the surrounding layout.

## Responsive animations

- Check at 390, 768, 1024 and 1440 px.
- Under 600 px there is no page intro: content is visible at once.
- Use `gsap.matchMedia()` for differences between screen sizes, so animations are reverted when the size changes.
- Animate `transform` and `opacity`, not sizes or margins. The one exception is revealing a photo with `clip-path`.
- A moving element must never cause horizontal scrolling.
- On phones prefer fewer and shorter movements.

## Accessibility

- Respect `prefers-reduced-motion`: put motion inside `gsap.matchMedia("(prefers-reduced-motion: no-preference)")` or the CSS equivalent. With reduced motion all content is visible at once.
- Content stays in the accessibility tree and in the reading order. An animation never delays focus or blocks clicks.
- A focused element must be visible: if focus can reach a block before its reveal, show it on focus.
- No flashing. Decorative motion is `aria-hidden`.
- Text split into words or letters must still be read as whole text by a screen reader. Check this after using `SplitText`.

## Code

- Import GSAP only from `@/lib/gsap`. Load the `gsap-*` skills for API details.
- Animation code lives in a client component in `src/components/<name>/`, with a story. Pages and sections stay server components.

## Checklist before saying it is done

Test a production build (`npm run build`, `npm start`), on a phone width and a desktop width.

1. Open a page, scroll halfway, follow a link, press Back, then Forward. All content is visible.
2. Do the same while an animation is still running.
3. Leave for another site and press Back.
4. Reload in the middle of a page, then scroll up. Nothing is missing.
5. Jump to the bottom quickly. The last elements appear.
6. Turn JavaScript off. All content is visible.
7. Block the script files with JavaScript on. All content appears within 4 s.
8. Turn on "Reduce motion". Nothing moves and everything is visible.
9. Use only the keyboard. Every focused element is visible.

Report which checks you ran and which you did not.
