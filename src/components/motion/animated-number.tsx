"use client";

import { animate, useInView } from "framer-motion";
import { useEffect, useRef, useState } from "react";
import { useMotionOK } from "@/lib/motion";

interface AnimatedNumberProps {
  value: number;
  /** Digits after the decimal point. */
  decimals?: number;
  /** Text before/after the number (e.g. "%", "s"). */
  prefix?: string;
  suffix?: string;
  /** Count-up duration in seconds. */
  duration?: number;
  className?: string;
}

/**
 * Count-up number that springs from 0 (or from its previous value) to `value`
 * the first time it scrolls into view. Used for every KPI/stat/score across the
 * app. Under reduced motion it renders the final value immediately.
 */
export function AnimatedNumber({
  value,
  decimals = 0,
  prefix = "",
  suffix = "",
  duration = 1.1,
  className,
}: AnimatedNumberProps) {
  const ok = useMotionOK();
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, margin: "-40px" });
  const [display, setDisplay] = useState(ok ? 0 : value);

  useEffect(() => {
    if (!ok) {
      setDisplay(value);
      return;
    }
    if (!inView) return;
    const controls = animate(0, value, {
      duration,
      ease: [0.22, 1, 0.36, 1],
      onUpdate: (v) => setDisplay(v),
    });
    return () => controls.stop();
  }, [inView, value, duration, ok]);

  return (
    <span ref={ref} className={className}>
      {prefix}
      {display.toLocaleString(undefined, {
        minimumFractionDigits: decimals,
        maximumFractionDigits: decimals,
      })}
      {suffix}
    </span>
  );
}
