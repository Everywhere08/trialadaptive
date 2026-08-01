# Interactivity Rollout — living checklist

Tracks where the [playful motion system](./interactivity-system.md) has been
applied. `[x]` = done, `[ ]` = future polish.

## Global
- [x] `<PageTransition>` mounted in `src/app/layout.tsx` (route rise+fade)
- [x] `<SoundToggle>` in every nav; `sfx` pref rehydrated in `LanguageInit`
- [x] Global `prefers-reduced-motion` guard in `globals.css`
- [x] New tailwind keyframes (`jelly`, `pop-bounce`, `shine-sweep`, `confetti-fall`, `pulse-ring`, `float-x`)
- [x] `EmptyState` — float + pulse-ring + pop-in
- [x] `404` — Otto "oops" + magnetic "back home"

## Kid-facing
- [x] **Landing** (`app/page.tsx`) — TiltCard + Stagger character cards, glare, Magnetic CTAs, Otto wave on hero
- [x] **Login** (`app/login/page.tsx`) — Otto wave, form shake + "wrong" cue on invalid, "correct" cue on submit
- [x] **Intro** (`app/assessment/intro/page.tsx`) — Otto greeting, TiltCard + Stagger module cards, Magnetic start (kept the loved fan carousel)
- [x] **Assessment** (`app/assessment/page.tsx`) — always-kind answer feedback (laurel `<Burst>` + Otto cheer/oops + sound), persistent corner Otto, "win" cue on module complete
- [x] **Renderers** (`components/assessment/renderers.tsx`) — Short Answer live filling bar + focus glow; Matching pair-lock pop; Memory-sequence tapped-card pop-in
- [x] **Results** (`app/results/page.tsx`) — Otto cheer + laurel `<Burst>` on strong score, "win" cue on load

## Teacher dashboard
- [x] **Shared `StatCard`** — TiltCard + `<AnimatedNumber>` count-up + glare + icon spin
- [x] **Dashboard** (`app/teacher/page.tsx`) — Otto wave, Stagger stat cards + recent list, count-up KPIs
- [x] **Results list** (`app/teacher/results/page.tsx`) — Stagger + `layout` for animated sort re-order, hover lift
- [x] **Questions** (`app/teacher/questions/page.tsx`) — Stagger entrance + `AnimatePresence` scale-out on delete
- [x] **Teacher shell** (`components/teacher/teacher-shell.tsx`) — `layoutId` active-link pill, nav icon wiggle on hover, SoundToggle
- [ ] **Students** (`app/teacher/students/page.tsx`) — table already has hover; optional row-stagger later
- [ ] **Analytics** (`app/teacher/analytics/page.tsx`) — Recharts already draws in; optional `<AnimatedNumber>` on any summary KPIs + chart hover drill-down later
- [ ] **Result detail** (`app/teacher/results/[id]/page.tsx`) — optional `<Burst>` on save-comment + answer-card stagger

## Assets to generate (see `docs/image-prompts/`)
- [ ] `/public/mascot/otto.png` (unlocks Otto everywhere — currently emoji fallback)
- [ ] Optional: mood sheet, feedback reactions, achievement badges, empty-state scenes, loader, particle sprites, 404 scene, textures
