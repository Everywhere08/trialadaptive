"use client";

import { motion, type HTMLMotionProps } from "framer-motion";
import type { ReactNode } from "react";
import {
  staggerParent,
  staggerChild,
  staggerChildCalm,
  useMotionOK,
} from "@/lib/motion";

interface StaggerProps extends Omit<HTMLMotionProps<"div">, "children"> {
  children: ReactNode;
  /** Seconds between each child appearing. */
  step?: number;
  /** Initial delay before the first child. */
  delay?: number;
  /** Animate only once when scrolled into view (default) vs. on mount. */
  onView?: boolean;
}

/**
 * Cascading container. Wrap a list/grid in `<Stagger>` and each direct
 * `<StaggerItem>` child rises and pops in sequence — the same cadence as the
 * card fan's staggered entry. Falls back to a plain fade under reduced motion.
 */
export function Stagger({ children, step, delay, onView = true, ...rest }: StaggerProps) {
  const viewProps = onView
    ? ({ whileInView: "show", viewport: { once: true, margin: "-40px" } } as const)
    : ({ animate: "show" } as const);
  return (
    <motion.div variants={staggerParent(step, delay)} initial="hidden" {...viewProps} {...rest}>
      {children}
    </motion.div>
  );
}

/** A single cascading child. Must be a descendant of `<Stagger>`. */
export function StaggerItem({ children, ...rest }: Omit<HTMLMotionProps<"div">, "children"> & { children: ReactNode }) {
  const ok = useMotionOK();
  return (
    <motion.div variants={ok ? staggerChild : staggerChildCalm} {...rest}>
      {children}
    </motion.div>
  );
}
