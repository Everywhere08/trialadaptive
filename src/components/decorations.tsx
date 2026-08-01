"use client";

import { motion } from "framer-motion";

/**
 * Ancient Rome decorative elements scattered behind content.
 * Purely decorative + non-interactive, sits behind everything
 * and is hidden from assistive tech.
 */

type Bit = {
  emoji: string;
  /** left/top in % */
  x: number;
  y: number;
  size: number;
  delay: number;
  duration: number;
};

const DEFAULT_BITS: Bit[] = [
  { emoji: "🏛️", x: 6,  y: 18, size: 34, delay: 0,   duration: 6   },
  { emoji: "🦅", x: 88, y: 12, size: 40, delay: 0.6, duration: 7   },
  { emoji: "🏺", x: 78, y: 70, size: 46, delay: 0.2, duration: 8   },
  { emoji: "⚡", x: 14, y: 74, size: 30, delay: 1,   duration: 6.5 },
  { emoji: "🌿", x: 46, y: 8,  size: 32, delay: 0.4, duration: 7.5 },
  { emoji: "⚔️", x: 92, y: 44, size: 34, delay: 0.9, duration: 8.5 },
];

export function FloatingBits({
  bits = DEFAULT_BITS,
  className = "",
}: {
  bits?: Bit[];
  className?: string;
}) {
  return (
    <div
      aria-hidden
      className={`pointer-events-none absolute inset-0 -z-10 overflow-hidden ${className}`}
    >
      {bits.map((b, i) => (
        <motion.span
          key={i}
          className="absolute select-none opacity-70"
          style={{
            left: `${b.x}%`,
            top: `${b.y}%`,
            fontSize: b.size,
          }}
          initial={{ y: 0, rotate: -6, opacity: 0 }}
          animate={{
            y: [0, -18, 0],
            rotate: [-6, 6, -6],
            opacity: [0.45, 0.75, 0.45],
          }}
          transition={{
            duration: b.duration,
            delay: b.delay,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        >
          {b.emoji}
        </motion.span>
      ))}
    </div>
  );
}

/** Warm marble-hued blobs that gently drift — ancient stone atmosphere. */
export function DriftingBlobs() {
  const blobs = [
    { c: "var(--primary)", x: "-10%", y: "-10%", s: 340, d: 14 },
    { c: "var(--crimson)", x: "70%",  y: "0%",   s: 300, d: 18 },
    { c: "var(--senate)",  x: "60%",  y: "60%",  s: 320, d: 16 },
    { c: "var(--accent)",  x: "-5%",  y: "60%",  s: 300, d: 20 },
  ];
  return (
    <div aria-hidden className="pointer-events-none absolute inset-0 -z-10 overflow-hidden">
      {blobs.map((b, i) => (
        <motion.div
          key={i}
          className="absolute rounded-full blur-3xl"
          style={{
            left: b.x,
            top: b.y,
            width: b.s,
            height: b.s,
            background: `hsl(${b.c} / 0.14)`,
          }}
          animate={{ x: [0, 24, -16, 0], y: [0, -20, 16, 0] }}
          transition={{ duration: b.d, repeat: Infinity, ease: "easeInOut" }}
        />
      ))}
    </div>
  );
}

/**
 * Roman column divider — decorative SVG row of pillars separating sections,
 * analogous to the vine divider of the jungle theme.
 */
export function ColumnDivider({ className = "" }: { className?: string }) {
  return (
    <div aria-hidden className={`w-full overflow-hidden ${className}`}>
      <svg
        viewBox="0 0 800 40"
        preserveAspectRatio="none"
        className="h-8 w-full text-roman-600/30 dark:text-roman-400/20"
        fill="currentColor"
      >
        {/* Repeating column capitals across the width */}
        {Array.from({ length: 16 }).map((_, i) => {
          const x = i * 50 + 5;
          return (
            <g key={i} transform={`translate(${x}, 0)`}>
              {/* Capital top */}
              <rect x={0} y={0} width={40} height={4} rx={1} />
              {/* Shaft */}
              <rect x={14} y={4} width={12} height={26} rx={1} />
              {/* Base */}
              <rect x={4} y={30} width={32} height={4} rx={1} />
              {/* Floor line */}
              <rect x={0} y={36} width={40} height={2} rx={1} />
            </g>
          );
        })}
      </svg>
    </div>
  );
}
