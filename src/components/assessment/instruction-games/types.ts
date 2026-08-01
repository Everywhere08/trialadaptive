import { AnswerValue, Question } from "@/lib/types";
import { Language } from "@/lib/i18n";

/**
 * Props every instruction-minigame receives. Mirrors the assessment
 * `RendererProps` but adds the resolved `lang` (games render their own
 * bilingual chrome via `gameT`). A game reports its result by calling
 * `onChange` with a `string[]` action trace, which is graded centrally.
 */
export interface GameProps {
  question: Question;
  value: AnswerValue | undefined;
  onChange: (v: AnswerValue) => void;
  reportMeta?: (m: { misclicks?: number; retries?: number }) => void;
  lang: Language;
}
