"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowRight,
  Maximize,
  Minimize,
  Hourglass,
  X,
} from "lucide-react";
import {
  AnswerRecord,
  AnswerValue,
  Difficulty,
  ModuleId,
  Question,
  Student,
} from "@/lib/types";
import { nextDifficulty, pickQuestion } from "@/lib/adaptive";
import { gradeAnswer } from "@/lib/scoring";
import { buildResult } from "@/lib/result";
import { usePlatformStore } from "@/lib/store";
import { useT, useLang, localizeQuestion } from "@/lib/i18n";
import { cn, formatDuration, uid } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { Badge } from "@/components/ui/badge";
import { Brand } from "@/components/brand";
import { ThemeToggle } from "@/components/theme-toggle";
import { LanguageToggle } from "@/components/language-toggle";
import { QuestionRenderer, hasAnswer } from "@/components/assessment/renderers";
import { MediaStimulus } from "@/components/assessment/media-stimulus";
import { Celebration } from "@/components/assessment/celebration";
import { Modal } from "@/components/ui/modal";
import { Burst } from "@/components/motion";
import { Mascot, type MascotMood } from "@/components/mascot";
import { playCue } from "@/lib/sfx";

const MODULE_ORDER: ModuleId[] = ["context", "instructions"];
const PER_MODULE = 4;
/** Cap on Context questions served, even though it plays in authored order. */
const CONTEXT_LIMIT = 5;
const START_DIFFICULTY: Difficulty = "medium";

/**
 * Modules that play their questions in a fixed, authored order (no adaptive
 * shuffle). The Context module is a guided warm-up — story → video → reading —
 * and always runs in the same sequence, serving every question it contains.
 */
const ORDERED_MODULES: ModuleId[] = ["context"];

/** A friendly mascot per module so kids always know which "game" they're in.
 *  Value starting with "/" is treated as an image path; otherwise emoji. */
const MODULE_MASCOT: Record<ModuleId, string> = {
  context: "/coliseum.png",
  instructions: "📜",
};

/** Cheerful little cheer-lines shuffled onto each question card. */
const CHEERS = ["🦅", "🌿", "⚡", "🏺", "⚔️", "🏛️"];

export default function AssessmentPage() {
  const router = useRouter();
  const { t } = useT();
  const lang = useLang();
  const questions = usePlatformStore((s) => s.questions);
  const hydrated = usePlatformStore((s) => s.hydrated);
  const progress = usePlatformStore((s) => s.progress);
  const setProgress = usePlatformStore((s) => s.setProgress);
  const addResult = usePlatformStore((s) => s.addResult);
  const upsertStudent = usePlatformStore((s) => s.upsertStudent);

  const [student, setStudent] = useState<Student | null>(null);
  const [mode, setMode] = useState<"kids" | "teens">("teens");
  const [ready, setReady] = useState(false);
  const [showResume, setShowResume] = useState(false);

  const [moduleIndex, setModuleIndex] = useState(0);
  const [answers, setAnswers] = useState<AnswerRecord[]>([]);
  const [difficulties, setDifficulties] = useState<Record<ModuleId, Difficulty>>({
    context: START_DIFFICULTY,
    instructions: START_DIFFICULTY,
  });
  const [current, setCurrent] = useState<Question | null>(null);
  const [value, setValue] = useState<AnswerValue | undefined>(undefined);
  const [meta, setMeta] = useState<{ misclicks: number; retries: number }>({
    misclicks: 0,
    retries: 0,
  });
  const [phase, setPhase] = useState<"question" | "celebrating">("question");
  const [fullscreen, setFullscreen] = useState(false);
  const [timeLeft, setTimeLeft] = useState<number | null>(null);

  /* Otto's live reaction: "thinks" during a question, cheers/encourages on
   * submit. Feedback is always kind — a miss gets an encouraging nudge, never a
   * scolding — so it stays playful without discouraging kids mid-assessment. */
  const [mascotMood, setMascotMood] = useState<MascotMood>("think");
  const [mascotSay, setMascotSay] = useState<string | undefined>(undefined);
  const [rewardKey, setRewardKey] = useState(0);
  const mascotTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

  const startedAtRef = useRef<string>(new Date().toISOString());
  const questionStartRef = useRef<number>(Date.now());
  const finishedRef = useRef(false);

  const activeModule = MODULE_ORDER[moduleIndex];
  const answeredInModule = answers.filter((a) => a.module === activeModule).length;
  const totalAnswered = answers.length;

  /**
   * How many questions each module serves. Context plays in authored order but
   * is capped at CONTEXT_LIMIT; adaptive modules serve a fixed count.
   */
  const moduleCounts = useMemo(() => {
    const availableIn = (m: ModuleId) =>
      questions.filter(
        (q) => q.module === m && (!q.modes || q.modes.includes(mode)),
      ).length;
    const contextCount = availableIn("context") || PER_MODULE;
    // Instructions plays every available minigame for the mode (capped at
    // PER_MODULE), so removing games shrinks the module instead of leaving
    // empty progress dots.
    const instructionsCount = Math.min(
      availableIn("instructions") || PER_MODULE,
      PER_MODULE,
    );
    return {
      context: Math.min(contextCount, CONTEXT_LIMIT),
      instructions: instructionsCount,
    } as Record<ModuleId, number>;
  }, [questions, mode]);
  const totalQuestions = useMemo(
    () => MODULE_ORDER.reduce((sum, m) => sum + moduleCounts[m], 0),
    [moduleCounts],
  );
  const overallProgress = (totalAnswered / totalQuestions) * 100;

  /* ── Bootstrap: load identity, offer resume ── */
  useEffect(() => {
    if (!hydrated) return;
    const raw = sessionStorage.getItem("lumina-active-student");
    if (!raw) {
      router.replace("/login");
      return;
    }
    const parsed = JSON.parse(raw);
    const stu = upsertStudent({
      id: uid("stu"),
      name: parsed.name,
      studentId: parsed.studentId,
      className: parsed.className,
      createdAt: new Date().toISOString(),
    });
    setStudent(stu);
    setMode((sessionStorage.getItem("lumina-mode") as "kids" | "teens") ?? "teens");

    if (progress && progress.student.studentId === stu.studentId) {
      setShowResume(true);
    } else {
      // First-time attempt: pick the first question and begin immediately.
      startFresh();
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [hydrated]);

  const pickFor = useCallback(
    (mod: ModuleId, diff: Difficulty, served: string[]) => {
      const q = pickQuestion(
        questions,
        mod,
        diff,
        served,
        mode,
        ORDERED_MODULES.includes(mod),
      );
      return q ? localizeQuestion(q, lang) : null;
    },
    [questions, mode, lang],
  );

  /* ── Start fresh ── */
  const startFresh = useCallback(() => {
    startedAtRef.current = new Date().toISOString();
    const first = pickFor("context", START_DIFFICULTY, []);
    setAnswers([]);
    setModuleIndex(0);
    setDifficulties({
      context: START_DIFFICULTY,
      instructions: START_DIFFICULTY,
    });
    setCurrent(first);
    setValue(undefined);
    setMeta({ misclicks: 0, retries: 0 });
    questionStartRef.current = Date.now();
    setReady(true);
    setShowResume(false);
  }, [pickFor]);

  /* ── Resume ── */
  const resume = useCallback(() => {
    if (!progress) return startFresh();
    startedAtRef.current = progress.startedAt;
    setAnswers(progress.answers);
    setModuleIndex(progress.currentModuleIndex);
    setDifficulties(progress.difficultyByModule);
    const mod = MODULE_ORDER[progress.currentModuleIndex];
    const served = progress.answers.map((a) => a.questionId);
    setCurrent(pickFor(mod, progress.difficultyByModule[mod], served));
    setValue(undefined);
    setMeta({ misclicks: 0, retries: 0 });
    questionStartRef.current = Date.now();
    setReady(true);
    setShowResume(false);
  }, [progress, pickFor, startFresh]);

  /* ── When current question changes, (re)start its timer ── */
  useEffect(() => {
    if (!current) {
      setTimeLeft(null);
      return;
    }
    questionStartRef.current = Date.now();
    setTimeLeft(current.timeLimit ?? null);
    // Fresh question → Otto goes back to thinking, clears any speech bubble.
    setMascotMood("think");
    setMascotSay(undefined);
  }, [current]);

  /* Fire Otto's encouraging reaction + a themed reward burst on each answer. */
  const reactToAnswer = useCallback(
    (correct: boolean) => {
      if (mascotTimer.current) clearTimeout(mascotTimer.current);
      setRewardKey((k) => k + 1);
      if (correct) {
        setMascotMood("cheer");
        setMascotSay(t("asm.fbYay"));
        playCue("correct");
      } else {
        setMascotMood("oops");
        setMascotSay(t("asm.fbTry"));
        playCue("pop");
      }
      mascotTimer.current = setTimeout(() => {
        setMascotMood("idle");
        setMascotSay(undefined);
      }, 1600);
    },
    [t],
  );

  useEffect(() => () => {
    if (mascotTimer.current) clearTimeout(mascotTimer.current);
  }, []);

  /* ── Countdown ── */
  useEffect(() => {
    if (timeLeft === null || phase !== "question") return;
    if (timeLeft <= 0) {
      submit(true);
      return;
    }
    const t = setTimeout(() => setTimeLeft((s) => (s === null ? null : s - 1)), 1000);
    return () => clearTimeout(t);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [timeLeft]);

  /* ── Anti accidental refresh ── */
  useEffect(() => {
    if (!ready || finishedRef.current) return;
    const handler = (e: BeforeUnloadEvent) => {
      e.preventDefault();
      e.returnValue = "";
    };
    window.addEventListener("beforeunload", handler);
    return () => window.removeEventListener("beforeunload", handler);
  }, [ready]);

  const finish = useCallback(
    (finalAnswers: AnswerRecord[]) => {
      if (!student) return;
      finishedRef.current = true;
      const result = buildResult(student, finalAnswers, startedAtRef.current);
      addResult(result);
      setProgress(null);
      sessionStorage.setItem("lumina-last-result", result.id);
      if (document.fullscreenElement) document.exitFullscreen().catch(() => {});
      router.push(`/results?id=${result.id}`);
    },
    [student, addResult, setProgress, router],
  );

  const advanceToNextModule = useCallback(
    (nextAnswers: AnswerRecord[]) => {
      const nextIndex = moduleIndex + 1;
      if (nextIndex >= MODULE_ORDER.length) {
        finish(nextAnswers);
        return;
      }
      setPhase("celebrating");
      setCurrent(null);
      setTimeLeft(null);
      playCue("win");
      setTimeout(() => {
        const mod = MODULE_ORDER[nextIndex];
        const served = nextAnswers.map((a) => a.questionId);
        setModuleIndex(nextIndex);
        setCurrent(pickFor(mod, difficulties[mod], served));
        setValue(undefined);
        setMeta({ misclicks: 0, retries: 0 });
        setPhase("question");
      }, 2600);
    },
    [moduleIndex, finish, pickFor, difficulties],
  );

  /* ── Submit current answer ── */
  const submit = useCallback(
    (auto = false) => {
      if (!current || !student) return;
      const answered = hasAnswer(current, value);
      if (!auto && !answered) return;

      const effectiveValue: AnswerValue = answered ? (value as AnswerValue) : "";
      const { score, correct } = gradeAnswer(current, effectiveValue);
      const timeSpent = Math.round((Date.now() - questionStartRef.current) / 1000);

      // Playful, always-kind feedback (a burst + Otto reaction + sound cue).
      reactToAnswer(correct);

      const record: AnswerRecord = {
        questionId: current.id,
        module: current.module,
        kind: current.kind,
        difficulty: current.difficulty,
        value: effectiveValue,
        autoScore: score,
        manualScore: null,
        correct,
        timeSpent,
        retries: meta.retries,
        misclicks: meta.misclicks,
        dimensions: current.dimensions,
        points: current.points,
      };

      const nextAnswers = [...answers, record];
      const newDiff = nextDifficulty(difficulties[current.module], score);
      const nextDiffs = { ...difficulties, [current.module]: newDiff };
      setAnswers(nextAnswers);
      setDifficulties(nextDiffs);

      const answeredCount = nextAnswers.filter(
        (a) => a.module === activeModule,
      ).length;
      const served = nextAnswers.map((a) => a.questionId);

      // Persist progress for resume.
      setProgress({
        student,
        startedAt: startedAtRef.current,
        currentModuleIndex: moduleIndex,
        currentQuestionIndex: answeredCount,
        answers: nextAnswers,
        difficultyByModule: nextDiffs,
        servedQuestionIds: served,
        mode,
      });

      const moduleCap = moduleCounts[activeModule];
      const nextQ =
        answeredCount < moduleCap
          ? pickFor(activeModule, newDiff, served)
          : null;

      if (answeredCount >= moduleCap || !nextQ) {
        advanceToNextModule(nextAnswers);
      } else {
        setCurrent(nextQ);
        setValue(undefined);
        setMeta({ misclicks: 0, retries: 0 });
      }
    },
    [
      current,
      student,
      value,
      meta,
      answers,
      difficulties,
      activeModule,
      moduleCounts,
      moduleIndex,
      mode,
      setProgress,
      pickFor,
      advanceToNextModule,
      reactToAnswer,
    ],
  );

  /* ── Keyboard shortcuts ── */
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (!ready || phase !== "question" || !current) return;
      const tag = (e.target as HTMLElement)?.tagName;
      if (tag === "TEXTAREA" || tag === "INPUT" || tag === "SELECT") return;
      if (
        ["1", "2", "3", "4"].includes(e.key) &&
        current.choices &&
        typeof current.correct !== "undefined"
      ) {
        const idx = Number(e.key) - 1;
        if (idx < current.choices.length) setValue(idx);
      }
      if (e.key === "Enter") {
        e.preventDefault();
        submit();
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [ready, phase, current, submit]);

  const toggleFullscreen = async () => {
    try {
      if (!document.fullscreenElement) {
        await document.documentElement.requestFullscreen();
        setFullscreen(true);
      } else {
        await document.exitFullscreen();
        setFullscreen(false);
      }
    } catch {
      /* fullscreen may be blocked; ignore */
    }
  };

  const quit = () => {
    if (confirm(t("asm.quitConfirm"))) {
      finishedRef.current = true;
      router.push("/login");
    }
  };

  const canSubmit = current ? hasAnswer(current, value) : false;

  /* ── Loading skeleton ── */
  if (!hydrated || (!ready && !showResume)) {
    return (
      <div className="mesh-bg grid min-h-dvh place-items-center bg-background">
        <div className="flex flex-col items-center gap-6">
          <motion.div
            className="relative grid size-20 place-items-center overflow-hidden rounded-3xl shadow-[0_0_40px_hsl(var(--primary)/0.35)]"
            style={{ background: "linear-gradient(135deg, hsl(44 50% 18%), hsl(44 70% 28%))" }}
            animate={{ scale: [1, 1.08, 1], rotate: [0, 5, -5, 0] }}
            transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/coliseum.png" alt="coliseum" className="size-full object-cover" />
          </motion.div>
          <div className="flex flex-col items-center gap-2">
            <p className="text-base font-bold text-foreground">{t("asm.preparing")}</p>
            <div className="flex gap-1.5">
              {[0, 1, 2].map((i) => (
                <motion.span
                  key={i}
                  className="size-2 rounded-full bg-primary/60"
                  animate={{ opacity: [0.3, 1, 0.3] }}
                  transition={{ duration: 1.2, repeat: Infinity, delay: i * 0.2 }}
                />
              ))}
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="mesh-bg min-h-dvh bg-background">
      {/* Resume prompt */}
      <Modal
        open={showResume}
        onClose={() => {}}
        title={t("asm.welcomeBack")}
        description={t("asm.resumeDesc")}
      >
        <div className="mt-2 flex flex-col gap-2 sm:flex-row sm:justify-end">
          <Button variant="outline" onClick={startFresh}>
            {t("asm.startOver")}
          </Button>
          <Button onClick={resume}>{t("asm.resume")}</Button>
        </div>
      </Modal>

      {/* Top bar */}
      <header className="no-print sticky top-0 z-40 border-b border-border/30 bg-background/75 backdrop-blur-2xl">
        {/* Gold progress stripe along the very top */}
        <div
          className="absolute inset-x-0 top-0 h-[2px] bg-gradient-to-r from-primary/0 via-primary to-primary/0 transition-all duration-500"
          style={{ width: `${overallProgress}%` }}
        />
        <div className="container flex h-16 items-center justify-between gap-4">
          <Brand />
          <div className="flex min-w-0 flex-1 items-center gap-3 px-2">
            <Progress value={overallProgress} className="hidden flex-1 sm:block" />
            <span className="hidden shrink-0 text-xs font-semibold tabular-nums text-muted-foreground sm:block">
              {totalAnswered}/{totalQuestions}
            </span>
          </div>
          <div className="flex items-center gap-1.5">
            {timeLeft !== null && (
              <Badge
                variant={timeLeft <= 10 ? "destructive" : "secondary"}
                className="gap-1 tabular-nums font-bold"
              >
                <Hourglass className="size-3" /> {formatDuration(timeLeft)}
              </Badge>
            )}
            <LanguageToggle />
            <ThemeToggle />
            <Button
              variant="ghost"
              size="icon"
              onClick={toggleFullscreen}
              aria-label={t("asm.fullscreen")}
              className="rounded-xl"
            >
              {fullscreen ? <Minimize className="size-4" /> : <Maximize className="size-4" />}
            </Button>
            <Button variant="ghost" size="icon" onClick={quit} aria-label={t("asm.quit")} className="rounded-xl text-muted-foreground hover:text-destructive">
              <X className="size-4" />
            </Button>
          </div>
        </div>
      </header>

      <main className="container max-w-3xl py-8 sm:py-12">
        <AnimatePresence mode="wait">
          {phase === "celebrating" ? (
            <motion.div
              key="celebrate"
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              transition={{ duration: 0.35 }}
            >
              <Celebration
                title={t("asm.moduleComplete", { module: t(`module.${activeModule}.title`) })}
                subtitle={t("asm.moduleCompleteSub")}
              />
            </motion.div>
          ) : current ? (
            <motion.div
              key={current.id}
              initial={{ opacity: 0, y: 28 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.38, ease: [0.22, 1, 0.36, 1] }}
            >
              {/* ── Module status strip ── */}
              <div className="mb-5 flex items-center gap-4 rounded-2xl border border-primary/20 bg-card/80 px-5 py-4 shadow-[0_4px_24px_-6px_hsl(var(--primary)/0.18)] backdrop-blur-sm">
                {/* Mascot icon */}
                <motion.span
                  key={activeModule}
                  initial={{ scale: 0, rotate: -20 }}
                  animate={{ scale: 1, rotate: 0 }}
                  transition={{ type: "spring", stiffness: 300, damping: 18 }}
                  className="relative grid size-14 shrink-0 place-items-center overflow-hidden rounded-2xl shadow-[0_6px_18px_-4px_hsl(var(--primary)/0.45)]"
                  style={{ background: "linear-gradient(145deg, hsl(44 55% 18%), hsl(44 72% 30%))" }}
                >
                  {MODULE_MASCOT[activeModule].startsWith("/") ? (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img
                      src={MODULE_MASCOT[activeModule]}
                      alt={activeModule}
                      className="size-full object-cover"
                    />
                  ) : (
                    <span className="text-3xl">{MODULE_MASCOT[activeModule]}</span>
                  )}
                </motion.span>

                <div className="min-w-0 flex-1">
                  <p className="text-[10px] font-black uppercase tracking-[0.18em] text-primary/60">
                    {t(`module.${activeModule}.short`)}
                  </p>
                  <p className="text-lg font-extrabold leading-tight text-foreground">
                    {t(`module.${activeModule}.title`)}
                  </p>
                </div>

                {/* Progress dots */}
                <div
                  className="flex items-center gap-1.5"
                  aria-label={t("asm.question", { n: answeredInModule + 1, total: moduleCounts[activeModule] })}
                >
                  {Array.from({ length: moduleCounts[activeModule] }).map((_, i) => (
                    <motion.span
                      key={i}
                      layout
                      className={cn(
                        "rounded-full transition-all duration-300",
                        i < answeredInModule
                          ? "size-3 bg-primary shadow-[0_0_6px_hsl(var(--primary)/0.7)]"
                          : i === answeredInModule
                            ? "h-3 w-8 bg-primary/50"
                            : "size-3 bg-border/50",
                      )}
                    />
                  ))}
                </div>
              </div>

              {/* ── Question card ── */}
              <div className="relative overflow-hidden rounded-[2rem] border border-border/60 bg-card shadow-[0_20px_60px_-16px_hsl(var(--primary)/0.25),0_4px_16px_-4px_hsl(0_0%_0%/0.2)]">
                {/* Shimmer gold top stripe */}
                <div className="absolute inset-x-0 top-0 h-[3px] bg-gradient-to-r from-transparent via-primary to-transparent" />

                {/* Subtle mosaic corner bg */}
                <div className="pointer-events-none absolute inset-0 mosaic-bg opacity-30" />

                {/* Floating corner cheer */}
                <motion.span
                  className="pointer-events-none absolute right-4 top-4 select-none text-4xl opacity-10"
                  animate={{ rotate: [0, 8, -4, 0], scale: [1, 1.08, 1] }}
                  transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
                >
                  {CHEERS[answeredInModule % CHEERS.length]}
                </motion.span>

                <div className="relative p-6 sm:p-9">
                  <MediaStimulus question={current} />

                  {/* Badges */}
                  <div className="mb-4 flex flex-wrap gap-2">
                    <Badge variant="secondary" className="font-semibold">{t(`diff.${current.difficulty}`)}</Badge>
                    <Badge variant="outline" className="text-muted-foreground">{current.category}</Badge>
                  </div>

                  <h1 className="mb-7 whitespace-pre-wrap text-xl font-bold leading-relaxed sm:text-2xl">
                    {current.prompt}
                  </h1>

                  <QuestionRenderer
                    question={current}
                    value={value}
                    onChange={setValue}
                    reportMeta={(m) =>
                      setMeta((prev) => ({
                        misclicks: m.misclicks ?? prev.misclicks,
                        retries: m.retries ?? prev.retries,
                      }))
                    }
                  />
                </div>
              </div>

              {/* ── Action bar ── */}
              <div className="mt-6 flex items-center justify-between gap-4">
                <p className="text-xs text-muted-foreground/60 italic">
                  {current.choices ? t("asm.tipChoose") : t("asm.tipTime")}
                </p>
                <div className="relative">
                  {/* Reward particles pop from the submit button on each answer */}
                  <Burst trigger={rewardKey} variant="laurel" count={16} spread={120} />
                  <motion.div whileTap={{ scale: 0.97 }} whileHover={{ y: -2 }}>
                    <Button
                      size="lg"
                      onClick={() => submit()}
                      disabled={!canSubmit}
                      className="min-w-40 gap-2 rounded-2xl font-extrabold tracking-wide shadow-[0_6px_0_-2px_hsl(var(--primary)/0.4)] transition-shadow disabled:shadow-none"
                    >
                      {totalAnswered + 1 >= totalQuestions ? t("common.finish") : t("common.continue")}
                      <ArrowRight className="size-5" />
                    </Button>
                  </motion.div>
                </div>
              </div>
            </motion.div>
          ) : (
            <div className="flex flex-col items-center gap-5 py-28 text-center">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src="/coliseum.png" alt="coliseum" className="size-16 rounded-2xl object-cover opacity-60" />
              <p className="text-muted-foreground">{t("asm.noQuestions")}</p>
              <Button onClick={() => finish(answers)}>{t("common.seeResults")}</Button>
            </div>
          )}
        </AnimatePresence>
      </main>

      {/* Otto cheers you on from the corner (hidden on tiny screens) */}
      {ready && phase === "question" && current && (
        <div className="no-print pointer-events-none fixed bottom-4 left-4 z-30 hidden items-end md:flex">
          <Mascot mood={mascotMood} say={mascotSay} size={84} />
        </div>
      )}
    </div>
  );
}
