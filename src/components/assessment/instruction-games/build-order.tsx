"use client";

import { useEffect, useRef } from "react";
import { motion } from "framer-motion";
import { emj, gameT } from "@/data/instructions-games";
import { playCue } from "@/lib/sfx";
import { GameShell } from "@/components/games/game-shell";
import { Confetti } from "@/components/games/confetti";
import { GameProps } from "./types";

/**
 * Build the Order — a recipe lists the exact foods to add, in order. The child
 * taps ingredients into the pot. Teens variant adds a "do NOT add" ingredient
 * that must be avoided (adding it is penalised in scoring).
 */
export function BuildOrder({ question, value, onChange, lang }: GameProps) {
  const cfg = question.game;
  const picks = Array.isArray(value) ? (value as string[]) : [];
  const wonRef = useRef(false);

  const target = cfg?.game === "buildOrder" ? cfg.target : [];
  const palette = cfg?.game === "buildOrder" ? cfg.palette : [];
  const forbidden = cfg?.game === "buildOrder" ? (cfg.forbidden ?? []) : [];

  const won =
    picks.length === target.length &&
    picks.every((p, i) => p === target[i]) &&
    !picks.some((p) => forbidden.includes(p));

  useEffect(() => {
    if (won && !wonRef.current) {
      wonRef.current = true;
      playCue("correct");
    }
  }, [won]);

  if (cfg?.game !== "buildOrder") return null;

  const tap = (key: string) => {
    if (won) return;
    onChange([...picks, key]);
    playCue(forbidden.includes(key) ? "wrong" : "pop");
  };

  return (
    <>
      {won && <Confetti />}
      <GameShell title={gameT(lang, "build.title")} instruction={gameT(lang, "build.banner")}>
        <div className="space-y-5">
          {/* Recipe card — rendered straight from config so it stays in sync */}
          <div className="rounded-2xl bg-amber-50 p-4">
            <p className="mb-2 text-xs font-black uppercase tracking-widest text-amber-500">
              {gameT(lang, "build.recipe")}
            </p>
            <ol className="flex flex-wrap gap-2">
              {target.map((key, i) => (
                <li
                  key={i}
                  className="flex items-center gap-1.5 rounded-full bg-white px-3 py-1.5 text-sm font-bold text-amber-900 shadow-sm"
                >
                  <span className="grid size-5 place-items-center rounded-full bg-amber-400 text-[11px] font-black text-white">
                    {i + 1}
                  </span>
                  <span className="text-lg">{emj(key)}</span>
                  {gameT(lang, `ing.${key}`)}
                </li>
              ))}
            </ol>
            {forbidden.length > 0 && (
              <p className="mt-3 flex flex-wrap items-center gap-1.5 text-sm font-bold text-rose-600">
                ❌ {gameT(lang, "build.avoid")}:
                {forbidden.map((key) => (
                  <span key={key} className="inline-flex items-center gap-1">
                    <span className="text-lg">{emj(key)}</span>
                    {gameT(lang, `ing.${key}`)}
                  </span>
                ))}
              </p>
            )}
          </div>

          {/* The pot */}
          <div>
            <p className="mb-2 text-xs font-semibold text-muted-foreground">
              🍲 {gameT(lang, "build.pot")}
            </p>
            <div className="flex min-h-[64px] flex-wrap items-center gap-2 rounded-2xl border-2 border-dashed border-border bg-secondary/40 p-3">
              {picks.length === 0 && (
                <span className="text-sm text-muted-foreground">
                  {gameT(lang, "build.empty")}
                </span>
              )}
              {picks.map((p, i) => (
                <motion.span
                  key={i}
                  initial={{ scale: 0, y: 8 }}
                  animate={{ scale: 1, y: 0 }}
                  transition={{ type: "spring", stiffness: 500, damping: 16 }}
                  className={`grid size-11 place-items-center rounded-xl text-2xl shadow-sm ${
                    forbidden.includes(p) ? "bg-rose-100 ring-2 ring-rose-300" : "bg-card"
                  }`}
                >
                  {emj(p)}
                </motion.span>
              ))}
            </div>
          </div>

          {/* Ingredient shelf */}
          <div className="grid grid-cols-3 gap-3 sm:grid-cols-5">
            {palette.map((key) => (
              <motion.button
                key={key}
                type="button"
                whileTap={{ scale: 0.9 }}
                whileHover={{ y: -3 }}
                onClick={() => tap(key)}
                disabled={won}
                className="flex flex-col items-center gap-1 rounded-2xl border-2 border-border bg-card p-3 shadow-sm transition-colors hover:border-primary/40 hover:bg-secondary/40 disabled:opacity-60"
              >
                <span className="text-3xl">{emj(key)}</span>
                <span className="text-[11px] font-bold text-foreground">
                  {gameT(lang, `ing.${key}`)}
                </span>
              </motion.button>
            ))}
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
