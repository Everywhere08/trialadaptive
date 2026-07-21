"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { motion } from "framer-motion";
import {
  Blocks,
  Clock,
  Eye,
  Gamepad2,
  Info,
  ListChecks,
  Maximize,
  Target,
} from "lucide-react";
import { Brand } from "@/components/brand";
import { ThemeToggle } from "@/components/theme-toggle";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

const rules = [
  { icon: Clock, text: "Around 15–20 minutes. There's no strict clock on most questions." },
  { icon: Target, text: "Questions get harder or easier based on how you do." },
  { icon: Info, text: "There are no wrong-answer penalties — just do your honest best." },
  { icon: Maximize, text: "We'll open fullscreen for fewer distractions (optional)." },
];

const mods = [
  { icon: Eye, title: "Context Understanding", desc: "Videos, readings & images." },
  { icon: ListChecks, title: "Following Instructions", desc: "Logic & code puzzles." },
  { icon: Target, title: "Focus & Thinking", desc: "Attention & memory games." },
];

export default function IntroPage() {
  const router = useRouter();
  const [name, setName] = useState<string>("");
  const [mode, setMode] = useState<"kids" | "teens">("teens");

  useEffect(() => {
    const raw = sessionStorage.getItem("lumina-active-student");
    if (!raw) {
      router.replace("/login");
      return;
    }
    try {
      setName(JSON.parse(raw).name ?? "");
    } catch {
      router.replace("/login");
    }
  }, [router]);

  const start = () => {
    sessionStorage.setItem("lumina-mode", mode);
    router.push("/assessment");
  };

  return (
    <div className="relative min-h-dvh mesh-bg">
      <header className="border-b border-border/50 bg-background/70 backdrop-blur-xl">
        <div className="container flex h-16 items-center justify-between">
          <Brand />
          <ThemeToggle />
        </div>
      </header>

      <main className="container max-w-3xl py-12">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          <Badge variant="secondary" className="mb-4">
            Assessment introduction
          </Badge>
          <h1 className="text-3xl font-semibold tracking-tight sm:text-4xl">
            {name ? `Hi ${name.split(" ")[0]}, ` : ""}here&apos;s what to expect
          </h1>
          <p className="mt-3 text-muted-foreground">
            You&apos;ll move through three short modules. Each one measures a
            different way of thinking. Relax — this isn&apos;t an exam.
          </p>

          <div className="mt-8 grid gap-4 sm:grid-cols-3">
            {mods.map((m, i) => (
              <motion.div
                key={m.title}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.1 + i * 0.08 }}
              >
                <Card className="h-full p-5">
                  <span className="mb-3 grid size-10 place-items-center rounded-xl bg-secondary">
                    <m.icon className="size-5 text-primary" />
                  </span>
                  <h3 className="font-semibold">{m.title}</h3>
                  <p className="mt-1 text-sm text-muted-foreground">{m.desc}</p>
                </Card>
              </motion.div>
            ))}
          </div>

          <Card className="mt-8 p-6">
            <h2 className="font-semibold">Good to know</h2>
            <ul className="mt-4 space-y-3">
              {rules.map((r) => (
                <li key={r.text} className="flex items-start gap-3 text-sm">
                  <span className="mt-0.5 grid size-7 shrink-0 place-items-center rounded-lg bg-secondary">
                    <r.icon className="size-4 text-primary" />
                  </span>
                  <span className="text-muted-foreground">{r.text}</span>
                </li>
              ))}
            </ul>
          </Card>

          <Card className="mt-6 p-6">
            <h2 className="font-semibold">
              Instructions module — pick your style
            </h2>
            <p className="mt-1 text-sm text-muted-foreground">
              For the &ldquo;Following Instructions&rdquo; module, choose the
              format you&apos;re comfortable with.
            </p>
            <div className="mt-4 grid gap-3 sm:grid-cols-2">
              <button
                type="button"
                onClick={() => setMode("kids")}
                className={`flex items-start gap-3 rounded-xl border p-4 text-left transition-all ${
                  mode === "kids"
                    ? "border-primary bg-primary/5 ring-2 ring-primary/30"
                    : "border-border hover:bg-secondary/60"
                }`}
              >
                <Blocks className="size-5 text-primary" />
                <span>
                  <span className="block font-medium">Kids mode</span>
                  <span className="text-sm text-muted-foreground">
                    Drag-and-drop block coding.
                  </span>
                </span>
              </button>
              <button
                type="button"
                onClick={() => setMode("teens")}
                className={`flex items-start gap-3 rounded-xl border p-4 text-left transition-all ${
                  mode === "teens"
                    ? "border-primary bg-primary/5 ring-2 ring-primary/30"
                    : "border-border hover:bg-secondary/60"
                }`}
              >
                <Gamepad2 className="size-5 text-primary" />
                <span>
                  <span className="block font-medium">Teens mode</span>
                  <span className="text-sm text-muted-foreground">
                    Beginner JavaScript & Python puzzles.
                  </span>
                </span>
              </button>
            </div>
          </Card>

          <div className="mt-8 flex justify-end">
            <Button size="lg" onClick={start}>
              I&apos;m ready — begin
            </Button>
          </div>
        </motion.div>
      </main>
    </div>
  );
}
