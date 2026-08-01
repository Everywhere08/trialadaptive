"use client";

import { useCallback, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { labT, TOTAL_GAMES } from "@/data/instructions-lab";
import { GameRecord, LabLang } from "@/lib/instructions-lab/types";
import { TapOnlyOne } from "@/components/games/tap-only-one";
import { TwoStep } from "@/components/games/two-step";
import { IgnoreStars } from "@/components/games/ignore-stars";
import { MemoryInstruction } from "@/components/games/memory-instruction";
import { ReadCarefully } from "@/components/games/read-carefully";
import { ResultReport } from "@/components/games/result-report";

type Phase = "intro" | "playing" | "report";

/**
 * "Follow the Instructions Lab" — a single-page, 5-game executive-function
 * screening for kids. All state is local; nothing is persisted server-side.
 */
export default function InstructionsLabPage() {
  const [lang, setLang] = useState<LabLang>("id"); // Indonesian default
  const [phase, setPhase] = useState<Phase>("intro");
  const [step, setStep] = useState(0);
  const [records, setRecords] = useState<Record<string, GameRecord>>({});

  const handleComplete = useCallback(
    (r: GameRecord) => {
      setRecords((prev) => ({ ...prev, [r.gameId]: r }));
      if (step + 1 >= TOTAL_GAMES) setPhase("report");
      else setStep((s) => s + 1);
    },
    [step],
  );

  const restart = useCallback(() => {
    setRecords({});
    setStep(0);
    setPhase("intro");
  }, []);

  const games = [TapOnlyOne, TwoStep, IgnoreStars, MemoryInstruction, ReadCarefully];
  const Current = games[step];
  const progress = phase === "report" ? 100 : (step / TOTAL_GAMES) * 100;

  return (
    <main className="relative min-h-dvh overflow-hidden bg-gradient-to-b from-sky-100 via-indigo-50 to-violet-100 px-4 py-6">
      {/* Top bar: progress + language toggle */}
      <div className="mx-auto flex max-w-2xl items-center gap-3">
        <div className="h-3 flex-1 overflow-hidden rounded-full bg-white/70 shadow-inner">
          <motion.div
            className="h-full rounded-full bg-gradient-to-r from-indigo-400 to-violet-500"
            animate={{ width: `${progress}%` }}
            transition={{ type: "spring", stiffness: 120, damping: 20 }}
          />
        </div>
        <button
          type="button"
          onClick={() => setLang((l) => (l === "id" ? "en" : "id"))}
          className="shrink-0 rounded-full bg-white px-4 py-1.5 text-sm font-bold text-indigo-600 shadow transition hover:bg-indigo-50"
        >
          {labT(lang, "langOther")}
        </button>
      </div>

      {phase === "playing" && (
        <p className="mx-auto mt-3 max-w-2xl text-center text-sm font-bold text-indigo-400">
          {labT(lang, "progress", { n: step + 1, total: TOTAL_GAMES })}
        </p>
      )}

      <div className="mt-6 flex justify-center">
        <AnimatePresence mode="wait">
          {phase === "intro" && (
            <motion.section
              key="intro"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              className="w-full max-w-xl rounded-[2rem] border-4 border-white/70 bg-white p-8 text-center shadow-2xl shadow-indigo-200/50"
            >
              <motion.div
                className="text-7xl"
                animate={{ rotate: [0, -8, 8, 0] }}
                transition={{ repeat: Infinity, duration: 3, ease: "easeInOut" }}
              >
                🦉
              </motion.div>
              <h1 className="mt-4 text-3xl font-black text-indigo-950">
                {labT(lang, "appTitle")}
              </h1>
              <p className="mt-3 text-base font-medium text-slate-500">
                {labT(lang, "appSubtitle")}
              </p>
              <motion.button
                type="button"
                whileTap={{ scale: 0.96 }}
                whileHover={{ scale: 1.03 }}
                onClick={() => {
                  setPhase("playing");
                  setStep(0);
                }}
                className="mt-7 w-full rounded-2xl bg-indigo-600 py-4 text-lg font-black text-white shadow-lg shadow-indigo-200 transition hover:bg-indigo-700"
              >
                {labT(lang, "start")}
              </motion.button>
            </motion.section>
          )}

          {phase === "playing" && (
            <motion.div
              key={`game-${step}`}
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.96 }}
              className="flex w-full justify-center"
            >
              <Current lang={lang} onComplete={handleComplete} />
            </motion.div>
          )}

          {phase === "report" && (
            <motion.div
              key="report"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              className="flex w-full justify-center"
            >
              <ResultReport lang={lang} records={records} onReplay={restart} />
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </main>
  );
}
