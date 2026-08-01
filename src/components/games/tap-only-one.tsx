"use client";

import { useRef, useState } from "react";
import { motion } from "framer-motion";
import { COLORS, G1_TARGET, labT } from "@/data/instructions-lab";
import { GameRecord, LabLang } from "@/lib/instructions-lab/types";
import { playCue } from "@/lib/sfx";
import { GameShell } from "./game-shell";
import { Confetti } from "./confetti";

/** Mini-Game 1 — Attention. Tap ONLY the target colour; extra taps = mistakes. */
export function TapOnlyOne({
  lang,
  onComplete,
}: {
  lang: LabLang;
  onComplete: (r: GameRecord) => void;
}) {
  const startRef = useRef(Date.now());
  const extraRef = useRef(0);
  const doneRef = useRef(false);
  const [taps, setTaps] = useState<string[]>([]);
  const [resolved, setResolved] = useState(false);
  const [win, setWin] = useState(false);
  const [shake, setShake] = useState(false);

  const instruction = labT(lang, "g1Instruction");

  function bump() {
    setShake(true);
    playCue("wrong");
    setTimeout(() => setShake(false), 400);
  }

  function finish(correct: boolean, allTaps: string[]) {
    if (doneRef.current) return;
    doneRef.current = true;
    onComplete({
      gameId: "game1",
      instruction,
      actions: allTaps,
      correct,
      responseTimeMs: Date.now() - startRef.current,
      extraActions: extraRef.current,
      sequenceCorrect: correct,
    });
  }

  function handle(colorKey: string) {
    const nextTaps = [...taps, colorKey];
    setTaps(nextTaps);

    if (!resolved) {
      const correct = colorKey === G1_TARGET;
      setResolved(true);
      if (correct) {
        setWin(true);
        playCue("correct");
      } else {
        bump();
      }
      // Short window to also catch "extra taps after the correct one".
      setTimeout(() => finish(correct, nextTaps), 1500);
    } else {
      extraRef.current += 1;
      bump();
    }
  }

  return (
    <>
      {win && <Confetti />}
      <GameShell
        title={labT(lang, "g1Title")}
        instruction={instruction}
        shake={shake}
      >
        <div className="grid grid-cols-3 gap-3 sm:gap-4">
          {COLORS.map((c) => (
            <motion.button
              key={c.key}
              type="button"
              whileTap={{ scale: 0.88 }}
              whileHover={{ scale: 1.05 }}
              onClick={() => handle(c.key)}
              aria-label={labT(lang, `name.${c.key}`)}
              className="flex aspect-square items-center justify-center rounded-3xl bg-slate-50 text-5xl shadow-md ring-4 ring-transparent transition focus:outline-none focus-visible:ring-indigo-300 sm:text-6xl"
            >
              {c.emoji}
            </motion.button>
          ))}
        </div>
      </GameShell>
    </>
  );
}
