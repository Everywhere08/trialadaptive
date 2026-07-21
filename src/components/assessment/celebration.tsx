"use client";

import { motion } from "framer-motion";
import { PartyPopper } from "lucide-react";

const COLORS = ["#2563EB", "#22C55E", "#F59E0B", "#EF4444", "#8B5CF6"];

/** Lightweight confetti burst + message shown between modules. */
export function Celebration({
  title,
  subtitle,
}: {
  title: string;
  subtitle: string;
}) {
  return (
    <div className="relative flex flex-col items-center justify-center py-16 text-center">
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        {Array.from({ length: 28 }).map((_, i) => {
          const left = Math.random() * 100;
          const delay = Math.random() * 0.3;
          const color = COLORS[i % COLORS.length];
          return (
            <motion.span
              key={i}
              className="absolute top-0 size-2 rounded-sm"
              style={{ left: `${left}%`, backgroundColor: color }}
              initial={{ y: -20, opacity: 0, rotate: 0 }}
              animate={{
                y: [0, 260 + Math.random() * 80],
                opacity: [0, 1, 1, 0],
                rotate: Math.random() * 360,
                x: (Math.random() - 0.5) * 120,
              }}
              transition={{ duration: 1.6, delay, ease: "easeOut" }}
            />
          );
        })}
      </div>

      <motion.span
        initial={{ scale: 0, rotate: -20 }}
        animate={{ scale: 1, rotate: 0 }}
        transition={{ type: "spring", stiffness: 260, damping: 16 }}
        className="mb-5 grid size-16 place-items-center rounded-3xl bg-accent/15"
      >
        <PartyPopper className="size-8 text-accent" />
      </motion.span>
      <motion.h2
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.15 }}
        className="text-2xl font-semibold tracking-tight"
      >
        {title}
      </motion.h2>
      <motion.p
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.25 }}
        className="mt-2 text-muted-foreground"
      >
        {subtitle}
      </motion.p>
    </div>
  );
}
