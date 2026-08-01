"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { labT } from "@/data/instructions-lab";
import {
  GameRecord,
  LabLang,
  SKILL_KEYS,
  SkillKey,
} from "@/lib/instructions-lab/types";
import {
  BAND_COLOR,
  computeSkillScores,
  interpret,
  totalScore,
} from "@/lib/instructions-lab/scoring";
import { Confetti } from "./confetti";

/** Final report: total score, band interpretation, per-skill bars, raw analytics. */
export function ResultReport({
  lang,
  records,
  onReplay,
}: {
  lang: LabLang;
  records: Record<string, GameRecord>;
  onReplay: () => void;
}) {
  const [showDetails, setShowDetails] = useState(false);
  const skills = computeSkillScores(records);
  const total = totalScore(skills);
  const band = interpret(total);
  const bandColor = BAND_COLOR[band];
  const bullets = labT(lang, `band.${band}.desc`).split("\n");
  const orderedRecords = ["game1", "game2", "game3", "game4", "game5"]
    .map((id) => records[id])
    .filter(Boolean) as GameRecord[];

  return (
    <div className="w-full max-w-2xl">
      {total >= 75 && <Confetti pieces={40} />}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="rounded-[2rem] border-4 border-white/70 bg-white p-6 shadow-2xl shadow-indigo-200/50 sm:p-8"
      >
        <h2 className="text-center text-2xl font-black text-indigo-950">
          {labT(lang, "rTitle")}
        </h2>

        {/* Total score dial */}
        <div className="mt-5 flex flex-col items-center">
          <div
            className="flex h-32 w-32 flex-col items-center justify-center rounded-full text-white shadow-lg"
            style={{ background: bandColor }}
          >
            <motion.span
              className="text-5xl font-black"
              initial={{ scale: 0.5, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ type: "spring", delay: 0.15 }}
            >
              {total}
            </motion.span>
            <span className="text-xs font-bold uppercase tracking-wide opacity-90">
              {labT(lang, "rTotal")}
            </span>
          </div>
          <p
            className="mt-4 text-center text-xl font-black"
            style={{ color: bandColor }}
          >
            {labT(lang, `band.${band}.title`)}
          </p>
          <ul className="mt-2 space-y-1 text-center text-sm font-medium text-slate-600">
            {bullets.map((b, i) => (
              <li key={i}>• {b}</li>
            ))}
          </ul>
        </div>

        {/* Per-skill bars */}
        <div className="mt-7">
          <p className="mb-3 text-sm font-bold text-slate-500">
            {labT(lang, "rSkills")}
          </p>
          <div className="space-y-3">
            {SKILL_KEYS.map((key: SkillKey, i) => (
              <div key={key}>
                <div className="mb-1 flex justify-between text-sm font-semibold text-slate-700">
                  <span>{labT(lang, `skill.${key}`)}</span>
                  <span className="tabular-nums text-slate-400">
                    {skills[key]}/20
                  </span>
                </div>
                <div className="h-3 overflow-hidden rounded-full bg-slate-100">
                  <motion.div
                    className="h-full rounded-full bg-indigo-500"
                    initial={{ width: 0 }}
                    animate={{ width: `${(skills[key] / 20) * 100}%` }}
                    transition={{ duration: 0.7, delay: 0.1 * i }}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Raw analytics (research / classroom screening) */}
        <button
          type="button"
          onClick={() => setShowDetails((s) => !s)}
          className="mt-6 text-sm font-bold text-indigo-500 hover:underline"
        >
          {showDetails ? labT(lang, "rHide") : labT(lang, "rDetails")}
        </button>
        {showDetails && (
          <div className="mt-3 overflow-x-auto">
            <table className="w-full text-left text-xs text-slate-600">
              <thead className="text-slate-400">
                <tr>
                  <th className="py-1 pr-3">#</th>
                  <th className="py-1 pr-3">{labT(lang, "rColCorrect")}</th>
                  <th className="py-1 pr-3">{labT(lang, "rColTime")}</th>
                  <th className="py-1 pr-3">{labT(lang, "rColExtra")}</th>
                </tr>
              </thead>
              <tbody>
                {orderedRecords.map((r) => (
                  <tr key={r.gameId} className="border-t border-slate-100">
                    <td className="py-1 pr-3 font-mono">{r.gameId}</td>
                    <td className="py-1 pr-3">
                      {r.correct ? labT(lang, "rYes") : labT(lang, "rNo")}
                    </td>
                    <td className="py-1 pr-3 tabular-nums">
                      {(r.responseTimeMs / 1000).toFixed(1)}s
                    </td>
                    <td className="py-1 pr-3 tabular-nums">{r.extraActions}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}

        <button
          type="button"
          onClick={onReplay}
          className="mt-7 w-full rounded-2xl bg-indigo-600 py-4 text-lg font-black text-white shadow-lg shadow-indigo-200 transition hover:bg-indigo-700"
        >
          {labT(lang, "rReplay")}
        </button>
      </motion.div>
    </div>
  );
}
