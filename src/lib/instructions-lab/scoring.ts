import { G5_TARGET, G5_FORBIDDEN } from "@/data/instructions-lab";
import { BandKey, GameRecord, SkillScores } from "./types";

/**
 * ─────────────────────────────────────────────────────────────────────────
 *  Scoring engine for "Follow the Instructions Lab".
 * ─────────────────────────────────────────────────────────────────────────
 *  Each of the five mini-games maps 1:1 to one skill, worth 0–20 points:
 *
 *    game1 (Tap Only One)      → attention
 *    game2 (Two-Step)          → sequencing
 *    game3 (Ignore the Stars)  → inhibitory (self-control)
 *    game4 (Memory + Instr.)   → workingMemory
 *    game5 (Read Carefully)    → compliance   ← the flagship indicator
 *
 *  Total = 100. To reweight, change the per-game caps / penalties below.
 * ─────────────────────────────────────────────────────────────────────────
 */

const CAP = 20;

const clamp = (n: number, lo = 0, hi = CAP) => Math.max(lo, Math.min(hi, n));

/** game1 — correct first tap, penalised for extra taps afterwards. */
export function scoreAttention(r?: GameRecord): number {
  if (!r) return 0;
  if (!r.correct) return 0;
  return clamp(CAP - r.extraActions * 4);
}

/** game2 / game4 — full credit for right order, half for right items/wrong order. */
function scoreOrdered(r?: GameRecord): number {
  if (!r) return 0;
  if (r.sequenceCorrect) return CAP;
  if (r.correct) return CAP / 2; // right items, wrong order
  return 0;
}

export const scoreSequencing = scoreOrdered;
export const scoreWorkingMemory = scoreOrdered;

/** game3 — every star tap (an impulse the child failed to inhibit) costs points. */
export function scoreInhibitory(r?: GameRecord): number {
  if (!r) return 0;
  return clamp(CAP - r.extraActions * 4);
}

/**
 * game5 — the exact-sequence read-carefully task. Full marks only for
 * `yellow → yellow → green → submit`; otherwise penalise each deviation:
 * forbidden red press (-8), wrong yellow/green count (-4 each), missing submit
 * (-6), broken order (-6).
 */
export function scoreCompliance(actions: string[]): number {
  const exact =
    actions.length === G5_TARGET.length &&
    actions.every((a, i) => a === G5_TARGET[i]);
  if (exact) return CAP;

  let score = CAP;
  const count = (k: string) => actions.filter((a) => a === k).length;

  score -= count(G5_FORBIDDEN) * 8;
  score -= Math.abs(count("yellow") - 2) * 4;
  score -= Math.abs(count("green") - 1) * 4;
  if (!actions.includes("submit")) score -= 6;

  // Order check ignores forbidden presses (already penalised above).
  const filtered = actions.filter((a) => a !== G5_FORBIDDEN);
  const orderOk = filtered.join(",") === G5_TARGET.join(",");
  if (!orderOk) score -= 6;

  return clamp(score);
}

export function computeSkillScores(
  byGame: Record<string, GameRecord | undefined>,
): SkillScores {
  return {
    attention: scoreAttention(byGame.game1),
    sequencing: scoreSequencing(byGame.game2),
    inhibitory: scoreInhibitory(byGame.game3),
    workingMemory: scoreWorkingMemory(byGame.game4),
    compliance: byGame.game5 ? scoreCompliance(byGame.game5.actions) : 0,
  };
}

export function totalScore(s: SkillScores): number {
  return Math.round(
    s.attention + s.sequencing + s.inhibitory + s.workingMemory + s.compliance,
  );
}

/** Interpretation band for a 0–100 total. */
export function interpret(total: number): BandKey {
  if (total >= 90) return "excellent";
  if (total >= 75) return "good";
  if (total >= 50) return "developing";
  return "support";
}

export const BAND_COLOR: Record<BandKey, string> = {
  excellent: "#22c55e",
  good: "#3b82f6",
  developing: "#f97316",
  support: "#a855f7",
};
