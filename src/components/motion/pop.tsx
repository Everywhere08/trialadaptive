"use client";

import { motion, type HTMLMotionProps } from "framer-motion";
import type { ReactNode } from "react";
import { springPop, useMotionOK } from "@/lib/motion";

interface PopProps extends Omit<HTMLMotionProps<"div">, "children"> {
  children: ReactNode;
  /** Delay before the pop, in seconds. */
  delay?: number;
  /** Starting scale for the pop-in (defaults to a gentle 0.9). */
  from?: number;
}

/**
 * Spring scale-in entrance — the generalized version of the celebration
 * trophy pop (`src/components/assessment/celebration.tsx`). Use for anything
 * that should "arrive" with a little bounce. Respects reduced motion.
 */
export function Pop({ children, delay = 0, from = 0.9, ...rest }: PopProps) {
  const ok = useMotionOK();
  if (!ok) {
    return (
      <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.25, delay }} {...rest}>
        {children}
      </motion.div>
    );
  }
  return (
    <motion.div
      initial={{ opacity: 0, scale: from, y: 8 }}
      animate={{ opacity: 1, scale: 1, y: 0 }}
      transition={{ ...springPop, delay }}
      {...rest}
    >
      {children}
    </motion.div>
  );
}

/** Alias kept for readability at call sites that describe an on-mount pop. */
export const PopIn = Pop;
