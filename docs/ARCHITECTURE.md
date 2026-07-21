# Architecture & Folder Structure

Lumina is organised by **feature** with a thin, swappable data layer. Core logic
(scoring, adaptive engine, analytics) is pure and framework-agnostic so it can be
unit-tested and reused on a server later.

## Folder structure

```
src/
├── app/                        # Next.js App Router
│   ├── layout.tsx              # Root layout · fonts · ThemeProvider
│   ├── globals.css             # Design tokens (palette, dark mode) + utilities
│   ├── page.tsx                # Landing page
│   ├── login/                  # Student login (React Hook Form)
│   ├── assessment/
│   │   ├── intro/              # Pre-assessment briefing + kids/teens mode
│   │   └── page.tsx            # Adaptive assessment runner (state machine)
│   ├── results/                # Student result dashboard (Suspense + charts)
│   └── teacher/
│       ├── layout.tsx          # Auth gate + shell (skips /teacher/login)
│       ├── login/              # Admin password gate
│       ├── page.tsx            # Dashboard overview + stats
│       ├── students/           # Roster: search / filter
│       ├── questions/          # Question bank CRUD + import/export
│       ├── results/            # Results list + [id] answer review & override
│       └── analytics/          # Charts: trends, hardest Qs, speed…
├── components/
│   ├── ui/                     # Reusable primitives (button, card, modal, …)
│   ├── assessment/             # Question renderers, media, celebration, dnd
│   ├── results/                # Charts + shared ResultProfile
│   ├── teacher/                # TeacherShell + QuestionEditor
│   ├── brand.tsx  theme-*.tsx  reveal.tsx  pwa-register.tsx
├── data/
│   └── questionBank.ts         # Seed questions (editable at runtime)
└── lib/
    ├── types.ts                # Domain types (JSON-serialisable)
    ├── store.ts                # Zustand + persist (the data layer)
    ├── adaptive.ts             # Difficulty engine + profile aggregation
    ├── scoring.ts              # Grading incl. keyword short-answer scoring
    ├── result.ts               # Builds the AssessmentResult profile
    ├── analytics.ts            # Teacher analytics computations
    ├── describe.ts             # Human-readable answer rendering
    ├── io.ts                   # JSON import/export helpers
    └── utils.ts                # cn(), shuffle, formatting, etc.
```

## Data flow

```
Student login ──► sessionStorage (active identity)
      │
      ▼
Assessment runner ──► adaptive.pickQuestion() ──► renderer ──► scoring.gradeAnswer()
      │                                                             │
      │              autosave every answer ◄── store.setProgress ◄──┘
      ▼
result.buildResult() ──► store.addResult() ──► /results & /teacher
```

## Key components

| Component | Responsibility |
| --- | --- |
| `app/assessment/page.tsx` | The runner: module sequencing, adaptivity, timer, autosave/resume, fullscreen, keyboard shortcuts, anti-refresh guard, celebration. |
| `components/assessment/renderers.tsx` | One renderer per question kind, dispatched by `QuestionRenderer`. `hasAnswer()` validates completeness. |
| `components/assessment/sortable-list.tsx` | dnd-kit reorderable list for ordering / arrange-code / block coding. |
| `components/results/result-profile.tsx` | Shared radar + bar + dimension bars + strengths/recs. Reused on the student result page **and** the teacher review page. |
| `components/teacher/question-editor.tsx` | Full visual editor for every question kind (choices, sequence, pairs, keywords, activity JSON, dimensions). |
| `lib/store.ts` | Single source of truth. Swap `persist` storage to migrate to a DB. |

## State & persistence

- **Zustand** with the `persist` middleware writes to `localStorage`
  (`adaptive-learning-store`).
- `hydrated` flag prevents SSR/CSR mismatch — pages show skeletons until true.
- **Autosave/Resume**: the in-progress `AssessmentProgress` snapshot is written
  after every answer; returning to `/assessment` offers to resume.

## Styling system

- Tokens in `globals.css` (`--primary #2563EB`, `--accent #22C55E`,
  `--background #F8FAFC`), consumed via Tailwind `hsl(var(--…))`.
- Dark mode via `next-themes` (`class` strategy).
- Motion via Framer Motion; respects reduced-motion through `whileInView` once.

## Accessibility

- Semantic landmarks, `aria-label`s on icon buttons, `role="progressbar"`,
  `role="dialog"` modals with Escape-to-close, keyboard-navigable dnd (dnd-kit
  keyboard sensor), visible focus rings, and high-contrast tokens.
