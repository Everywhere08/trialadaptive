"use client";

import { useEffect, useRef } from "react";
import { motion } from "framer-motion";
import { emj, gameT } from "@/data/instructions-games";
import { playCue } from "@/lib/sfx";
import { GameShell } from "@/components/games/game-shell";
import { Confetti } from "@/components/games/confetti";
import { GameProps } from "./types";

const DIRS = ["up", "down", "left", "right"] as const;

/** Apply a list of moves to a start cell, clamped inside the grid. */
function applyMoves(
  start: number,
  moves: string[],
  cols: number,
  rows: number,
): number {
  let row = Math.floor(start / cols);
  let col = start % cols;
  for (const m of moves) {
    if (m === "up") row = Math.max(0, row - 1);
    else if (m === "down") row = Math.min(rows - 1, row + 1);
    else if (m === "left") col = Math.max(0, col - 1);
    else if (m === "right") col = Math.min(cols - 1, col + 1);
  }
  return row * cols + col;
}

/**
 * Follow the Map — the child reads a worded route ("up, up, right") and taps
 * the matching arrows to walk the explorer to the 🏁 goal. Reading + spatial
 * execution, with instant visual feedback — no code, no block assembly.
 */
export function FollowMap({ question, value, onChange, lang }: GameProps) {
  const cfg = question.game;
  const picks = Array.isArray(value) ? (value as string[]) : [];
  const wonRef = useRef(false);

  const cols = cfg?.game === "followMap" ? cfg.cols : 4;
  const rows = cfg?.game === "followMap" ? cfg.rows : 4;
  const start = cfg?.game === "followMap" ? cfg.start : 0;
  const goal = cfg?.game === "followMap" ? cfg.goal : 0;
  const target = cfg?.game === "followMap" ? cfg.target : [];

  const pos = applyMoves(start, picks, cols, rows);
  const won =
    picks.length === target.length &&
    picks.every((p, i) => p === target[i]) &&
    pos === goal;

  useEffect(() => {
    if (won && !wonRef.current) {
      wonRef.current = true;
      playCue("correct");
    }
  }, [won]);

  if (cfg?.game !== "followMap") return null;

  const step = (dir: string) => {
    if (won) return;
    onChange([...picks, dir]);
    playCue("pop");
  };

  return (
    <>
      {won && <Confetti />}
      <GameShell title={gameT(lang, "map.title")} instruction={gameT(lang, "map.banner")}>
        <div className="space-y-5">
          {/* The worded route */}
          <div className="rounded-2xl bg-sky-50 p-4">
            <p className="mb-2 text-xs font-black uppercase tracking-widest text-sky-500">
              {gameT(lang, "map.route")}
            </p>
            <ol className="flex flex-wrap gap-2">
              {target.map((dir, i) => {
                const done = i < picks.length && picks[i] === dir;
                return (
                  <li
                    key={i}
                    className={`flex items-center gap-1 rounded-full px-3 py-1.5 text-sm font-bold shadow-sm transition-colors ${
                      done ? "bg-emerald-200 text-emerald-900" : "bg-white text-sky-900"
                    }`}
                  >
                    <span className="grid size-5 place-items-center rounded-full bg-sky-400 text-[11px] font-black text-white">
                      {i + 1}
                    </span>
                    {gameT(lang, `dir.${dir}`)}
                  </li>
                );
              })}
            </ol>
          </div>

          {/* The grid */}
          <div
            className="mx-auto grid w-fit gap-1.5"
            style={{ gridTemplateColumns: `repeat(${cols}, minmax(0, 1fr))` }}
          >
            {Array.from({ length: cols * rows }).map((_, i) => {
              const isPos = i === pos;
              const isGoal = i === goal;
              return (
                <div
                  key={i}
                  className={`grid size-12 place-items-center rounded-xl border-2 text-2xl transition-colors ${
                    isPos
                      ? "border-primary bg-primary/10"
                      : isGoal
                        ? "border-emerald-300 bg-emerald-50"
                        : "border-border bg-card"
                  }`}
                >
                  {isPos ? (
                    <motion.span
                      key={pos}
                      initial={{ scale: 0.5 }}
                      animate={{ scale: 1 }}
                      transition={{ type: "spring", stiffness: 500, damping: 18 }}
                    >
                      {emj("explorer")}
                    </motion.span>
                  ) : isGoal ? (
                    emj("goal")
                  ) : null}
                </div>
              );
            })}
          </div>

          {/* Direction pad */}
          <p className="text-center text-xs text-muted-foreground">
            {gameT(lang, "tapArrows")}
          </p>
          <div className="mx-auto grid w-fit grid-cols-3 gap-2">
            <span />
            <ArrowBtn dir="up" onClick={step} disabled={won} />
            <span />
            <ArrowBtn dir="left" onClick={step} disabled={won} />
            <ArrowBtn dir="down" onClick={step} disabled={won} />
            <ArrowBtn dir="right" onClick={step} disabled={won} />
          </div>

          {picks.length > 0 && !won && (
            <div className="text-center">
              <button
                type="button"
                onClick={() => onChange([])}
                className="text-sm font-semibold text-muted-foreground underline-offset-2 hover:underline"
              >
                {gameT(lang, "clear")}
              </button>
            </div>
          )}
        </div>
      </GameShell>
    </>
  );
}

function ArrowBtn({
  dir,
  onClick,
  disabled,
}: {
  dir: (typeof DIRS)[number];
  onClick: (dir: string) => void;
  disabled: boolean;
}) {
  return (
    <motion.button
      type="button"
      whileTap={{ scale: 0.88 }}
      onClick={() => onClick(dir)}
      disabled={disabled}
      aria-label={dir}
      className="grid size-14 place-items-center rounded-2xl border-2 border-border bg-card text-2xl shadow-sm transition-colors hover:border-primary/40 hover:bg-secondary/40 disabled:opacity-50"
    >
      {emj(dir)}
    </motion.button>
  );
}
