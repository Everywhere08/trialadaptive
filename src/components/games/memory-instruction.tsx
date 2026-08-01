"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { SHAPES, G4_SHOW_MS, labT } from "@/data/instructions-lab";
import { GameRecord, LabLang } from "@/lib/instructions-lab/types";
import { playCue } from "@/lib/sfx";
import { GameShell } from "./game-shell";
import { Confetti } from "./confetti";

/** Mini-Game 4 — Working memory. See shapes for 3s, then follow the order. */
export function MemoryInstruction({
  lang,
  onComplete,
}: {
  lang: LabLang;
  onComplete: (r: GameRecord) => void;
}) {
  const startRef = useRef(Date.now());
  const doneRef = useRef(false);
  const [phase, setPhase] = useState<"show" | "recall">("show");
  const [picks, setPicks] = useState<string[]>([]);
  const [win, setWin] = useState(false);
  const [shake, setShake] = useState(false);
  const [note, setNote] = useState<string | null>(null);

  const instruction = labT(lang, "g4Instruction");
  // Shuffle button positions for recall so the child relies on memory, not place.
  const shuffled = useMemo(
    () => [...SHAPES].sort(() => Math.random() - 0.5),
    [],
  );

  useEffect(() => {
    const t = setTimeout(() => {
      setPhase("recall");
      startRef.current = Date.now();
    }, G4_SHOW_MS);
    return () => clearTimeout(t);
  }, []);

  function evaluate(final: string[]) {
    const set = new Set(final);
    const correctItems = set.has("triangle") && set.has("star");
    const sequenceCorrect = final[0] === "triangle" && final[1] === "star";

    if (sequenceCorrect) {
      setWin(true);
      playCue("correct");
    } else {
      if (correctItems) setNote(labT(lang, "fbOrderShapes"));
      setShake(true);
      playCue("wrong");
      setTimeout(() => setShake(false), 400);
    }

    setTimeout(
      () => {
        if (doneRef.current) return;
        doneRef.current = true;
        onComplete({
          gameId: "game4",
          instruction,
          actions: final,
          correct: correctItems,
          responseTimeMs: Date.now() - startRef.current,
          extraActions: correctItems ? 0 : 1,
          sequenceCorrect,
        });
      },
      sequenceCorrect ? 1400 : 2000,
    );
  }

  function handle(key: string) {
    if (picks.includes(key) || picks.length >= 2 || doneRef.current) return;
    const next = [...picks, key];
    setPicks(next);
    playCue("tap");
    if (next.length === 2) evaluate(next);
  }

  return (
    <>
      {win && <Confetti />}
      <GameShell
        title={labT(lang, "g4Title")}
        instruction={phase === "show" ? labT(lang, "g4Memorize") : instruction}
        shake={shake}
      >
        <AnimatePresence mode="wait">
          {phase === "show" ? (
            <motion.div
              key="show"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="flex flex-col items-center"
            >
              <div className="flex gap-3 sm:gap-5">
                {SHAPES.map((s, i) => (
                  <motion.div
                    key={s.key}
                    initial={{ scale: 0, rotate: -20 }}
                    animate={{ scale: 1, rotate: 0 }}
                    transition={{ delay: i * 0.15, type: "spring" }}
                    className="flex h-16 w-16 items-center justify-center rounded-2xl bg-slate-50 text-4xl shadow sm:h-20 sm:w-20 sm:text-5xl"
                  >
                    {s.emoji}
                  </motion.div>
                ))}
              </div>
              <motion.div
                className="mt-6 h-2 w-40 overflow-hidden rounded-full bg-indigo-100"
                aria-hidden
              >
                <motion.div
                  className="h-full bg-indigo-400"
                  initial={{ width: "100%" }}
                  animate={{ width: "0%" }}
                  transition={{ duration: G4_SHOW_MS / 1000, ease: "linear" }}
                />
              </motion.div>
            </motion.div>
          ) : (
            <motion.div
              key="recall"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
            >
              <div className="grid grid-cols-4 gap-2 sm:gap-3">
                {shuffled.map((s) => {
                  const order = picks.indexOf(s.key);
                  return (
                    <motion.button
                      key={s.key}
                      type="button"
                      whileTap={{ scale: 0.9 }}
                      whileHover={{ scale: 1.04 }}
                      onClick={() => handle(s.key)}
                      aria-label={labT(lang, `name.${s.key}`)}
                      className={`relative flex aspect-square items-center justify-center rounded-2xl text-4xl shadow-md ring-4 transition sm:text-5xl ${
                        order >= 0
                          ? "bg-indigo-100 ring-indigo-400"
                          : "bg-slate-50 ring-transparent"
                      }`}
                    >
                      {s.emoji}
                      {order >= 0 && (
                        <span className="absolute -right-2 -top-2 flex h-7 w-7 items-center justify-center rounded-full bg-indigo-500 text-sm font-black text-white shadow">
                          {order + 1}
                        </span>
                      )}
                    </motion.button>
                  );
                })}
              </div>
              {note && (
                <p className="mt-4 rounded-2xl bg-amber-50 px-4 py-3 text-center text-sm font-semibold text-amber-700">
                  {note}
                </p>
              )}
            </motion.div>
          )}
        </AnimatePresence>
      </GameShell>
    </>
  );
}
