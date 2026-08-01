"use client";

import { useReducedMotion } from "framer-motion";
import type { Transition, Variants } from "framer-motion";

/**
 * Shared motion tokens for "Roman Adventures".
 *
 * The whole app should feel like the card fan carousel
 * (`src/components/ui/card-fan-carousel.tsx`) — springy, elastic, playful.
 * Import these presets instead of hand-writing `transition` objects so every
 * surface shares the same personality. Everything here is tuned for the
 * "max playful" intensity, and every consumer must degrade gracefully when the
 * user prefers reduced motion (see `useMotionOK`).
 */

/* --- Spring presets (mirror the carousel's elastic/back easing) --- */

/** Quick, snappy pop — good for entrances and taps. */
export const springPop: Transition = { type: "spring", stiffness: 420, damping: 18, mass: 0.7 };

/** Soft settle — good for hover lifts and layout shifts. */
export const springSoft: Transition = { type: "spring", stiffness: 260, damping: 24 };

/** Extra bouncy — the "back.out" feel, for celebratory reactions. */
export const springBouncy: Transition = { type: "spring", stiffness: 500, damping: 12, mass: 0.8 };

/** Gentle, slow — for atmospheric/idle motion. */
export const springLazy: Transition = { type: "spring", stiffness: 90, damping: 18 };

/**
 * Plain spring configs (no `type` field) for `useSpring()`, which wants
 * `SpringOptions` rather than a full `Transition`. Mirror the presets above.
 */
export const springSoftOptions = { stiffness: 260, damping: 24 } as const;
export const springPopOptions = { stiffness: 420, damping: 18, mass: 0.7 } as const;

/* --- Easing curves (cubic-bezier equivalents of the carousel eases) --- */

/** Matches `power2.out` — decisive settle. Reused from `Reveal`. */
export const easeOutExpo: [number, number, number, number] = [0.22, 1, 0.36, 1];
/** Matches `back.out(1.5)` — small overshoot. */
export const easeBackOut: [number, number, number, number] = [0.34, 1.56, 0.64, 1];

/* --- Stagger timings --- */

export const STAGGER_STEP = 0.06; // seconds between children (same cadence as the card entry)
export const STAGGER_DELAY = 0.08; // initial delay before the first child

/** Parent variant that cascades its children in. */
export const staggerParent = (step = STAGGER_STEP, delay = STAGGER_DELAY): Variants => ({
  hidden: {},
  show: { transition: { staggerChildren: step, delayChildren: delay } },
});

/** Child variant — a springy rise-and-pop. */
export const staggerChild: Variants = {
  hidden: { opacity: 0, y: 18, scale: 0.96 },
  show: { opacity: 1, y: 0, scale: 1, transition: springPop },
};

/** Reduced-motion child variant — a plain fade, no movement. */
export const staggerChildCalm: Variants = {
  hidden: { opacity: 0 },
  show: { opacity: 1, transition: { duration: 0.25 } },
};

/**
 * Central reduced-motion gate. Returns `true` when playful motion is allowed.
 * Every motion primitive in `src/components/motion/*` calls this and falls back
 * to a calm fade (or no-op) when it returns `false`.
 */
export function useMotionOK() {
  const reduced = useReducedMotion();
  return !reduced;
}
