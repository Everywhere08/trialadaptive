import { AnswerValue, Question } from "./types";

/** Optional translator; defaults to English fallbacks when omitted. */
type T = (key: string, vars?: Record<string, string | number>) => string;
const DEFAULT_T: T = (key, vars) => {
  const fallbacks: Record<string, string> = {
    "desc.skipped": "— (skipped)",
    "desc.selectedCells": `Selected cells: ${vars?.cells ?? ""}`,
    "desc.cells": `Cells: ${vars?.cells ?? ""}`,
    "desc.keywordScored": "(keyword-scored)",
  };
  return fallbacks[key] ?? key;
};

/** Compact human-readable summary of an instruction-minigame trace. */
function describeGameTrace(question: Question, trace: string[]): string {
  const cfg = question.game;
  if (!cfg || !Array.isArray(trace)) return String(trace ?? "");
  if (cfg.game === "stopGo") {
    const ok = trace.filter((t) => t === "ok").length;
    return `${ok}/${trace.length} rounds correct`;
  }
  return trace.join("  →  ");
}

/** The expected trace / rule for an instruction minigame. */
function describeGameTarget(question: Question): string {
  const cfg = question.game;
  if (!cfg) return "";
  if (cfg.game === "stopGo") return `${cfg.rounds.length}/${cfg.rounds.length} rounds correct`;
  return cfg.target.join("  →  ");
}

/** Human-readable rendering of a stored answer value. */
export function describeAnswer(
  question: Question,
  value: AnswerValue | undefined,
  t: T = DEFAULT_T,
): string {
  if (value === undefined || value === null || value === "")
    return t("desc.skipped");
  switch (question.kind) {
    case "shortAnswer":
      return String(value);
    case "matching": {
      const map = value as Record<string, string>;
      return Object.entries(map)
        .map(([l, r]) => `${l} → ${r}`)
        .join("; ");
    }
    case "ordering":
    case "arrangeCode":
    case "blockCoding":
    case "memorySequence":
      return (value as string[]).join("  →  ");
    case "instructionGame":
      return describeGameTrace(question, value as string[]);
    case "visualSearch":
    case "spotDifference":
      return t("desc.selectedCells", { cells: (value as number[]).join(", ") });
    default: {
      const idx = value as number;
      return question.choices?.[idx] ?? String(value);
    }
  }
}

/** Human-readable rendering of the correct/ideal answer. */
export function describeCorrect(question: Question, t: T = DEFAULT_T): string {
  switch (question.kind) {
    case "shortAnswer":
      return question.idealAnswer ?? t("desc.keywordScored");
    case "matching":
      return (question.pairs ?? [])
        .map((p) => `${p.left} → ${p.right}`)
        .join("; ");
    case "ordering":
    case "arrangeCode":
    case "blockCoding":
      return (question.sequence ?? []).join("  →  ");
    case "instructionGame":
      return describeGameTarget(question);
    case "memorySequence":
      return (question.activity?.sequence ?? []).join("  →  ");
    case "visualSearch":
    case "spotDifference":
      return t("desc.cells", {
        cells: (question.activity?.targets ?? []).join(", "),
      });
    default: {
      const c = question.correct;
      if (Array.isArray(c))
        return c.map((i) => question.choices?.[i]).join(", ");
      return question.choices?.[c as number] ?? String(c);
    }
  }
}
