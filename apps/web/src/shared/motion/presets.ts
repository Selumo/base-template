"use client";

import type { Variants } from "motion/react";

/** Motion / GSAP 공용 듀레이션 토큰 (초 단위) */
export const duration = {
  fast: 0.15,
  base: 0.25,
  slow: 0.45,
  slower: 0.8,
} as const;

/** Cubic bezier easing curves */
export const easing = {
  standard: [0.2, 0, 0, 1],
  emphasized: [0.05, 0.7, 0.1, 1],
  exit: [0.3, 0, 1, 1],
} as const;

/** GSAP 대응 이징 이름 */
export const gsapEase = {
  standard: "power2.out",
  emphasized: "expo.out",
  exit: "power2.in",
} as const;

const exit = { duration: duration.fast, ease: easing.exit };

export const variants = {
  fade: {
    hidden: { opacity: 0 },
    visible: { opacity: 1 },
    exit: { opacity: 0, transition: exit },
  },
  fadeUp: {
    hidden: { opacity: 0, y: 16 },
    visible: { opacity: 1, y: 0 },
    exit: { opacity: 0, y: 8, transition: exit },
  },
  fadeDown: {
    hidden: { opacity: 0, y: -16 },
    visible: { opacity: 1, y: 0 },
    exit: { opacity: 0, y: -8, transition: exit },
  },
  scaleIn: {
    hidden: { opacity: 0, scale: 0.94 },
    visible: { opacity: 1, scale: 1 },
    exit: { opacity: 0, scale: 0.96, transition: exit },
  },
  slideInLeft: {
    hidden: { opacity: 0, x: -24 },
    visible: { opacity: 1, x: 0 },
    exit: { opacity: 0, x: -12, transition: exit },
  },
  slideInRight: {
    hidden: { opacity: 0, x: 24 },
    visible: { opacity: 1, x: 0 },
    exit: { opacity: 0, x: 12, transition: exit },
  },
  blurIn: {
    hidden: { opacity: 0, filter: "blur(8px)" },
    visible: { opacity: 1, filter: "blur(0px)" },
    exit: { opacity: 0, filter: "blur(4px)", transition: exit },
  },
} satisfies Record<string, Variants>;

export type MotionPreset = keyof typeof variants;

export function staggerContainer(stagger = 0.06, delay = 0): Variants {
  return {
    hidden: {},
    visible: { transition: { staggerChildren: stagger, delayChildren: delay } },
    exit: { transition: { staggerChildren: stagger / 2, staggerDirection: -1 } },
  };
}

export const enterTransition = { duration: duration.base, ease: easing.standard };
