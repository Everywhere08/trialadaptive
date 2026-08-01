"use client";

import { useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ANIMALS, labT } from "@/data/instructions-lab";
import { GameRecord, LabLang } from "@/lib/instructions-lab/types";
import { playCue } from "@/lib/sfx";
import { GameShell } from "./game-shell";
import { Confetti } from "./confetti";

/** Mini-Game 2 — Sequencing. Tap the two animals in the correct ORDER. */
export function TwoStep({
  lang,
  onComplete,
}: {
  lang: LabLang;
  onComplete: (r: GameRecord) => void;
}) {
  const startRef = useRef(Date.now());
  const doneRef = useRef(false);
  const [picks, setPicks] = useState<string[]>([]);
  const [win, setWin] = useState(false);
  const [shake, setShake] = useState(false);
  const [note, setNote] = useState<string | null>(null);

  const instruction = labT(lang, "g2Instruction");

  function evaluate(final: string[]) {
    const set = new Set(final);
    const correctItems = set.has("cat") && set.has("rabbit");
    const sequenceCorrect = final[0] === "cat" && final[1] === "rabbit";

    if (sequenceCorrect) {
      setWin(true);
      playCue("correct");
    } else {
      if (correctItems) setNote(labT(lang, "fbOrderAnimals"));
      setShake(true);
      playCue("wrong");
      setTimeout(() => setShake(false), 400);
    }

    setTimeout(
      () => {
        if (doneRef.current) return;
        doneRef.current = true;
        onComplete({
          gameId: "game2",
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
        title={labT(lang, "g2Title")}
        instruction={instruction}
        shake={shake}
      >
        <div className="grid grid-cols-3 gap-3 sm:gap-4">
          {ANIMALS.map((a) => {
            const order = picks.indexOf(a.key);
            return (
              <motion.button
                key={a.key}
                type="button"
                whileTap={{ scale: 0.9 }}
                whileHover={{ scale: 1.04 }}
                onClick={() => handle(a.key)}
                aria-label={labT(lang, `name.${a.key}`)}
                className={`relative flex aspect-square items-center justify-center rounded-3xl text-5xl shadow-md ring-4 transition sm:text-6xl ${
                  order >= 0
                    ? "bg-indigo-100 ring-indigo-400"
                    : "bg-slate-50 ring-transparent"
                }`}
              >
                {a.emoji}
                {order >= 0 && (
                  <span className="absolute -right-2 -top-2 flex h-8 w-8 items-center justify-center rounded-full bg-indigo-500 text-base font-black text-white shadow">
                    {order + 1}
                  </span>
                )}
              </motion.button>
            );
          })}
        </div>
        <AnimatePresence>
          {note && (
            <motion.p
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              className="mt-4 rounded-2xl bg-amber-50 px-4 py-3 text-center text-sm font-semibold text-amber-700"
            >
              {note}
            </motion.p>
          )}
        </AnimatePresence>
      </GameShell>
    </>
  );
}
