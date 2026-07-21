import {
  AnswerRecord,
  Difficulty,
  DIFFICULTY_ORDER,
  Dimension,
  DimensionScores,
  ModuleId,
  Question,
} from "./types";
import { clamp } from "./utils";

/**
 * The adaptive engine.
 *
 * Given the score of the last answer, decide the difficulty of the next
 * question in the same module:
 *   score > 85%  → step up
 *   score < 50%  → step down
 *   otherwise    → hold
 */
export function nextDifficulty(current: Difficulty, lastScore: number): Difficulty {
  const idx = DIFFICULTY_ORDER.indexOf(current);
  if (lastScore > 85) return DIFFICULTY_ORDER[clamp(idx + 1, 0, 3)];
  if (lastScore < 50) return DIFFICULTY_ORDER[clamp(idx - 1, 0, 3)];
  return current;
}

/**
 * Pick the next question for a module at (or near) a target difficulty,
 * excluding already-served questions. Falls back to adjacent difficulties and
 * finally to any unseen question in the module.
 */
export function pickQuestion(
  bank: Question[],
  module: ModuleId,
  target: Difficulty,
  servedIds: string[],
  mode: "kids" | "teens",
): Question | null {
  const served = new Set(servedIds);
  const pool = bank.filter(
    (q) =>
      q.module === module &&
      !served.has(q.id) &&
      (module !== "instructions" ||
        (mode === "kids"
          ? q.kind === "blockCoding"
          : q.kind !== "blockCoding")),
  );
  if (pool.length === 0) return null;

  const targetIdx = DIFFICULTY_ORDER.indexOf(target);
  // Order difficulties by distance from the target.
  const byCloseness = [...DIFFICULTY_ORDER].sort(
    (a, b) =>
      Math.abs(DIFFICULTY_ORDER.indexOf(a) - targetIdx) -
      Math.abs(DIFFICULTY_ORDER.indexOf(b) - targetIdx),
  );

  for (const diff of byCloseness) {
    const candidates = pool.filter((q) => q.difficulty === diff);
    if (candidates.length > 0) {
      return candidates[Math.floor(Math.random() * candidates.length)];
    }
  }
  return pool[0];
}

const ZERO_DIMS: DimensionScores = {
  context: 0,
  instructions: 0,
  critical: 0,
  reading: 0,
  visual: 0,
  memory: 0,
  attention: 0,
  problemSolving: 0,
};

/** Aggregate per-dimension averages (0..100) from the answer log. */
export function computeDimensionScores(answers: AnswerRecord[]): DimensionScores {
  const totals: Record<Dimension, { sum: number; n: number }> = {
    context: { sum: 0, n: 0 },
    instructions: { sum: 0, n: 0 },
    critical: { sum: 0, n: 0 },
    reading: { sum: 0, n: 0 },
    visual: { sum: 0, n: 0 },
    memory: { sum: 0, n: 0 },
    attention: { sum: 0, n: 0 },
    problemSolving: { sum: 0, n: 0 },
  };

  for (const a of answers) {
    const score = a.manualScore ?? a.autoScore;
    for (const dim of a.dimensions) {
      totals[dim].sum += score;
      totals[dim].n += 1;
    }
  }

  const result = { ...ZERO_DIMS };
  (Object.keys(totals) as Dimension[]).forEach((dim) => {
    result[dim] = totals[dim].n
      ? Math.round(totals[dim].sum / totals[dim].n)
      : 0;
  });
  return result;
}

/** Per-module average score (0..100). */
export function computeModuleScores(
  answers: AnswerRecord[],
): Record<ModuleId, number> {
  const modules: ModuleId[] = ["context", "instructions", "focus"];
  const out = { context: 0, instructions: 0, focus: 0 } as Record<
    ModuleId,
    number
  >;
  for (const m of modules) {
    const rows = answers.filter((a) => a.module === m);
    if (!rows.length) continue;
    const sum = rows.reduce((acc, a) => acc + (a.manualScore ?? a.autoScore), 0);
    out[m] = Math.round(sum / rows.length);
  }
  return out;
}

/** Derive a learning-style label set from the dimension profile. */
export function deriveLearningStyles(dims: DimensionScores): string[] {
  const styles: { label: string; value: number }[] = [
    { label: "Visual", value: (dims.visual + dims.context) / 2 },
    { label: "Logical", value: (dims.critical + dims.problemSolving) / 2 },
    { label: "Interactive", value: (dims.instructions + dims.attention) / 2 },
    { label: "Verbal", value: (dims.reading + dims.context) / 2 },
    { label: "Reflective", value: (dims.memory + dims.critical) / 2 },
  ];
  return styles
    .sort((a, b) => b.value - a.value)
    .slice(0, 3)
    .map((s) => s.label);
}

const DIM_LABELS: Record<Dimension, string> = {
  context: "Context Understanding",
  instructions: "Following Instructions",
  critical: "Critical Thinking",
  reading: "Reading Comprehension",
  visual: "Visual Processing",
  memory: "Working Memory",
  attention: "Sustained Attention",
  problemSolving: "Problem Solving",
};

export function deriveStrengthsWeaknesses(dims: DimensionScores) {
  const entries = (Object.entries(dims) as [Dimension, number][])
    .filter(([, v]) => v > 0)
    .sort((a, b) => b[1] - a[1]);
  const strengths = entries.slice(0, 3).map(([k]) => DIM_LABELS[k]);
  const weaknesses = entries
    .slice(-3)
    .reverse()
    .filter(([, v]) => v < 75)
    .map(([k]) => DIM_LABELS[k]);
  return { strengths, weaknesses };
}

export function deriveRecommendations(dims: DimensionScores): string[] {
  const recs: string[] = [];
  if (dims.attention < 70)
    recs.push(
      "Introduce short, timed focus drills to build sustained attention gradually.",
    );
  if (dims.memory < 70)
    recs.push(
      "Use spaced-repetition and chunking exercises to strengthen working memory.",
    );
  if (dims.reading < 70)
    recs.push(
      "Pair readings with guided questions that move from fact to inference.",
    );
  if (dims.instructions < 70)
    recs.push(
      "Provide multi-step tasks with visual checklists before removing scaffolding.",
    );
  if (dims.critical < 70)
    recs.push(
      "Encourage 'explain your reasoning' prompts to deepen critical thinking.",
    );
  if (recs.length === 0)
    recs.push(
      "Strong, balanced profile — offer enrichment tasks and peer-teaching opportunities.",
    );
  return recs;
}
