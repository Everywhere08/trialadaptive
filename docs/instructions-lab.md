# Follow the Instructions Lab

An **executive-function screening disguised as a game**, at the route
[`/instructions-lab`](../src/app/instructions-lab/page.tsx). Five short mini-games
measure whether a child (ages 5–12) can *follow written instructions* — not
whether they know math, spelling, or school facts. Everything is **local state**;
nothing is stored server-side.

> Built inside this existing Next.js 15 project, so it reuses the repo's
> `package.json`, `next.config.ts`, `tailwind.config.ts`, and the zero-asset sound
> cues in [`src/lib/sfx.ts`](../src/lib/sfx.ts) — no separate app or duplicate
> config. It ships to Vercel with the rest of the site.

## The five mini-games → five skills

| # | Game | File | Skill measured (0–20) |
| - | --- | --- | --- |
| 1 | **Tap Only One** — tap only the blue button | `components/games/tap-only-one.tsx` | Attention |
| 2 | **Two-Step** — tap the cat, then the rabbit (order matters) | `components/games/two-step.tsx` | Sequencing |
| 3 | **Ignore the Stars** — resist the moving stars, press CONTINUE | `components/games/ignore-stars.tsx` | Inhibitory control |
| 4 | **Memory + Instruction** — see 4 shapes for 3s, then pick 2 in order | `components/games/memory-instruction.tsx` | Working memory |
| 5 | **Read Carefully** — exact sequence `yellow → yellow → green → submit` | `components/games/read-carefully.tsx` | Multi-step compliance (flagship) |

Each game emits one `GameRecord`
(`{ gameId, instruction, actions, correct, responseTimeMs, extraActions, sequenceCorrect }`),
collected by the page and fed to the scoring engine. Total = **100**.

## Files

```
src/
├── app/instructions-lab/page.tsx        # runner: intro → 5 games → report + progress/lang
├── components/games/
│   ├── game-shell.tsx                    # shared card + instruction banner + shake
│   ├── confetti.tsx                      # one-shot confetti
│   ├── tap-only-one.tsx  two-step.tsx  ignore-stars.tsx
│   ├── memory-instruction.tsx  read-carefully.tsx
│   └── result-report.tsx                 # total, band, per-skill bars, raw analytics
├── lib/instructions-lab/
│   ├── types.ts                          # GameRecord, SkillScores, bands
│   └── scoring.ts                        # per-game → per-skill scoring + interpretation
└── data/instructions-lab.ts             # config (colors/animals/shapes/targets) + EN/ID strings
```

## Run locally

```bash
npm install
npm run dev
# open http://localhost:3000/instructions-lab
```

## Deploy to Vercel

The project is a standard Next.js 15 app, so no extra config is needed:

1. Push the repo to GitHub.
2. In Vercel → **New Project** → import the repo. Framework auto-detects as
   **Next.js**; keep the defaults (build `next build`, output handled by Vercel).
3. Deploy. The lab lives at `https://<your-app>.vercel.app/instructions-lab`.

Or from the CLI: `npx vercel` (preview) / `npx vercel --prod`.

## How to edit instructions & translations

All text lives in [`src/data/instructions-lab.ts`](../src/data/instructions-lab.ts)
under `LAB_STRINGS` (`en` and `id`). Change wording there — never hard-code
strings in components. Retrieve with `labT(lang, "key", { vars })`.

**Add a language:** add a new key to `LAB_STRINGS` (e.g. `ms`) with the same
string keys, then widen `LabLang` in `lib/instructions-lab/types.ts`.

⚠️ The instruction wording must stay in sync with the target config in the same
file (`G1_TARGET`, `G2_SEQUENCE`, `G4_SEQUENCE`, `G5_TARGET`). If you change a
target, update the matching instruction string.

## How to edit scoring weights

All scoring is in [`src/lib/instructions-lab/scoring.ts`](../src/lib/instructions-lab/scoring.ts).
Each game maps to one 0–20 skill; edit its function to reweight:

- `scoreAttention` / `scoreInhibitory` — `CAP − extraTaps × 4`.
- `scoreSequencing` / `scoreWorkingMemory` — 20 right order · 10 right items/wrong order · 0 else.
- `scoreCompliance` — exact sequence = 20; deviations penalised (red −8, wrong count −4, missing submit −6, wrong order −6).
- Bands: `interpret()` (≥90 excellent · ≥75 good · ≥50 developing · else support).

To make game 5 count for more than 20, scale its result in `computeSkillScores`
(and adjust the other caps so the total still normalises how you want).

## How to add a new mini-game

1. Create `components/games/<your-game>.tsx` accepting
   `{ lang: LabLang; onComplete: (r: GameRecord) => void }`. Reuse `<GameShell>`
   and `<Confetti>`; call `onComplete` with a `GameRecord` when finished.
2. Add its strings to `LAB_STRINGS` (both languages).
3. Register it in the `games` array in `app/instructions-lab/page.tsx`.
4. Add a scoring branch in `computeSkillScores` (and a `SkillKey` in
   `types.ts` if it measures a new skill), then a label `skill.<key>` in the data
   file so the report renders it.

## Educational constraint

Success depends only on **reading carefully, remembering the instruction,
following the correct order, and resisting distractions** — never on academic
knowledge. Feedback is always positive and non-shaming.
