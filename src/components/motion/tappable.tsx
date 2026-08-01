"use client";

import { motion } from "framer-motion";
import type { ReactNode } from "react";
import { springBouncy, useMotionOK } from "@/lib/motion";
import { playCue, type Cue } from "@/lib/sfx";

interface TappableProps {
  children: ReactNode;
  className?: string;
  /** Sound cue to play on press (only if the user enabled sound). */
  cue?: Cue;
  /** Hover lift amount in px. */
  lift?: number;
  onClick?: () => void;
}

/**
 * Adds a springy hover-lift + squash-on-press ("jelly") and an optional sound
 * cue to any inline content — wrap a `<Button>`, icon, or link when you want it
 * to feel tactile without changing the shared Button primitive. Renders a plain
 * span under reduced motion (the sound cue still fires if enabled).
 */
export function Tappable({ children, className, cue = "tap", lift = 3, onClick }: TappableProps) {
  const ok = useMotionOK();

  const handleClick = () => {
    if (cue) playCue(cue);
    onClick?.();
  };

  if (!ok) {
    return (
      <span className={className} onClick={handleClick}>
        {children}
      </span>
    );
  }

  return (
    <motion.span
      className={className}
      style={{ display: "inline-flex" }}
      whileHover={{ y: -lift }}
      whileTap={{ scale: 0.9 }}
      transition={springBouncy}
      onClick={handleClick}
    >
      {children}
    </motion.span>
  );
}
