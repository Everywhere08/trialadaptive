import Link from "next/link";
import {
  ArrowRight,
  Brain,
  Clock,
  Eye,
  ListChecks,
  ShieldCheck,
  Sparkles,
  Target,
} from "lucide-react";
import { Brand } from "@/components/brand";
import { ThemeToggle } from "@/components/theme-toggle";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { PwaRegister } from "@/components/pwa-register";
import { Reveal } from "@/components/reveal";

const modules = [
  {
    icon: Eye,
    title: "Context Understanding",
    body: "How well you absorb meaning from videos, readings, and images — not just recall.",
    tint: "from-blue-500/10 to-blue-500/0",
  },
  {
    icon: ListChecks,
    title: "Following Instructions",
    body: "Turn logic into action with visual block coding or beginner-friendly code puzzles.",
    tint: "from-emerald-500/10 to-emerald-500/0",
  },
  {
    icon: Target,
    title: "Focus & Critical Thinking",
    body: "Attention, working memory, and pattern reasoning measured through interactive play.",
    tint: "from-violet-500/10 to-violet-500/0",
  },
];

const steps = [
  { n: "01", t: "Sign in", d: "Just your name, ID, and class. No password." },
  { n: "02", t: "Play through 3 modules", d: "Questions adapt to how you do." },
  { n: "03", t: "Get your learning profile", d: "Strengths, style, and next steps." },
];

export default function LandingPage() {
  return (
    <div className="relative min-h-dvh overflow-hidden mesh-bg">
      <PwaRegister />

      {/* Nav */}
      <header className="sticky top-0 z-40 border-b border-border/50 bg-background/70 backdrop-blur-xl">
        <div className="container flex h-16 items-center justify-between">
          <Brand />
          <nav className="flex items-center gap-2">
            <Link href="/teacher/login">
              <Button variant="ghost" size="sm">
                Teacher
              </Button>
            </Link>
            <ThemeToggle />
            <Link href="/login" className="hidden sm:block">
              <Button size="sm">Start</Button>
            </Link>
          </nav>
        </div>
      </header>

      {/* Hero */}
      <section className="container relative pt-16 pb-24 sm:pt-24">
        <Reveal>
          <Badge variant="secondary" className="mb-6 gap-1.5 py-1.5 pl-1.5 pr-3">
            <span className="grid size-5 place-items-center rounded-full bg-accent/20">
              <Sparkles className="size-3 text-accent" />
            </span>
            Adaptive · measures how you learn
          </Badge>
        </Reveal>

        <Reveal delay={0.05}>
          <h1 className="max-w-4xl text-balance text-4xl font-semibold leading-[1.05] tracking-tight sm:text-6xl">
            An assessment that understands{" "}
            <span className="text-gradient">how you think</span>, not just what
            you know.
          </h1>
        </Reveal>

        <Reveal delay={0.1}>
          <p className="mt-6 max-w-xl text-pretty text-lg text-muted-foreground">
            Lumina adapts every question to your performance, then turns it into
            a clear picture of your strengths, learning style, and where to grow
            next.
          </p>
        </Reveal>

        <Reveal delay={0.15}>
          <div className="mt-9 flex flex-wrap items-center gap-3">
            <Link href="/login">
              <Button size="lg" className="group">
                Start assessment
                <ArrowRight className="transition-transform group-hover:translate-x-0.5" />
              </Button>
            </Link>
            <Link href="#how">
              <Button size="lg" variant="outline">
                How it works
              </Button>
            </Link>
          </div>
        </Reveal>

        <Reveal delay={0.2}>
          <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-2 text-sm text-muted-foreground">
            <span className="inline-flex items-center gap-1.5">
              <Clock className="size-4" /> ~15–20 minutes
            </span>
            <span className="inline-flex items-center gap-1.5">
              <Brain className="size-4" /> 3 adaptive modules
            </span>
            <span className="inline-flex items-center gap-1.5">
              <ShieldCheck className="size-4" /> No wrong-answer pressure
            </span>
          </div>
        </Reveal>
      </section>

      {/* What is adaptive learning */}
      <section id="how" className="container pb-24">
        <div className="grid gap-6 md:grid-cols-3">
          {modules.map((m, i) => (
            <Reveal key={m.title} delay={i * 0.08}>
              <div className="group relative h-full overflow-hidden rounded-2xl border border-border bg-card p-6 shadow-sm transition-all hover:-translate-y-1 hover:shadow-xl">
                <div
                  className={`absolute inset-0 bg-gradient-to-b ${m.tint} opacity-0 transition-opacity group-hover:opacity-100`}
                />
                <div className="relative">
                  <span className="mb-4 grid size-11 place-items-center rounded-xl bg-secondary">
                    <m.icon className="size-5 text-primary" />
                  </span>
                  <h3 className="text-lg font-semibold">{m.title}</h3>
                  <p className="mt-2 text-sm text-muted-foreground">{m.body}</p>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      {/* Steps */}
      <section className="container pb-24">
        <Reveal>
          <div className="mb-10 max-w-2xl">
            <h2 className="text-3xl font-semibold tracking-tight">
              Three simple steps
            </h2>
            <p className="mt-3 text-muted-foreground">
              No studying required. Just be yourself — the platform does the
              measuring.
            </p>
          </div>
        </Reveal>
        <div className="grid gap-6 md:grid-cols-3">
          {steps.map((s, i) => (
            <Reveal key={s.n} delay={i * 0.08}>
              <div className="flex h-full flex-col rounded-2xl border border-border bg-card/60 p-6">
                <span className="text-sm font-semibold text-primary">{s.n}</span>
                <h3 className="mt-3 text-lg font-semibold">{s.t}</h3>
                <p className="mt-1.5 text-sm text-muted-foreground">{s.d}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="container pb-24">
        <Reveal>
          <div className="relative overflow-hidden rounded-3xl border border-border bg-gradient-to-br from-primary to-accent p-10 text-center text-white sm:p-16">
            <div className="absolute inset-0 opacity-20 [background-image:radial-gradient(circle_at_30%_20%,white,transparent_40%)]" />
            <div className="relative">
              <h2 className="text-3xl font-semibold tracking-tight sm:text-4xl">
                Ready to discover how you learn?
              </h2>
              <p className="mx-auto mt-3 max-w-md text-white/85">
                It only takes a few minutes and there are no wrong answers.
              </p>
              <Link href="/login" className="mt-8 inline-block">
                <Button
                  size="lg"
                  className="bg-white text-primary hover:bg-white/90"
                >
                  Begin now
                  <ArrowRight />
                </Button>
              </Link>
            </div>
          </div>
        </Reveal>
      </section>

      <footer className="border-t border-border/50">
        <div className="container flex flex-col items-center justify-between gap-4 py-8 sm:flex-row">
          <Brand />
          <p className="text-sm text-muted-foreground">
            Built for learners · Deployable free on Vercel
          </p>
        </div>
      </footer>
    </div>
  );
}
