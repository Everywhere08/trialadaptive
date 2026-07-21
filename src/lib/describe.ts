import { AnswerValue, Question } from "./types";

/** Human-readable rendering of a stored answer value. */
export function describeAnswer(
  question: Question,
  value: AnswerValue | undefined,
): string {
  if (value === undefined || value === null || value === "") return "— (skipped)";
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
    case "visualSearch":
    case "spotDifference":
      return `Selected cells: ${(value as number[]).join(", ")}`;
    default: {
      const idx = value as number;
      return question.choices?.[idx] ?? String(value);
    }
  }
}

/** Human-readable rendering of the correct/ideal answer. */
export function describeCorrect(question: Question): string {
  switch (question.kind) {
    case "shortAnswer":
      return question.idealAnswer ?? "(keyword-scored)";
    case "matching":
      return (question.pairs ?? [])
        .map((p) => `${p.left} → ${p.right}`)
        .join("; ");
    case "ordering":
    case "arrangeCode":
    case "blockCoding":
      return (question.sequence ?? []).join("  →  ");
    case "memorySequence":
      return (question.activity?.sequence ?? []).join("  →  ");
    case "visualSearch":
    case "spotDifference":
      return `Cells: ${(question.activity?.targets ?? []).join(", ")}`;
    default: {
      const c = question.correct;
      if (Array.isArray(c))
        return c.map((i) => question.choices?.[i]).join(", ");
      return question.choices?.[c as number] ?? String(c);
    }
  }
}
