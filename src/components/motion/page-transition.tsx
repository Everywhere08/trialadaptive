"use client";

import { AnimatePresence, motion } from "framer-motion";
import { usePathname } from "next/navigation";
import type { ReactNode } from "react";
import { easeOutExpo, useMotionOK } from "@/lib/motion";

/**
 * Wraps route content so each navigation rises and fades in (a themed "wipe"
 * instead of a hard cut). Keyed on the pathname. Mounted once in the root
 * layout so it covers every page. Under reduced motion it passes children
 * straight through.
 */
export function PageTransition({ children }: { children: ReactNode }) {
  const ok = useMotionOK();
  const pathname = usePathname();

  if (!ok) return <>{children}</>;

  return (
    <AnimatePresence mode="wait" initial={false}>
      <motion.div
        key={pathname}
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, y: -8 }}
        transition={{ duration: 0.4, ease: easeOutExpo }}
      >
        {children}
      </motion.div>
    </AnimatePresence>
  );
}
