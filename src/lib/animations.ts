"use client";

import { type Variants, type Transition } from "framer-motion";
import { useReducedMotion as useFmReducedMotion } from "framer-motion";

export const springPresets = {
  gentle: { type: "spring" as const, stiffness: 100, damping: 20, mass: 0.5 },
  snappy: { type: "spring" as const, stiffness: 300, damping: 30, mass: 0.5 },
  bouncy: { type: "spring" as const, stiffness: 150, damping: 10, mass: 0.5 },
  slow: { type: "spring" as const, stiffness: 80, damping: 18, mass: 0.8 },
  microBounce: { type: "spring" as const, stiffness: 400, damping: 18, mass: 0.3 },
} satisfies Record<string, Transition>;

export const easeTransitions = {
  snappy: { duration: 0.3, ease: [0.25, 0.46, 0.45, 0.94] },
  smooth: { duration: 0.4, ease: [0.4, 0, 0.2, 1] },
  quick: { duration: 0.2, ease: [0, 0, 0.2, 1] },
} satisfies Record<string, Transition>;

export const staggerContainer: Variants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.08,
      delayChildren: 0.05,
    },
  },
};

export const fadeInUp: Variants = {
  hidden: { opacity: 0, y: 24 },
  visible: {
    opacity: 1,
    y: 0,
    transition: springPresets.gentle,
  },
};

export const fadeInDown: Variants = {
  hidden: { opacity: 0, y: -24 },
  visible: {
    opacity: 1,
    y: 0,
    transition: springPresets.gentle,
  },
};

export const fadeInLeft: Variants = {
  hidden: { opacity: 0, x: -24 },
  visible: {
    opacity: 1,
    x: 0,
    transition: springPresets.gentle,
  },
};

export const fadeInRight: Variants = {
  hidden: { opacity: 0, x: 24 },
  visible: {
    opacity: 1,
    x: 0,
    transition: springPresets.gentle,
  },
};

export const scaleIn: Variants = {
  hidden: { opacity: 0, scale: 0.9 },
  visible: {
    opacity: 1,
    scale: 1,
    transition: springPresets.snappy,
  },
};

export const scaleInBouncy: Variants = {
  hidden: { opacity: 0, scale: 0.85 },
  visible: {
    opacity: 1,
    scale: 1,
    transition: springPresets.bouncy,
  },
};

export const shake: Variants = {
  shake: {
    x: [0, -6, 6, -4, 4, -2, 2, 0],
    transition: { duration: 0.4, ease: "easeInOut" },
  },
};

export const floatKeyframes = {
  y: [0, -4, 0],
  transition: {
    duration: 3,
    ease: "easeInOut",
    repeat: Infinity,
    repeatType: "mirror" as const,
  },
};

export const pulseKeyframes = {
  scale: [1, 1.04, 1],
  transition: {
    duration: 2.5,
    ease: "easeInOut",
    repeat: Infinity,
    repeatType: "mirror" as const,
  },
};

const defaultViewport = {
  once: true,
  margin: "-50px",
} as const;

export const scrollRevealViewport = defaultViewport;

export function useReducedMotion() {
  const prefersReduced = useFmReducedMotion() ?? false;
  return prefersReduced;
}

export function reducedOr<T>(prefersReduced: boolean, value: T, fallback: T): T {
  return prefersReduced ? fallback : value;
}
