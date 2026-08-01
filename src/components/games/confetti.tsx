"use client";

import { useMemo } from "react";
import { motion } from "framer-motion";
import { CONFETTI_COLORS } from "@/data/instructions-lab";

/**
 * A one-shot confetti burst. Mount it (e.g. `{win && <Confetti />}`) to fire;
 * unmount to reset. Purely decorative and pointer-transparent.
 */
export function Confetti({ pieces = 28 }: { pieces?: number }) {
  const bits = useMemo(
    () =>
      Array.from({ length: pieces }).map((_, i) => ({
        id: i,
        left: Math.random() * 100,
        delay: Math.random() * 0.25,
        duration: 1.6 + Math.random() * 1.1,
        color: CONFETTI_COLORS[i % CONFETTI_COLORS.length],
        size: 8 + Math.random() * 8,
        drift: (Math.random() - 0.5) * 120,
        spin: (Math.random() > 0.5 ? 1 : -1) * (360 + Math.random() * 360),
      })),
    [pieces],
  );

  return (
    <div
      aria-hidden
      className="pointer-events-none fixed inset-0 z-50 overflow-hidden"
    >
      {bits.map((b) => (
        <motion.span
          key={b.id}
          initial={{ y: -40, x: 0, opacity: 1, rotate: 0 }}
          animate={{ y: "110vh", x: b.drift, opacity: [1, 1, 0], rotate: b.spin }}
          transition={{ duration: b.duration, delay: b.delay, ease: "easeIn" }}
          style={{
            position: "absolute",
            top: 0,
            left: `${b.left}%`,
            width: b.size,
            height: b.size,
            borderRadius: 3,
            background: b.color,
          }}
        />
      ))}
    </div>
  );
}
