/**
 * Shared Framer Motion variants — purposeful, consistent motion language.
 */
export const easeLuxury = [0.22, 1, 0.36, 1];

export const duration = {
  fast: 0.28,
  base: 0.55,
  slow: 0.85,
  page: 0.45,
};

export const fadeUp = {
  hidden: { opacity: 0, y: 28 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: duration.base, ease: easeLuxury },
  },
};

export const fadeIn = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { duration: duration.base, ease: easeLuxury },
  },
};

export const scaleIn = {
  hidden: { opacity: 0, scale: 0.94 },
  visible: {
    opacity: 1,
    scale: 1,
    transition: { duration: duration.base, ease: easeLuxury },
  },
};

export const slideLeft = {
  hidden: { opacity: 0, x: 40 },
  visible: {
    opacity: 1,
    x: 0,
    transition: { duration: duration.base, ease: easeLuxury },
  },
};

export const staggerContainer = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.1,
      delayChildren: 0.08,
    },
  },
};

export const pageTransition = {
  initial: { opacity: 0, y: 12 },
  animate: {
    opacity: 1,
    y: 0,
    transition: { duration: duration.page, ease: easeLuxury },
  },
  exit: {
    opacity: 0,
    y: -8,
    transition: { duration: 0.25, ease: easeLuxury },
  },
};

export const hoverLift = {
  rest: { y: 0, scale: 1 },
  hover: {
    y: -8,
    scale: 1.01,
    transition: { duration: duration.fast, ease: easeLuxury },
  },
};

/**
 * `amount: 'some'` keeps tall containers (long result grids) from staying hidden —
 * a fractional threshold can never be met when the element is taller than the viewport.
 */
export const viewportOnce = { once: true, amount: 'some', margin: '0px 0px -8% 0px' };
