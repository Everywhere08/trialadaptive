"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import {
  AlertTriangle,
  ArrowRight,
  Maximize,
  Minimize,
  Timer,
  X,
} from "lucide-react";
import {
  AnswerRecord,
  AnswerValue,
  Difficulty,
  MODULE_META,
  ModuleId,
  Question,
  Student,
} from "@/lib/types";
import { nextDifficulty, pickQuestion } from "@/lib/adaptive";
import { gradeAnswer } from "@/lib/scoring";
import { buildResult } from "@/lib/result";
import { usePlatformStore } from "@/lib/store";
import { cn, formatDuration, uid } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { Badge } from "@/components/ui/badge";
import { Brand } from "@/components/brand";
import { QuestionRenderer, hasAnswer } from "@/components/assessment/renderers";
import { MediaStimulus } from "@/components/assessment/media-stimulus";
import { Celebration } from "@/components/assessment/celebration";
import { Modal } from "@/components/ui/modal";

const MODULE_ORDER: ModuleId[] = ["context", "instructions", "focus"];
const PER_MODULE = 4;
const START_DIFFICULTY: Difficulty = "medium";

const DIFFICULTY_LABEL: Record<Difficulty, string> = {
  easy: "Easy",
  medium: "Medium",
  hard: "Hard",
  expert: "Expert",
};

export default function AssessmentPage() {
  const router = useRouter();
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
    focus: START_DIFFICULTY,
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

  const startedAtRef = useRef<string>(new Date().toISOString());
  const questionStartRef = useRef<number>(Date.now());
  const finishedRef = useRef(false);

  const activeModule = MODULE_ORDER[moduleIndex];
  const answeredInModule = answers.filter((a) => a.module === activeModule).length;
  const totalAnswered = answers.length;
  const overallProgress = (totalAnswered / (PER_MODULE * MODULE_ORDER.length)) * 100;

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
      setReady(true);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [hydrated]);

  const pickFor = useCallback(
    (mod: ModuleId, diff: Difficulty, served: string[]) =>
      pickQuestion(questions, mod, diff, served, mode),
    [questions, mode],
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
      focus: START_DIFFICULTY,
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
  }, [current]);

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

      const nextQ =
        answeredCount < PER_MODULE
          ? pickFor(activeModule, newDiff, served)
          : null;

      if (answeredCount >= PER_MODULE || !nextQ) {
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
      moduleIndex,
      mode,
      setProgress,
      pickFor,
      advanceToNextModule,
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
    if (confirm("Leave the assessment? Your progress is saved and you can resume.")) {
      finishedRef.current = true;
      router.push("/login");
    }
  };

  const canSubmit = current ? hasAnswer(current, value) : false;

  /* ── Loading skeleton ── */
  if (!hydrated || (!ready && !showResume)) {
    return (
      <div className="grid min-h-dvh place-items-center mesh-bg">
        <div className="flex flex-col items-center gap-4">
          <motion.span
            className="size-12 rounded-2xl bg-gradient-to-br from-primary to-accent"
            animate={{ rotate: 360, borderRadius: ["30%", "50%", "30%"] }}
            transition={{ duration: 1.6, repeat: Infinity, ease: "easeInOut" }}
          />
          <p className="text-sm text-muted-foreground">Preparing your assessment…</p>
        </div>
      </div>
    );
  }

  return (
    <div className={cn("min-h-dvh", fullscreen ? "bg-background" : "mesh-bg")}>
      {/* Resume prompt */}
      <Modal
        open={showResume}
        onClose={() => {}}
        title="Welcome back"
        description="You have an unfinished assessment. Would you like to continue where you left off?"
      >
        <div className="mt-2 flex flex-col gap-2 sm:flex-row sm:justify-end">
          <Button variant="outline" onClick={startFresh}>
            Start over
          </Button>
          <Button onClick={resume}>Resume</Button>
        </div>
      </Modal>

      {/* Top bar */}
      <header className="sticky top-0 z-40 border-b border-border/50 bg-background/80 backdrop-blur-xl no-print">
        <div className="container flex h-16 items-center justify-between gap-4">
          <Brand />
          <div className="flex min-w-0 flex-1 items-center gap-3 px-2">
            <Progress value={overallProgress} className="hidden flex-1 sm:block" />
            <span className="hidden shrink-0 text-xs text-muted-foreground sm:block">
              {totalAnswered}/{PER_MODULE * MODULE_ORDER.length}
            </span>
          </div>
          <div className="flex items-center gap-2">
            {timeLeft !== null && (
              <Badge
                variant={timeLeft <= 10 ? "destructive" : "secondary"}
                className="gap-1 tabular-nums"
              >
                <Timer className="size-3" /> {formatDuration(timeLeft)}
              </Badge>
            )}
            <Button
              variant="outline"
              size="icon"
              onClick={toggleFullscreen}
              aria-label="Toggle fullscreen"
            >
              {fullscreen ? <Minimize className="size-4" /> : <Maximize className="size-4" />}
            </Button>
            <Button variant="ghost" size="icon" onClick={quit} aria-label="Quit">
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
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
            >
              <Celebration
                title={`${MODULE_META[activeModule].title} complete!`}
                subtitle="Nice work — loading the next module…"
              />
            </motion.div>
          ) : current ? (
            <motion.div
              key={current.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
            >
              <div className="mb-4 flex flex-wrap items-center gap-2">
                <Badge variant="default">{MODULE_META[activeModule].short}</Badge>
                <Badge variant="secondary">{DIFFICULTY_LABEL[current.difficulty]}</Badge>
                <Badge variant="outline">{current.category}</Badge>
                <span className="ml-auto text-xs text-muted-foreground">
                  Question {answeredInModule + 1} of {PER_MODULE}
                </span>
              </div>

              <div className="rounded-3xl border border-border bg-card p-6 shadow-sm sm:p-8">
                <MediaStimulus question={current} />
                <h1 className="mb-6 whitespace-pre-wrap text-lg font-semibold leading-relaxed tracking-tight sm:text-xl">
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

              <div className="mt-6 flex items-center justify-between">
                <p className="text-xs text-muted-foreground">
                  {current.choices
                    ? "Tip: press 1–4 to choose, Enter to continue."
                    : "Take your time — quality over speed."}
                </p>
                <Button size="lg" onClick={() => submit()} disabled={!canSubmit}>
                  {totalAnswered + 1 >= PER_MODULE * MODULE_ORDER.length
                    ? "Finish"
                    : "Continue"}
                  <ArrowRight />
                </Button>
              </div>
            </motion.div>
          ) : (
            <div className="flex flex-col items-center gap-4 py-24 text-center">
              <AlertTriangle className="size-10 text-amber-500" />
              <p className="text-muted-foreground">
                No questions available for this module. Ask your teacher to add
                some in the dashboard.
              </p>
              <Button onClick={() => finish(answers)}>See results</Button>
            </div>
          )}
        </AnimatePresence>
      </main>
    </div>
  );
}
