import {
  AnswerValue,
  Question,
} from "./types";
import { normalize } from "./utils";

/**
 * Keyword-based short-answer scoring.
 *
 * Returns a 0..100 score based on how many primary/alternative keywords the
 * student's answer contains. Mirrors the rubric in the spec:
 *   100 all keywords · 80 most · 60 some · 40 minimal · 0 none
 */
export function scoreShortAnswer(answer: string, question: Question): number {
  const keywords = (question.keywords ?? []).map(normalize).filter(Boolean);
  const alt = (question.altKeywords ?? []).map(normalize).filter(Boolean);
  if (keywords.length === 0) {
    // No rubric configured — give benefit of the doubt for any real attempt.
    return answer.trim().length > 8 ? 60 : 0;
  }
  const text = normalize(answer);
  if (!text) return 0;

  const hit = (kw: string) => text.includes(kw);
  const primaryHits = keywords.filter(hit).length;
  const altHits = alt.filter(hit).length;

  // Alternative keywords can substitute for missing primaries at half weight.
  const effective = Math.min(
    keywords.length,
    primaryHits + Math.min(altHits, keywords.length - primaryHits) * 0.5,
  );
  const ratio = effective / keywords.length;

  if (ratio >= 0.99) return 100;
  if (ratio >= 0.66) return 80;
  if (ratio >= 0.33) return 60;
  if (ratio > 0) return 40;
  return 0;
}

/** Score an ordered sequence by longest correct-adjacency ratio. */
function scoreOrdering(value: string[], correct: string[]): number {
  if (!value?.length) return 0;
  let correctPositions = 0;
  correct.forEach((item, i) => {
    if (value[i] === item) correctPositions += 1;
  });
  return Math.round((correctPositions / correct.length) * 100);
}

const clampScore = (n: number) => Math.max(0, Math.min(100, Math.round(n)));

/**
 * Score an instruction-following minigame from its action trace.
 *   simonCommands / followMap — ordered match vs the target sequence.
 *   buildOrder — ordered match, minus a heavy penalty for each forbidden add.
 *   stopGo — the trace is one "ok"/"err" token per round; score = ok ratio.
 */
function scoreInstructionGame(
  question: Question,
  value: AnswerValue,
): { score: number; correct: boolean } {
  const cfg = question.game;
  const trace = (Array.isArray(value) ? value : []) as string[];
  if (!cfg) return { score: 0, correct: false };

  switch (cfg.game) {
    case "simonCommands":
    case "followMap": {
      const score = scoreOrdering(trace, cfg.target);
      return { score, correct: score >= 80 };
    }
    case "buildOrder": {
      const forbidden = cfg.forbidden ?? [];
      const clean = trace.filter((t) => !forbidden.includes(t));
      const bad = trace.length - clean.length;
      const score = clampScore(scoreOrdering(clean, cfg.target) - bad * 25);
      return { score, correct: score >= 80 };
    }
    case "stopGo": {
      if (!trace.length) return { score: 0, correct: false };
      const ok = trace.filter((t) => t === "ok").length;
      const score = clampScore((ok / trace.length) * 100);
      return { score, correct: score >= 80 };
    }
    default:
      return { score: 0, correct: false };
  }
}

function arraysEqualAsSets(a: number[], b: number[]) {
  if (a.length !== b.length) return false;
  const sa = [...a].sort();
  const sb = [...b].sort();
  return sa.every((v, i) => v === sb[i]);
}

/**
 * Central grader. Given a question and an answer value, returns a 0..100 score
 * and a boolean "correct" (>= 60 threshold, tunable per question type).
 */
export function gradeAnswer(
  question: Question,
  value: AnswerValue,
): { score: number; correct: boolean } {
  switch (question.kind) {
    case "shortAnswer": {
      const score = scoreShortAnswer(String(value ?? ""), question);
      return { score, correct: score >= 60 };
    }

    case "multipleChoice":
    case "trueFalse":
    case "chooseOutput":
    case "fixSyntax":
    case "oddOneOut":
    case "patternRecognition": {
      const correct = question.correct;
      if (Array.isArray(correct)) {
        const val = (Array.isArray(value) ? value : [value]) as number[];
        const ok = arraysEqualAsSets(val, correct);
        return { score: ok ? 100 : 0, correct: ok };
      }
      const ok = value === correct;
      return { score: ok ? 100 : 0, correct: ok };
    }

    case "ordering":
    case "arrangeCode":
    case "blockCoding": {
      const seq = question.sequence ?? [];
      const val = (Array.isArray(value) ? value : []) as string[];
      const score = scoreOrdering(val, seq);
      return { score, correct: score >= 80 };
    }

    case "instructionGame":
      return scoreInstructionGame(question, value);

    case "matching": {
      const pairs = question.pairs ?? [];
      const map = (value ?? {}) as Record<string, string>;
      if (pairs.length === 0) return { score: 0, correct: false };
      const hits = pairs.filter((p) => map[p.left] === p.right).length;
      const score = Math.round((hits / pairs.length) * 100);
      return { score, correct: score >= 80 };
    }

    case "memorySequence": {
      const target = question.activity?.sequence ?? [];
      const val = (Array.isArray(value) ? value : []) as string[];
      const score = scoreOrdering(val, target);
      return { score, correct: score >= 80 };
    }

    case "visualSearch":
    case "spotDifference": {
      const targets = question.activity?.targets ?? [];
      const val = (Array.isArray(value) ? value : [value]) as number[];
      const ok = arraysEqualAsSets(val, targets);
      // Partial credit for finding some targets.
      const hits = val.filter((v) => targets.includes(v)).length;
      const score = ok ? 100 : Math.round((hits / Math.max(targets.length, 1)) * 100);
      return { score, correct: ok };
    }

    default:
      return { score: 0, correct: false };
  }
}
