import type { Variants } from "motion/react";

// Navigation underline: left to right
export const underlineVariants: Variants = {
  rest: {
    scaleX: 0,
  },
  hover: {
    scaleX: 1,
    transition: {
      duration: 0.35,
      ease: [0.22, 1, 0.36, 1],
    },
  },
};

// Fade up animation
export const fadeUpVariants: Variants = {
  hidden: {
    opacity: 0,
    y: 40,
  },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.8,
      ease: [0.22, 1, 0.36, 1],
    },
  },
};

export const buttonFillVariants: Variants = {
  rest: {
    scaleX: 0,
  },
  hover: {
    scaleX: 1,
    transition: {
      duration: 0.5,
      ease: [0.22, 1, 0.36, 1],
    },
  },
};

export const textReveal = {
  hidden: { opacity: 0, y: 30 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.8,
      ease: [0.22, 1, 0.36, 1] as const,
    },
  },
};

export const signature = "A stay worth remembering.";

export const signatureContainer = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.055,
      delayChildren: 0.5,
    },
  },
};

export const signatureLetter = {
  hidden: { opacity: 0, y: 8 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.25,
      ease: "easeOut" as const,
    },
  },
};

// Creates a staggered flip animation for each grid tile.
export function flipTileVariants(delay: number): Variants {
  return {
    hidden: {
      rotateY: 0,
    },
    visible: {
      rotateY: 180,
      transition: {
        duration: 0.9,
        delay,
        ease: [0.22, 1, 0.36, 1],
        repeat: Infinity,
        repeatType: "reverse",
        repeatDelay: 2,
      },
    },
  };
}
