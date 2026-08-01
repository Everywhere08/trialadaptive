"use client";

import { motion, useMotionValue, useSpring } from "framer-motion";
import { useRef, type ReactNode } from "react";
import { springSoftOptions, useMotionOK } from "@/lib/motion";

interface MagneticProps {
  children: ReactNode;
  /** How strongly the element is pulled toward the cursor (px at the edge). */
  strength?: number;
  className?: string;
}

/**
 * Wraps a button/icon so it gently pulls toward the cursor while hovered and
 * springs back on leave — tactile, "alive" CTAs. No-op under reduced motion or
 * on touch (pointer events simply won't drive it far). Render your real
 * `<Button>`/link as the child; this only adds a transform wrapper.
 */
export function Magnetic({ children, strength = 14, className }: MagneticProps) {
  const ok = useMotionOK();
  const ref = useRef<HTMLDivElement>(null);
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const sx = useSpring(x, springSoftOptions);
  const sy = useSpring(y, springSoftOptions);

  if (!ok) return <div className={className}>{children}</div>;

  const handleMove = (e: React.PointerEvent<HTMLDivElement>) => {
    const el = ref.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const relX = (e.clientX - rect.left) / rect.width - 0.5;
    const relY = (e.clientY - rect.top) / rect.height - 0.5;
    x.set(relX * strength * 2);
    y.set(relY * strength * 2);
  };

  return (
    <motion.div
      ref={ref}
      className={className}
      style={{ x: sx, y: sy, display: "inline-block" }}
      onPointerMove={handleMove}
      onPointerLeave={() => {
        x.set(0);
        y.set(0);
      }}
    >
      {children}
    </motion.div>
  );
}
