/**
 * Domain types for the Adaptive Learning Assessment Platform.
 *
 * The data model is intentionally flat and JSON-serialisable so the local
 * storage layer can be swapped for Supabase/Firebase without touching UI code.
 */

export type ModuleId = "context" | "instructions" | "focus";

export type Difficulty = "easy" | "medium" | "hard" | "expert";

export const DIFFICULTY_ORDER: Difficulty[] = ["easy", "medium", "hard", "expert"];

/** The measurable cognitive dimensions surfaced in the result profile. */
export type Dimension =
  | "context"
  | "instructions"
  | "critical"
  | "reading"
  | "visual"
  | "memory"
  | "attention"
  | "problemSolving";

export type QuestionKind =
  // Context module
  | "multipleChoice"
  | "trueFalse"
  | "shortAnswer"
  | "ordering"
  | "matching"
  // Instructions module
  | "chooseOutput"
  | "fixSyntax"
  | "arrangeCode"
  | "blockCoding"
  // Focus module
  | "patternRecognition"
  | "memorySequence"
  | "visualSearch"
  | "spotDifference"
  | "oddOneOut";

export interface MatchingPair {
  left: string;
  right: string;
}

export interface Question {
  id: string;
  module: ModuleId;
  kind: QuestionKind;
  difficulty: Difficulty;
  category: string;
  tags: string[];
  points: number;
  timeLimit?: number; // seconds; undefined = untimed
  prompt: string;
  /** Optional media / stimulus. */
  media?: {
    type: "youtube" | "image" | "reading";
    src: string; // youtube id, image url, or reading passage html/text
    caption?: string;
  };
  /** Choices for MC / trueFalse / chooseOutput / oddOneOut. */
  choices?: string[];
  /** Index (or indices) of the correct choice(s). */
  correct?: number | number[];
  /** Items to be ordered (arrangeCode / ordering). Stored in CORRECT order. */
  sequence?: string[];
  /** Matching pairs. */
  pairs?: MatchingPair[];
  /** Short-answer auto-scoring metadata. */
  idealAnswer?: string;
  keywords?: string[];
  altKeywords?: string[];
  /** Focus-activity payloads (grid, symbols, etc.). */
  activity?: FocusActivity;
  explanation?: string;
  hints?: string[];
  /** Which cognitive dimensions this question contributes to. */
  dimensions: Dimension[];
}

/** Structured payload for interactive focus activities. */
export interface FocusActivity {
  variant:
    | "sequence" // remember then reproduce
    | "grid" // find the target cell(s)
    | "symbols"; // pick the odd/next symbol
  gridSize?: number;
  targets?: number[]; // indices considered "correct"
  symbols?: string[];
  sequence?: string[]; // for memory reproduction
  answerCount?: number;
}

export type AnswerValue =
  | number
  | number[]
  | string
  | string[]
  | Record<string, string>;

export interface AnswerRecord {
  questionId: string;
  module: ModuleId;
  kind: QuestionKind;
  difficulty: Difficulty;
  value: AnswerValue;
  autoScore: number; // 0..100 percentage of the question earned
  manualScore?: number | null; // teacher override, 0..100
  correct: boolean;
  timeSpent: number; // seconds
  retries: number;
  misclicks: number;
  dimensions: Dimension[];
  points: number;
}

export interface Student {
  id: string;
  name: string;
  studentId: string;
  className: string;
  createdAt: string;
}

export interface DimensionScores {
  context: number;
  instructions: number;
  critical: number;
  reading: number;
  visual: number;
  memory: number;
  attention: number;
  problemSolving: number;
}

export interface AssessmentResult {
  id: string;
  student: Student;
  startedAt: string;
  completedAt: string;
  durationSeconds: number;
  answers: AnswerRecord[];
  moduleScores: Record<ModuleId, number>;
  dimensionScores: DimensionScores;
  overallScore: number;
  learningStyles: string[];
  strengths: string[];
  weaknesses: string[];
  recommendations: string[];
  teacherComment?: string;
}

/** In-progress assessment snapshot used for autosave / resume. */
export interface AssessmentProgress {
  student: Student;
  startedAt: string;
  currentModuleIndex: number;
  currentQuestionIndex: number;
  answers: AnswerRecord[];
  difficultyByModule: Record<ModuleId, Difficulty>;
  servedQuestionIds: string[];
  mode: "kids" | "teens";
}

export const MODULE_META: Record<
  ModuleId,
  { title: string; short: string; description: string }
> = {
  context: {
    title: "Context Understanding",
    short: "Context",
    description:
      "How well you absorb information from videos, readings, and images.",
  },
  instructions: {
    title: "Following Instructions",
    short: "Instructions",
    description:
      "How accurately you interpret and execute step-by-step logic.",
  },
  focus: {
    title: "Focus & Critical Thinking",
    short: "Focus",
    description:
      "Your attention, working memory, and pattern reasoning under load.",
  },
};

export const DIMENSION_LABELS: Record<Dimension, string> = {
  context: "Context",
  instructions: "Instructions",
  critical: "Critical Thinking",
  reading: "Reading",
  visual: "Visual",
  memory: "Working Memory",
  attention: "Attention",
  problemSolving: "Problem Solving",
};
