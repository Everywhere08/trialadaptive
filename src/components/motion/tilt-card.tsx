"use client";

import {
  motion,
  useMotionValue,
  useSpring,
  useTransform,
  type HTMLMotionProps,
} from "framer-motion";
import { useRef, type ReactNode } from "react";
import { cn } from "@/lib/utils";
import { springSoftOptions, useMotionOK } from "@/lib/motion";

interface TiltCardProps extends Omit<HTMLMotionProps<"div">, "children"> {
  children: ReactNode;
  /** Max tilt in degrees at the corners. */
  maxTilt?: number;
  /** How far the card lifts on hover, in px. */
  lift?: number;
  /** Show the moving glare highlight. */
  glare?: boolean;
}

/**
 * Pointer-tracked 3D tilt + spring lift + glare — the "card-level" feel from
 * the fan carousel, generalized to any card (landing characters, stat cards,
 * result cards, question cards). On touch / reduced motion it renders as a
 * plain container so nothing feels broken.
 */
export function TiltCard({
  children,
  className,
  maxTilt = 10,
  lift = 8,
  glare = true,
  ...rest
}: TiltCardProps) {
  const ok = useMotionOK();
  const ref = useRef<HTMLDivElement>(null);

  // Normalised pointer position within the card: -0.5 .. 0.5
  const px = useMotionValue(0);
  const py = useMotionValue(0);
  const hovered = useMotionValue(0);

  const rotX = useSpring(useTransform(py, [-0.5, 0.5], [maxTilt, -maxTilt]), springSoftOptions);
  const rotY = useSpring(useTransform(px, [-0.5, 0.5], [-maxTilt, maxTilt]), springSoftOptions);
  const lifted = useSpring(useTransform(hovered, [0, 1], [0, -lift]), springSoftOptions);

  const glareX = useTransform(px, [-0.5, 0.5], ["0%", "100%"]);
  const glareOpacity = useTransform(hovered, [0, 1], [0, 0.35]);
  const glareBg = useTransform(
    glareX,
    (x) => `radial-gradient(220px circle at ${x} 20%, rgba(255,255,255,0.9), transparent 60%)`,
  );

  if (!ok) {
    return (
      <div className={className} {...(rest as Record<string, unknown>)}>
        {children}
      </div>
    );
  }

  const handleMove = (e: React.PointerEvent<HTMLDivElement>) => {
    const el = ref.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    px.set((e.clientX - rect.left) / rect.width - 0.5);
    py.set((e.clientY - rect.top) / rect.height - 0.5);
  };

  return (
    <motion.div
      ref={ref}
      className={cn("relative [transform-style:preserve-3d]", className)}
      style={{ rotateX: rotX, rotateY: rotY, y: lifted, transformPerspective: 900 }}
      onPointerMove={handleMove}
      onPointerEnter={() => hovered.set(1)}
      onPointerLeave={() => {
        hovered.set(0);
        px.set(0);
        py.set(0);
      }}
      {...rest}
    >
      {children}
      {glare && (
        <motion.span
          aria-hidden
          className="pointer-events-none absolute inset-0 rounded-[inherit] mix-blend-overlay"
          style={{ opacity: glareOpacity, background: glareBg }}
        />
      )}
    </motion.div>
  );
}
