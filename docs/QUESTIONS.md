# Question Bank, Scoring & Content Guide

Everything content-related is data-driven. You can edit questions **visually** in
the Teacher dashboard (`/teacher/questions`) or **as JSON** via Import/Export. The
canonical seed lives in [`src/data/questionBank.ts`](../src/data/questionBank.ts).

## The `Question` JSON format

```jsonc
{
  "id": "ctx_read_1",                // unique string id
  "module": "context",              // "context" | "instructions" | "focus"
  "kind": "shortAnswer",            // see "Question kinds" below
  "difficulty": "medium",           // "easy" | "medium" | "hard" | "expert"
  "category": "Reading · Security",  // free text, shown as a badge
  "tags": ["reading", "inference"], // for search/filter
  "points": 10,
  "timeLimit": 120,                  // optional seconds; omit for untimed

  "prompt": "What is phishing?",     // newlines/code preserved

  // Optional stimulus shown above the question:
  "media": {
    "type": "reading",              // "youtube" | "image" | "reading"
    "src": "Phishing is a…",        // youtube ID | image URL | passage text
    "caption": "Read, then answer."
  },

  // --- kind-specific fields (only include what applies) ---
  "choices": ["A", "B", "C"],        // choice kinds
  "correct": 0,                       // index (or array of indices)
  "sequence": ["line1", "line2"],    // ordering/arrangeCode — CORRECT order
  "pairs": [{ "left": "L", "right": "R" }], // matching
  "idealAnswer": "…",                // shortAnswer
  "keywords": ["fraud", "steal"],   // shortAnswer scoring (primary)
  "altKeywords": ["fake", "email"], // shortAnswer scoring (half weight)
  "activity": {                       // memorySequence / visualSearch
    "variant": "sequence",
    "symbols": ["🔵", "🟢", "🟡"],
    "sequence": ["🔵", "🟡"],
    "gridSize": 25,
    "targets": [2, 9, 10]
  },

  "explanation": "Why the answer is what it is.",
  "hints": ["A nudge"],
  "dimensions": ["context", "reading", "critical"]  // which abilities it scores
}
```

### Question kinds

| Module | `kind` | Fields used |
| --- | --- | --- |
| context | `multipleChoice`, `trueFalse` | `choices`, `correct` |
| context | `shortAnswer` | `idealAnswer`, `keywords`, `altKeywords` |
| context | `ordering` | `sequence` (correct order) |
| context | `matching` | `pairs` |
| instructions | `chooseOutput`, `fixSyntax` | `choices`, `correct` |
| instructions | `arrangeCode`, `blockCoding` | `sequence` (correct order) |
| focus | `patternRecognition`, `oddOneOut` | `choices`, `correct` |
| focus | `memorySequence` | `activity.symbols`, `activity.sequence` |
| focus | `visualSearch` | `activity.symbols`, `activity.targets`, `gridSize` |

> **Kids vs Teens**: the Instructions module serves `blockCoding` in *kids* mode
> and all other instruction kinds in *teens* mode (chosen on the intro screen).

## Short-answer scoring (keyword rubric)

Implemented in [`src/lib/scoring.ts`](../src/lib/scoring.ts). The student answer is
normalised (lowercased, punctuation stripped) and matched against `keywords`.
Alternative keywords count at half weight to fill gaps.

| Coverage of keywords | Score |
| --- | --- |
| All | 100 |
| ≥ ⅔ | 80 |
| ≥ ⅓ | 60 |
| Any | 40 |
| None | 0 |

Teachers can **override any score** in the answer-review panel
(`/teacher/results/[id]`). Overrides take precedence everywhere (profile, analytics).

### How to edit scoring
- Add/remove `keywords` / `altKeywords` per question (visual editor → Short answer).
- To change the rubric thresholds, edit `scoreShortAnswer()` in `src/lib/scoring.ts`.
- To change other grading (e.g. partial credit for ordering), edit `gradeAnswer()`.

## How to add a video (Context module)

1. `/teacher/questions` → **New**.
2. Module = **Context**, Type = e.g. **Multiple choice**.
3. Media type = **YouTube ID**, paste the ID (the part after `v=` in the URL,
   e.g. `aircAruvnKk`). For MP4, host the file and use an **Image/URL**-style
   embed or extend `MediaStimulus` to render a `<video>` tag.
4. Write the question and choices. Save.

## How to add an article / reading

1. **New** question → Media type = **Reading passage**.
2. Paste the passage into `src/…` — line breaks become paragraphs.
3. Add comprehension questions (fact / inference / reasoning) that reference it.
   Reading time and word count can be shown by extending `MediaStimulus`.

## How to add questions in bulk (Import/Export)

- **Export**: `/teacher/questions` → **Export** downloads `lumina-questions.json`.
- **Import**: **Import** merges a JSON **array** of `Question` objects by `id`
  (existing ids are updated, new ones appended). Results can be exported from
  `/teacher/results` too.

## How to create a new activity type

1. Add the new `kind` to the `QuestionKind` union in `src/lib/types.ts`.
2. Add a grading branch in `gradeAnswer()` (`src/lib/scoring.ts`).
3. Build a renderer component and register it in the `QuestionRenderer` switch
   (`src/components/assessment/renderers.tsx`); update `hasAnswer()` for validity.
4. (Optional) expose it in the editor's `KIND_BY_MODULE` map
   (`src/components/teacher/question-editor.tsx`).

Because the runner is data-driven, **no changes to the assessment engine** are
needed — new activities plug in through these four touch points.
