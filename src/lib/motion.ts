import type { Transition, Variants } from "framer-motion";

/** Spring used for card fans, pops, and magnetic buttons. */
export const springy: Transition = {
  type: "spring",
  stiffness: 220,
  damping: 22,
  mass: 0.8,
};

/** Fade + rise, the fallback for every reveal when motion is reduced. */
export const fadeUp: Variants = {
  hidden: { opacity: 0, y: 16 },
  show: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.5, ease: "easeOut" },
  },
};

/** Container used to stagger word reveals in headlines. */
export const wordContainer: Variants = {
  hidden: {},
  show: {
    transition: { staggerChildren: 0.05 },
  },
};

/** Single word: opacity 0 / blur 12px / y 24px -> sharp. */
export const wordItem: Variants = {
  hidden: { opacity: 0, y: 24, filter: "blur(12px)" },
  show: {
    opacity: 1,
    y: 0,
    filter: "blur(0px)",
    transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] },
  },
};

export const wordItemReduced: Variants = {
  hidden: { opacity: 0 },
  show: { opacity: 1, transition: { duration: 0.4 } },
};

/** Card fan: starts collapsed, fans out with spring physics.
 * `maxAngle` is the outermost card's rotation (default spreads -14..14
 * across a 7-card fan); pass a smaller value for a narrower mobile fan. */
export function fanCard(index: number, total: number, maxAngle = 14) {
  const mid = (total - 1) / 2;
  const step = mid > 0 ? maxAngle / mid : 0;
  const rotate = (index - mid) * step;
  const x = (index - mid) * 34;
  return {
    hidden: { opacity: 0, rotate: 0, x: 0, y: 40, scale: 0.9 },
    show: {
      opacity: 1,
      rotate,
      x,
      y: 0,
      scale: 1,
      transition: { ...springy, delay: 0.08 * index },
    },
  };
}

export const viewportOnce = { once: true, margin: "-10% 0px -10% 0px" };
