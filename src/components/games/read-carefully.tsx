"use client";

import { useRef, useState } from "react";
import { motion } from "framer-motion";
import {
  READ_BUTTONS,
  G5_TARGET,
  G5_FORBIDDEN,
  labT,
} from "@/data/instructions-lab";
import { GameRecord, LabLang } from "@/lib/instructions-lab/types";
import { playCue } from "@/lib/sfx";
import { GameShell } from "./game-shell";
import { Confetti } from "./confetti";

/**
 * Mini-Game 5 — Multi-step compliance (highest-weighted).
 * Must produce the exact sequence yellow → yellow → green → submit.
 */
export function ReadCarefully({
  lang,
  onComplete,
}: {
  lang: LabLang;
  onComplete: (r: GameRecord) => void;
}) {
  const startRef = useRef(Date.now());
  const doneRef = useRef(false);
  const [actions, setActions] = useState<string[]>([]);
  const [win, setWin] = useState(false);
  const [shake, setShake] = useState(false);

  const steps = [
    labT(lang, "g5Step1"),
    labT(lang, "g5Step2"),
    labT(lang, "g5Step3"),
    labT(lang, "g5Step4"),
  ];

  function press(key: string) {
    if (doneRef.current) return;
    setActions((a) => [...a, key]);
    playCue(key === G5_FORBIDDEN ? "wrong" : "tap");
  }

  function reset() {
    if (doneRef.current) return;
    setActions([]);
    playCue("pop");
  }

  function submit() {
    if (doneRef.current) return;
    const final = [...actions, "submit"];
    const exact = final.join(",") === G5_TARGET.join(",");
    const orderOk =
      final.filter((a) => a !== G5_FORBIDDEN).join(",") === G5_TARGET.join(",");
    const red = final.filter((a) => a === G5_FORBIDDEN).length;
    const extra =
      red +
      Math.max(0, final.filter((a) => a === "yellow").length - 2) +
      Math.max(0, final.filter((a) => a === "green").length - 1);

    if (exact) {
      setWin(true);
      playCue("win");
    } else {
      setShake(true);
      playCue("wrong");
      setTimeout(() => setShake(false), 400);
    }

    setTimeout(
      () => {
        doneRef.current = true;
        onComplete({
          gameId: "game5",
          instruction: labT(lang, "g5Heading"),
          actions: final,
          correct: exact,
          responseTimeMs: Date.now() - startRef.current,
          extraActions: extra,
          sequenceCorrect: orderOk,
        });
      },
      exact ? 1600 : 1200,
    );
  }

  const emojiFor = (k: string) =>
    READ_BUTTONS.find((b) => b.key === k)?.emoji ?? "✅";

  return (
    <>
      {win && <Confetti />}
      <GameShell
        title={labT(lang, "g5Title")}
        instruction={labT(lang, "g5Heading")}
      >
        <ol className="space-y-2 rounded-2xl bg-amber-50 p-4 text-left text-sm font-semibold text-amber-900 sm:text-base">
          {steps.map((s, i) => (
            <li key={i} className="flex gap-2">
              <span className="font-black text-amber-500">{i + 1}.</span>
              <span>{s}</span>
            </li>
          ))}
        </ol>

        <div className="mt-5 grid grid-cols-3 gap-3">
          {READ_BUTTONS.map((b) => (
            <motion.button
              key={b.key}
              type="button"
              whileTap={{ scale: 0.9 }}
              whileHover={{ scale: 1.04 }}
              onClick={() => press(b.key)}
              aria-label={labT(lang, `name.${b.key}`)}
              className="flex aspect-square items-center justify-center rounded-3xl bg-slate-50 text-5xl shadow-md ring-4 ring-transparent transition focus:outline-none focus-visible:ring-indigo-300"
            >
              {b.emoji}
            </motion.button>
          ))}
        </div>

        <div className="mt-4 flex min-h-[3rem] flex-wrap items-center gap-2 rounded-2xl bg-slate-50 px-3 py-2">
          <span className="text-xs font-bold uppercase tracking-wide text-slate-400">
            {labT(lang, "g5YourTaps")}
          </span>
          {actions.length === 0 ? (
            <span className="text-sm text-slate-400">
              {labT(lang, "g5Empty")}
            </span>
          ) : (
            actions.map((a, i) => (
              <span key={i} className="text-2xl">
                {emojiFor(a)}
              </span>
            ))
          )}
        </div>

        <div className="mt-4 flex gap-3">
          <button
            type="button"
            onClick={reset}
            className="rounded-2xl bg-slate-100 px-5 py-3 text-sm font-bold text-slate-600 transition hover:bg-slate-200"
          >
            {labT(lang, "g5Reset")}
          </button>
          <motion.button
            type="button"
            whileTap={{ scale: 0.96 }}
            whileHover={{ scale: 1.02 }}
            onClick={submit}
            className="flex-1 rounded-2xl bg-indigo-600 py-3 text-lg font-black text-white shadow-lg shadow-indigo-200 transition hover:bg-indigo-700"
          >
            {labT(lang, "g5Submit")}
          </motion.button>
        </div>
      </GameShell>
    </>
  );
}
