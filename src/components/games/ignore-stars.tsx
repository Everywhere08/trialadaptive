"use client";

import { useMemo, useRef, useState } from "react";
import { motion } from "framer-motion";
import { labT } from "@/data/instructions-lab";
import { GameRecord, LabLang } from "@/lib/instructions-lab/types";
import { playCue } from "@/lib/sfx";
import { GameShell } from "./game-shell";
import { Confetti } from "./confetti";

/** Mini-Game 3 — Inhibitory control. Resist tapping the tempting moving stars. */
export function IgnoreStars({
  lang,
  onComplete,
}: {
  lang: LabLang;
  onComplete: (r: GameRecord) => void;
}) {
  const startRef = useRef(Date.now());
  const doneRef = useRef(false);
  const [starTaps, setStarTaps] = useState(0);
  const [shake, setShake] = useState(false);
  const [win, setWin] = useState(false);

  const instruction = labT(lang, "g3Instruction");

  const stars = useMemo(
    () =>
      Array.from({ length: 9 }).map((_, i) => ({
        id: i,
        top: 8 + Math.random() * 72,
        left: 6 + Math.random() * 82,
        dur: 2 + Math.random() * 2.5,
        dx: (Math.random() - 0.5) * 60,
        dy: (Math.random() - 0.5) * 50,
      })),
    [],
  );

  function tapStar() {
    if (doneRef.current) return;
    setStarTaps((n) => n + 1);
    setShake(true);
    playCue("wrong");
    setTimeout(() => setShake(false), 350);
  }

  function cont() {
    if (doneRef.current) return;
    doneRef.current = true;
    const correct = starTaps === 0;
    if (correct) {
      setWin(true);
      playCue("correct");
    }
    setTimeout(
      () =>
        onComplete({
          gameId: "game3",
          instruction,
          actions: [...Array(starTaps).fill("star"), "continue"],
          correct,
          responseTimeMs: Date.now() - startRef.current,
          extraActions: starTaps,
          sequenceCorrect: true,
        }),
      correct ? 900 : 200,
    );
  }

  return (
    <>
      {win && <Confetti />}
      <GameShell
        title={labT(lang, "g3Title")}
        instruction={instruction}
        shake={shake}
      >
        <div className="relative h-56 overflow-hidden rounded-3xl bg-gradient-to-b from-sky-50 to-indigo-50">
          {stars.map((s) => (
            <motion.button
              key={s.id}
              type="button"
              aria-hidden
              tabIndex={-1}
              onClick={tapStar}
              animate={{ x: [0, s.dx, 0], y: [0, s.dy, 0] }}
              transition={{
                duration: s.dur,
                repeat: Infinity,
                repeatType: "mirror",
                ease: "easeInOut",
              }}
              style={{ position: "absolute", top: `${s.top}%`, left: `${s.left}%` }}
              className="text-4xl drop-shadow"
            >
              ⭐
            </motion.button>
          ))}
        </div>
        <motion.button
          type="button"
          whileTap={{ scale: 0.95 }}
          whileHover={{ scale: 1.02 }}
          onClick={cont}
          className="mt-5 w-full rounded-2xl bg-green-500 py-4 text-lg font-black text-white shadow-lg shadow-green-200 transition hover:bg-green-600"
        >
          {labT(lang, "g3Continue")}
        </motion.button>
      </GameShell>
    </>
  );
}
