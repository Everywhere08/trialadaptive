"use client";

import { ReactNode } from "react";
import { motion } from "framer-motion";

/**
 * Shared frame for every mini-game: a rounded card with a title chip and a big
 * friendly instruction banner. `shake` triggers a gentle wobble for mistakes.
 */
export function GameShell({
  title,
  instruction,
  children,
  shake = false,
}: {
  title: string;
  instruction: ReactNode;
  children: ReactNode;
  shake?: boolean;
}) {
  return (
    <motion.section
      animate={shake ? { x: [0, -12, 12, -8, 8, 0] } : { x: 0 }}
      transition={{ duration: 0.4 }}
      className="w-full max-w-2xl rounded-[2rem] border-4 border-white/70 bg-white p-5 shadow-2xl shadow-indigo-200/50 sm:p-7"
    >
      <p className="text-center text-xs font-black uppercase tracking-widest text-indigo-400">
        {title}
      </p>
      <div className="mt-2 rounded-3xl bg-gradient-to-br from-indigo-50 to-violet-50 px-4 py-4 text-center text-lg font-extrabold leading-snug text-indigo-950 sm:text-xl">
        {instruction}
      </div>
      <div className="mt-6">{children}</div>
    </motion.section>
  );
}
