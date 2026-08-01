"use client";

import { motion } from "framer-motion";
import { useMemo } from "react";
import { cn } from "@/lib/utils";
import { useMotionOK } from "@/lib/motion";

/* Roman palette — same set the celebration confetti uses. */
const COLORS = ["#c47f1e", "#d9522f", "#6f48a3", "#e9c465", "#94301b"];

type BurstVariant = "confetti" | "coins" | "laurel" | "stars";

const GLYPHS: Record<Exclude<BurstVariant, "confetti">, string> = {
  coins: "🪙",
  laurel: "🌿",
  stars: "⭐",
};

interface BurstProps {
  /** Change this value (e.g. an incrementing counter) to fire a fresh burst. */
  trigger: number;
  variant?: BurstVariant;
  count?: number;
  /** Burst outward radius, in px. */
  spread?: number;
  className?: string;
}

/**
 * A one-shot particle burst that fires whenever `trigger` changes. Generalized
 * from `assessment/celebration.tsx` so any success moment — a correct answer, a
 * saved comment, a high score — can pop with themed particles. Absolutely
 * positioned; drop it inside a `relative` container centered on the target.
 * Renders nothing under reduced motion.
 */
export function Burst({ trigger, variant = "confetti", count = 22, spread = 140, className }: BurstProps) {
  const ok = useMotionOK();

  // Recompute particle vectors each time `trigger` changes.
  const particles = useMemo(() => {
    return Array.from({ length: count }).map((_, i) => {
      const angle = (i / count) * Math.PI * 2 + Math.random() * 0.5;
      const dist = spread * (0.5 + Math.random() * 0.6);
      return {
        id: i,
        dx: Math.cos(angle) * dist,
        dy: Math.sin(angle) * dist - spread * 0.2, // bias upward, gravity-ish
        rot: (Math.random() - 0.5) * 540,
        delay: Math.random() * 0.08,
        color: COLORS[i % COLORS.length],
        scale: 0.7 + Math.random() * 0.7,
      };
    });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [trigger, count, spread]);

  if (!ok || !trigger) return null;

  return (
    <div
      key={trigger}
      aria-hidden
      className={cn("pointer-events-none absolute left-1/2 top-1/2 z-40 h-0 w-0", className)}
    >
      {particles.map((p) => (
        <motion.span
          key={p.id}
          className="absolute grid place-items-center"
          initial={{ x: 0, y: 0, opacity: 1, scale: 0, rotate: 0 }}
          animate={{ x: p.dx, y: p.dy, opacity: [1, 1, 0], scale: p.scale, rotate: p.rot }}
          transition={{ duration: 1.1, delay: p.delay, ease: [0.22, 1, 0.36, 1] }}
        >
          {variant === "confetti" ? (
            <span className="block size-2.5 rounded-sm" style={{ backgroundColor: p.color }} />
          ) : (
            <span className="text-lg leading-none">{GLYPHS[variant]}</span>
          )}
        </motion.span>
      ))}
    </div>
  );
}
