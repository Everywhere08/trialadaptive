# Playful Motion System — Roman Adventures / Lumina

This is the shared "motion language" for the whole app. The goal: make **every**
surface feel as alive and delightful as the GSAP **card fan carousel**
(`src/components/ui/card-fan-carousel.tsx`) — springy, elastic, tactile — without
scattering one-off animation code everywhere.

**Golden rule:** reach for these primitives instead of hand-writing `transition`
objects. They all share one spring personality and they all degrade gracefully
when a user prefers reduced motion.

---

## Tokens — `src/lib/motion.ts`

| Export | What it is |
| --- | --- |
| `springPop` | Quick snappy pop — entrances & taps |
| `springSoft` | Soft settle — hover lifts, layout shifts |
| `springBouncy` | Extra bounce (the `back.out` feel) — celebratory reactions |
| `springLazy` | Gentle, slow — idle/atmospheric motion |
| `springSoftOptions` / `springPopOptions` | Plain configs for `useSpring()` (which needs `SpringOptions`, not a full `Transition`) |
| `easeOutExpo`, `easeBackOut` | Cubic-bezier curves matching the carousel eases |
| `staggerParent`, `staggerChild`, `staggerChildCalm` | Variants powering `<Stagger>` |
| `useMotionOK()` | **The reduced-motion gate.** Returns `true` when playful motion is allowed. Every primitive calls this. |

## Primitives — `src/components/motion/*` (barrel: `@/components/motion`)

| Component | Use it for | Reduced-motion fallback |
| --- | --- | --- |
| `<Pop>` / `<PopIn>` | Spring scale-in entrance for a single element | plain fade |
| `<Stagger>` + `<StaggerItem>` | Cascading list/grid entrance (once, on scroll into view) | plain fade, no movement |
| `<TiltCard>` | Pointer-tracked 3D tilt + lift + glare on any card | renders a plain container |
| `<AnimatedNumber>` | Count-up for any stat/score/KPI | shows final value immediately |
| `<Magnetic>` | CTA/icon that pulls toward the cursor | passes through (no transform) |
| `<Burst>` | One-shot themed particle burst on a success moment | renders nothing |
| `<Tappable>` | Hover-lift + squash ("jelly") + optional sound cue wrapper | plain span (sound still fires) |
| `<PageTransition>` | Route-change rise+fade (mounted once in root layout) | passes children through |

### Usage snippets

```tsx
import { Stagger, StaggerItem, TiltCard, Magnetic, AnimatedNumber, Burst } from "@/components/motion";

// Cascading, tilting card grid
<Stagger className="grid gap-4 sm:grid-cols-3">
  {items.map((it) => (
    <StaggerItem key={it.id}>
      <TiltCard className="group">
        <div className="glare-sweep rounded-2xl …">…</div>
      </TiltCard>
    </StaggerItem>
  ))}
</Stagger>

// Count-up stat
<AnimatedNumber value={87} suffix="%" />

// Magnetic CTA
<Magnetic strength={18}><Button>Start</Button></Magnetic>

// Reward burst — bump `trigger` (a counter) to fire
const [reward, setReward] = useState(0);
<div className="relative">
  <Burst trigger={reward} variant="laurel" />
  <Button onClick={() => setReward((n) => n + 1)}>Submit</Button>
</div>
```

> `<Magnetic>` forces `inline-block`; don't use it to wrap a full-width block
> button (use `whileHover`/`whileTap` inline there instead).

---

## The mascot — `src/components/mascot.tsx`

**Otto**, Minerva's owl in a legionnaire helmet, is the app's guide. He reacts
contextually:

```tsx
<Mascot mood="idle | happy | think | cheer | oops | wave" size={96} say="Awesome!" />
```

- **Art:** `/mascot/otto.png` (see `docs/image-prompts/mascot-otto.prompt.md`).
  Until that file exists Otto falls back to an owl emoji, so nothing looks broken.
- **Mood is expressed through motion**, so a single base image is enough. Mood-
  specific art (an expression sheet) is an optional future upgrade
  (`mascot-otto-moods.prompt.md`).
- Where he lives: landing hero (wave), login (wave), intro greeting (happy),
  assessment corner (thinks during a question, cheers/oops on answer), results
  (cheer on a strong score), teacher dashboard (wave), 404 (oops).

## Sound cues — `src/lib/sfx.ts` + `<SoundToggle>`

Zero-asset WebAudio blips synthesized on the fly (`playCue("tap" | "pop" |
"correct" | "wrong" | "win")`). **Off by default** (polite, and browsers block
autoplay); users flip it on with the `<SoundToggle>` pill in every nav. `playCue`
is safe to call anywhere — it no-ops when disabled or on the server. The on/off
pref is persisted (`lumina-sfx`) and rehydrated in `LanguageInit`.

---

## Reduced-motion policy

Max-playful is the default, but we never force it:
1. Every JS primitive branches on `useMotionOK()` / `useReducedMotion()`.
2. `globals.css` has a global `@media (prefers-reduced-motion: reduce)` guard that
   neutralizes CSS keyframe animations and hover flourishes too.
3. Sound is opt-in regardless.

**When adding a new interaction:** build it from the primitives above, or if you
need something bespoke, gate it on `useMotionOK()` and provide a calm fallback.
Add any new tailwind keyframes to `tailwind.config.ts` (existing playful ones:
`jelly`, `pop-bounce`, `shine-sweep`, `confetti-fall`, `pulse-ring`, `float-x`,
plus the originals `pop-in`, `wiggle`, `tada`, `float`, `pillar-rise`, `flicker`).

CSS helpers in `globals.css`: `.glare-sweep` (hover glare, pair with `group`),
`.tap-jelly` (squash on `:active`), `.hover-pop`, `.card-sticker`.
