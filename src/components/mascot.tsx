"use client";

import { motion, type Target, type TargetAndTransition } from "framer-motion";
import { useEffect, useState } from "react";
import { cn } from "@/lib/utils";
import { useMotionOK } from "@/lib/motion";

export type MascotMood = "idle" | "happy" | "think" | "cheer" | "oops" | "wave";

interface MascotProps {
  mood?: MascotMood;
  /** Rendered size in px (square). */
  size?: number;
  /** Optional speech-bubble text shown beside the mascot. */
  say?: string;
  className?: string;
}

/**
 * "Otto" — the Roman owl guide (Minerva's owl in a legionnaire helmet). Reacts
 * across the app: idles by default, "thinks" while a question is open, "cheers"
 * on wins, does a gentle "oops" on a wrong answer, "waves" on login.
 *
 * Art loads from `/mascot/otto.png` (see docs/image-prompts/mascot-otto.prompt.md).
 * Until that asset exists it falls back to an owl emoji, so nothing looks broken.
 * Mood is expressed through motion, so a single base image is enough.
 */

/* Looping/one-shot motion per mood. */
const MOODS: Record<MascotMood, TargetAndTransition> = {
  idle: {
    y: [0, -6, 0],
    transition: { duration: 2.6, repeat: Infinity, ease: "easeInOut" },
  },
  happy: {
    y: [0, -10, 0],
    rotate: [0, -4, 4, 0],
    transition: { duration: 1.6, repeat: Infinity, ease: "easeInOut" },
  },
  think: {
    rotate: [0, -8, -8, 0],
    transition: { duration: 2.4, repeat: Infinity, ease: "easeInOut" },
  },
  cheer: {
    y: [0, -26, 0, -14, 0],
    rotate: [0, 14, -14, 8, 0],
    scale: [1, 1.16, 1, 1.08, 1],
    transition: { duration: 1.1, repeat: 1, ease: "easeInOut" },
  },
  oops: {
    x: [0, -7, 7, -5, 5, 0],
    rotate: [0, -6, 6, -3, 0],
    transition: { duration: 0.55, ease: "easeInOut" },
  },
  wave: {
    rotate: [0, -12, 12, -8, 8, 0],
    transition: { duration: 1.1, ease: "easeInOut" },
  },
};

const INITIAL: Target = { y: 0, x: 0, rotate: 0, scale: 1 };

/** Mood → art file. Falls back to the base pose, then an emoji. */
const MOOD_SRC: Record<MascotMood, string> = {
  idle: "/mascot/otto.png",
  happy: "/mascot/otto-happy.png",
  think: "/mascot/otto-think.png",
  cheer: "/mascot/otto-cheer.png",
  oops: "/mascot/otto-oops.png",
  wave: "/mascot/otto-wave.png",
};

export function Mascot({ mood = "idle", size = 96, say, className }: MascotProps) {
  const ok = useMotionOK();
  // Two-step fallback: mood art → base otto.png → emoji.
  const [level, setLevel] = useState(0);
  // Give each mood a fresh chance at its own art.
  useEffect(() => setLevel(0), [mood]);
  const src = level === 0 ? MOOD_SRC[mood] : "/mascot/otto.png";

  const art = level < 2 ? (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      key={src}
      src={src}
      alt=""
      width={size}
      height={size}
      className="pointer-events-none select-none object-contain drop-shadow-[0_10px_18px_rgba(0,0,0,0.35)]"
      style={{ width: size, height: size }}
      onError={() => setLevel((l) => l + 1)}
    />
  ) : (
    <span
      aria-hidden
      className="grid place-items-center rounded-full bg-[hsl(var(--primary))]/15 leading-none drop-shadow-[0_10px_18px_rgba(0,0,0,0.35)]"
      style={{ width: size, height: size, fontSize: size * 0.62 }}
    >
      🦉
    </span>
  );

  return (
    <div className={cn("relative inline-flex items-end gap-2", className)}>
      {say && (
        <motion.div
          key={say}
          initial={{ opacity: 0, scale: 0.8, y: 6 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          className="relative order-first max-w-[16rem] rounded-2xl border-2 border-primary/25 bg-card px-3 py-2 text-sm font-semibold text-card-foreground shadow-lg"
        >
          {say}
          <span className="absolute -bottom-1.5 right-4 size-3 rotate-45 border-b-2 border-r-2 border-primary/25 bg-card" />
        </motion.div>
      )}
      <motion.div
        role="img"
        aria-label="Otto the Roman owl guide"
        initial={INITIAL}
        animate={ok ? MOODS[mood] : INITIAL}
      >
        {art}
      </motion.div>
    </div>
  );
}
