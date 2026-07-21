import {
  computeDimensionScores,
  computeModuleScores,
  deriveLearningStyles,
  deriveRecommendations,
  deriveStrengthsWeaknesses,
} from "./adaptive";
import { AnswerRecord, AssessmentResult, Student } from "./types";
import { uid } from "./utils";

/** Assemble a full result profile from the raw answer log. */
export function buildResult(
  student: Student,
  answers: AnswerRecord[],
  startedAt: string,
): AssessmentResult {
  const completedAt = new Date().toISOString();
  const durationSeconds = Math.max(
    0,
    Math.round(
      (new Date(completedAt).getTime() - new Date(startedAt).getTime()) / 1000,
    ),
  );

  const dimensionScores = computeDimensionScores(answers);
  const moduleScores = computeModuleScores(answers);
  const overallScore = answers.length
    ? Math.round(
        answers.reduce((a, r) => a + (r.manualScore ?? r.autoScore), 0) /
          answers.length,
      )
    : 0;

  const { strengths, weaknesses } = deriveStrengthsWeaknesses(dimensionScores);

  return {
    id: uid("res"),
    student,
    startedAt,
    completedAt,
    durationSeconds,
    answers,
    moduleScores,
    dimensionScores,
    overallScore,
    learningStyles: deriveLearningStyles(dimensionScores),
    strengths,
    weaknesses,
    recommendations: deriveRecommendations(dimensionScores),
  };
}
