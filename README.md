# Lumina — Adaptive Learning Assessment Platform

Lumina measures **how** students learn, not what they memorise. It runs a fully
adaptive assessment across three cognitive modules and turns the results into a
clear learning profile for both students and teachers.

> Premium, minimalist UI · fully responsive · dark mode · installable PWA ·
> **zero database required** · deploys free on Vercel.

![Stack](https://img.shields.io/badge/Next.js-15-black) ![TS](https://img.shields.io/badge/TypeScript-5-blue) ![Tailwind](https://img.shields.io/badge/TailwindCSS-3-38bdf8)

---

## ✨ What it measures

| Module | Ability | Activities |
| --- | --- | --- |
| **Context Understanding** | Comprehension of video / reading / images | MCQ, True/False, short answer (keyword scored), ordering, matching |
| **Following Instructions** | Interpreting step-by-step logic | Block coding (kids mode), choose-output / fix-syntax / arrange-code (teens mode) |
| **Focus & Critical Thinking** | Attention, working memory, reasoning | Pattern recognition, odd-one-out, memory sequence, visual search |

Every answer feeds a **cognitive profile** across 8 dimensions (context, instructions,
critical thinking, reading, visual, working memory, attention, problem solving),
an estimated **learning style**, strengths, growth areas, and teacher recommendations.

## 🧠 The adaptive engine

After each answer the platform adjusts the next question's difficulty:

- **> 85%** → step difficulty **up**
- **< 50%** → step difficulty **down**
- **otherwise** → hold

Questions are drawn at random from the bank at (or nearest to) the target
difficulty, never repeating within a session. See [`src/lib/adaptive.ts`](src/lib/adaptive.ts).

## 🚀 Quick start

```bash
# 1. Install
npm install

# 2. Configure (optional) — set the teacher password
cp .env.example .env.local        # then edit NEXT_PUBLIC_TEACHER_PASSWORD

# 3. Run
npm run dev                        # http://localhost:3000
```

- Student flow: **Landing → `/login` → intro → assessment → results**
- Teacher flow: **`/teacher/login`** (default password `admin123`) → dashboard

No database, API keys, or backend are needed — everything persists to
`localStorage` as JSON.

## 📦 Tech stack

Next.js 15 (App Router) · TypeScript · TailwindCSS · shadcn-style UI · Framer Motion ·
React Hook Form · Zustand (persisted) · dnd-kit · Recharts · Lucide · PWA.

## 🗂 Documentation

| Guide | Description |
| --- | --- |
| [docs/DEPLOYMENT.md](docs/DEPLOYMENT.md) | Deploy to Vercel (free) + GitHub setup |
| [docs/ARCHITECTURE.md](docs/ARCHITECTURE.md) | Folder structure & component overview |
| [docs/QUESTIONS.md](docs/QUESTIONS.md) | Question JSON format, scoring, adding videos/articles/questions, new activities, import/export |

## 🔌 Migrating to a real database

The entire data layer lives in [`src/lib/store.ts`](src/lib/store.ts) behind a
single Zustand store. The domain types in [`src/lib/types.ts`](src/lib/types.ts)
are plain JSON. To move to Supabase / Firebase, replace the `persist` storage
with async DB calls — **no UI code changes required**.

## 📜 Scripts

```bash
npm run dev     # start dev server
npm run build   # production build
npm run start   # serve the production build
npm run lint    # eslint
```

## License

MIT — free to use for education.
