/**
 * Domain types for the Adaptive Learning Assessment Platform.
 *
 * The data model is intentionally flat and JSON-serialisable so the local
 * storage layer can be swapped for Supabase/Firebase without touching UI code.
 */

export type ModuleId = "context" | "instructions";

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
  | "instructionGame"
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

/**
 * Language overrides for a question. English lives in the base fields; other
 * languages provide overrides here. Fields left out fall back to the base.
 */
export interface QuestionTranslation {
  prompt?: string;
  category?: string;
  choices?: string[];
  sequence?: string[];
  idealAnswer?: string;
  keywords?: string[];
  altKeywords?: string[];
  explanation?: string;
  hints?: string[];
  mediaSrc?: string; // translated reading passage (type "reading") or image url
  mediaReading?: string; // translated passage below the image (image+reading type)
  mediaCaption?: string;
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
    type: "youtube" | "image" | "reading" | "image+reading";
    src: string; // youtube id, image url, or reading passage text
    caption?: string;
    reading?: string; // passage shown below the image (image+reading type only)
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
  /** Instruction-minigame config (kind === "instructionGame"). */
  game?: GameConfig;
  explanation?: string;
  hints?: string[];
  /** Which cognitive dimensions this question contributes to. */
  dimensions: Dimension[];
  /** Which mode(s) serve this question. Absent = served in both kids & teens. */
  modes?: ("kids" | "teens")[];
  /** Per-language text overrides (e.g. `id` for Bahasa Indonesia). */
  i18n?: Partial<Record<"id" | "en", QuestionTranslation>>;
}

/**
 * Config for an "instructionGame" question — a self-contained instruction-
 * following minigame. The `game` tag selects which minigame renders; every
 * game reports a `string[]` action trace that is graded centrally against the
 * config (see `scoreInstructionGame` in `scoring.ts`). Item *labels* are
 * resolved from stable keys via `gameT` (see `data/instructions-games.ts`), so
 * only these language-neutral keys live here.
 */
export type GameConfig =
  | {
      /** Simon-says command recall — watch a sequence, tap it back in order. */
      game: "simonCommands";
      /** Command keys offered as buttons in the input phase. */
      palette: string[];
      /** The sequence the commander displays. `simon:false` items are decoys. */
      show: { key: string; simon: boolean }[];
      /** Expected taps, in order (the `simon:true` items for the teen filter). */
      target: string[];
      /** Teens: only obey commands prefixed "Simon says". */
      simonSays?: boolean;
    }
  | {
      /** Recipe — tap ingredients into the pot in the exact order. */
      game: "buildOrder";
      /** Ingredient keys offered as buttons. */
      palette: string[];
      /** Exact ordered list of ingredients to add (repeats allowed). */
      target: string[];
      /** Ingredients that must NOT be added (teens). */
      forbidden?: string[];
    }
  | {
      /** Traffic light — apply the go/stop rule under time pressure. */
      game: "stopGo";
      /** Lights shown one at a time. */
      rounds: { light: "green" | "red" | "yellow" }[];
      /** How long (ms) each light stays before auto-advancing. */
      windowMs: number;
    }
  | {
      /** Follow the map — read worded directions, tap arrows to walk a token. */
      game: "followMap";
      cols: number;
      rows: number;
      /** Start / goal cell indices (row-major). */
      start: number;
      goal: number;
      /** Expected moves in order: e.g. ["up","up","right"]. */
      target: string[];
    };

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
