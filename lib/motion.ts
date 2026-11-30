import type { Variants } from "framer-motion";

/** Signature easing from the paramountmerchantnavy.com motion system. */
export const EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];

/** Fade in while rising 44px — the default reveal. */
export const FADE_UP: Variants = {
  hidden: { opacity: 0, y: 44 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.7, ease: EASE } },
};

/** Slide in from the left (60px) — for left-side elements (e.g. primary CTA). */
export const FADE_LEFT: Variants = {
  hidden: { opacity: 0, x: -60 },
  visible: { opacity: 1, x: 0, transition: { duration: 0.75, ease: EASE } },
};

/** Slide in from the right (60px) — for right-side elements (e.g. secondary CTA). */
export const FADE_RIGHT: Variants = {
  hidden: { opacity: 0, x: 60 },
  visible: { opacity: 1, x: 0, transition: { duration: 0.75, ease: EASE } },
};

/** Scale in from 0.86 — for stats, avatars, badges. */
export const SCALE_IN: Variants = {
  hidden: { opacity: 0, scale: 0.86 },
  visible: { opacity: 1, scale: 1, transition: { duration: 0.65, ease: EASE } },
};

/** Parent container that staggers its children 0.13s apart. */
export const STAGGER: Variants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.13 } },
};

/** Shared viewport config: reveal once, 80px before entering. */
export const VIEWPORT = { once: true, margin: "-80px" } as const;
