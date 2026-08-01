/**
 * "Follow the Instructions Lab" — domain types.
 *
 * An executive-function assessment disguised as 5 mini-games. Everything is
 * local state (no DB). Each mini-game emits one `GameRecord`; the scoring engine
 * turns the records into five skill scores (0–20 each, 100 total).
 */

export type LabLang = "en" | "id";

/** The analytics payload every mini-game reports back to the runner. */
export interface GameRecord {
  gameId: string;
  instruction: string;
  actions: string[];
  correct: boolean;
  responseTimeMs: number;
  extraActions: number;
  sequenceCorrect: boolean;
}

export type SkillKey =
  | "attention"
  | "sequencing"
  | "inhibitory"
  | "workingMemory"
  | "compliance";

export const SKILL_KEYS: SkillKey[] = [
  "attention",
  "sequencing",
  "inhibitory",
  "workingMemory",
  "compliance",
];

export type SkillScores = Record<SkillKey, number>;

export type BandKey = "excellent" | "good" | "developing" | "support";
