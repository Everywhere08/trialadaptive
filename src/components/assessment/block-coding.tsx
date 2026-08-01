"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import {
  DndContext,
  closestCenter,
  KeyboardSensor,
  PointerSensor,
  useSensor,
  useSensors,
  DragEndEvent,
} from "@dnd-kit/core";
import {
  arrayMove,
  SortableContext,
  sortableKeyboardCoordinates,
  useSortable,
  verticalListSortingStrategy,
} from "@dnd-kit/sortable";
import { CSS } from "@dnd-kit/utilities";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowRight,

  ChevronDown,
  ChevronUp,
  Coins,
  GripVertical,
  HelpCircle,
  Flame,
  Repeat,
  RotateCcw,
  RotateCw,
  Sparkles,
} from "lucide-react";
import { AnswerValue, Question } from "@/lib/types";
import { useT } from "@/lib/i18n";
import { cn, shuffle } from "@/lib/utils";
import { Button } from "@/components/ui/button";

interface Props {
  question: Question;
  value: AnswerValue | undefined;
  onChange: (v: AnswerValue) => void;
  reportMeta?: (m: { misclicks?: number; retries?: number }) => void;
}

const INTRO_SEEN_KEY = "lumina-block-intro-seen";

/* ── Give each block a Scratch-like colour + icon by what it does ── */
type Tone = "motion" | "control" | "action";

function classify(label: string): { tone: Tone; Icon: typeof ArrowRight } {
  const s = label.toLowerCase();
  if (/repeat|ulangi/.test(s)) return { tone: "control", Icon: Repeat };
  if (/\bif\b|jika/.test(s)) return { tone: "control", Icon: HelpCircle };
  if (/collect|coin|ambil|koin/.test(s)) return { tone: "action", Icon: Coins };
  if (/turn|belok/.test(s)) {
    const left = /left|kiri/.test(s);
    return { tone: "motion", Icon: left ? RotateCcw : RotateCw };
  }
  return { tone: "motion", Icon: ArrowRight };
}

const TONE_CLASS: Record<Tone, string> = {
  motion: "bg-[hsl(var(--primary))] text-white",
  control: "bg-accent text-accent-foreground",
  action: "bg-[hsl(var(--crimson))] text-white",
};
const TONE_NOTCH: Record<Tone, string> = {
  motion: "bg-[hsl(var(--primary))]",
  control: "bg-accent",
  action: "bg-[hsl(var(--crimson))]",
};

/** Indentation level from leading spaces (blocks nested under Repeat/If). */
function indentOf(label: string) {
  const spaces = label.length - label.trimStart().length;
  return Math.round(spaces / 2);
}

/* ─────────────────────────── One block row ─────────────────────────── */

function BlockRow({
  id,
  label,
  index,
  total,
  active,
  onUp,
  onDown,
}: {
  id: string;
  label: string;
  index: number;
  total: number;
  active: boolean;
  onUp: () => void;
  onDown: () => void;
}) {
  const { t } = useT();
  const { attributes, listeners, setNodeRef, transform, transition, isDragging } =
    useSortable({ id });
  const level = indentOf(label);
  const { tone, Icon } = classify(label);

  return (
    <div
      ref={setNodeRef}
      style={{
        transform: CSS.Transform.toString(transform),
        transition,
        marginLeft: level * 26,
      }}
      className={cn("relative flex items-stretch gap-2", isDragging && "z-20")}
    >
      {/* connecting rail for nested blocks */}
      {level > 0 && (
        <span className="absolute -left-3 top-0 h-full w-1 rounded-full bg-accent/30" />
      )}

      {/* the block itself (drag handle) */}
      <motion.div
        {...attributes}
        {...listeners}
        animate={active ? { scale: 1.04 } : { scale: 1 }}
        className={cn(
          "group relative flex flex-1 cursor-grab touch-none select-none items-center gap-3 rounded-2xl px-3 py-3 font-display font-bold shadow-[0_4px_0_rgba(0,0,0,0.18)] active:cursor-grabbing",
          TONE_CLASS[tone],
          isDragging && "opacity-95 ring-4 ring-white/50",
          active && "ring-4 ring-white shadow-[0_0_0_4px_hsl(var(--primary)/0.35)]",
        )}
      >
        {/* Scratch-style top bump */}
        <span
          className={cn(
            "absolute left-6 -top-1.5 h-3 w-7 rounded-t-md",
            TONE_NOTCH[tone],
          )}
        />
        <span className="grid size-8 shrink-0 place-items-center rounded-xl bg-white/25">
          <Icon className="size-5" />
        </span>
        <span className="whitespace-pre-wrap text-sm sm:text-base">
          {label.trim()}
        </span>
        <GripVertical className="ml-auto size-4 shrink-0 opacity-50" />
      </motion.div>

      {/* Up / down for little hands (and keyboard users) */}
      <div className="flex flex-col justify-center gap-1">
        <button
          type="button"
          onClick={onUp}
          disabled={index === 0}
          aria-label={t("block.moveUp")}
          className="grid size-6 place-items-center rounded-lg border border-border bg-card text-muted-foreground transition-colors hover:bg-secondary disabled:opacity-30"
        >
          <ChevronUp className="size-4" />
        </button>
        <button
          type="button"
          onClick={onDown}
          disabled={index === total - 1}
          aria-label={t("block.moveDown")}
          className="grid size-6 place-items-center rounded-lg border border-border bg-card text-muted-foreground transition-colors hover:bg-secondary disabled:opacity-30"
        >
          <ChevronDown className="size-4" />
        </button>
      </div>
    </div>
  );
}

/* ─────────────── Auto-playing "what is block coding" demo ─────────────── */
/**
 * A tiny looping animation that SHOWS the idea instead of explaining it:
 * a robot walks along 3 tiles while three stacked blocks light up in order,
 * top to bottom, until it reaches the star.
 */
function BlockIntroDemo() {
  const [step, setStep] = useState(0); // 0 idle · 1..3 running · resets
  useEffect(() => {
    const iv = setInterval(() => setStep((s) => (s + 1) % 5), 850);
    return () => clearInterval(iv);
  }, []);

  const robotTile = Math.min(step, 2);
  const activeBlock = step >= 1 && step <= 3 ? step - 1 : -1;
  const collected = step >= 3;

  const demoBlocks: { Icon: typeof ArrowRight; tone: Tone }[] = [
    { Icon: ArrowRight, tone: "motion" },
    { Icon: ArrowRight, tone: "motion" },
    { Icon: Coins, tone: "action" },
  ];

  return (
    <div className="mt-4 grid gap-3 rounded-2xl bg-card p-3 sm:grid-cols-[1fr_auto] sm:items-center sm:p-4">
      {/* Mini grid stage */}
      <div className="flex items-center justify-center gap-2 rounded-xl bg-secondary/50 p-3">
        {[0, 1, 2].map((tile) => (
          <div
            key={tile}
            className="relative grid size-14 place-items-center rounded-xl border-2 border-dashed border-border bg-card"
          >
            {/* star goal on last tile */}
            {tile === 2 && !collected && <span className="text-2xl">🏺</span>}
            {tile === 2 && collected && (
              <motion.span
                key="spark"
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                className="text-2xl"
              >
                ✨
              </motion.span>
            )}
            {/* the robot */}
            {robotTile === tile && (
              <motion.span
                layoutId="demo-bot"
                transition={{ type: "spring", stiffness: 320, damping: 24 }}
                className="absolute text-3xl"
              >
                🤖
              </motion.span>
            )}
          </div>
        ))}
      </div>

      {/* The 3 blocks lighting up in order */}
      <div className="flex flex-col items-center gap-1.5">
        {demoBlocks.map((b, i) => (
          <motion.div
            key={i}
            animate={
              activeBlock === i ? { scale: 1.06, y: 0 } : { scale: 1, y: 0 }
            }
            className={cn(
              "flex w-28 items-center gap-2 rounded-xl px-2.5 py-1.5 font-display text-xs font-bold text-white shadow-[0_3px_0_rgba(0,0,0,0.18)]",
              TONE_CLASS[b.tone],
              activeBlock === i ? "ring-4 ring-white" : "opacity-70",
            )}
          >
            <span className="grid size-6 place-items-center rounded-lg bg-white/25">
              <b.Icon className="size-4" />
            </span>
            <span className="h-2 flex-1 rounded-full bg-white/40" />
          </motion.div>
        ))}
      </div>
    </div>
  );
}

/* ─────────────────────── The full experience ──────────────────────── */

export function BlockCodingRenderer({ question, value, onChange, reportMeta }: Props) {
  const { t } = useT();

  const initial = useMemo(
    () => shuffle(question.sequence ?? []),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [question.id],
  );
  const items = Array.isArray(value) ? (value as string[]) : initial;

  useEffect(() => {
    if (!Array.isArray(value)) onChange(initial);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [question.id]);

  /* First-timer explainer (shown once per session, reopenable). */
  const [showIntro, setShowIntro] = useState(false);
  useEffect(() => {
    setShowIntro(!sessionStorage.getItem(INTRO_SEEN_KEY));
  }, []);
  const dismissIntro = () => {
    sessionStorage.setItem(INTRO_SEEN_KEY, "1");
    setShowIntro(false);
  };

  /* Test-run animation walks the robot down the blocks. */
  const [runIndex, setRunIndex] = useState<number | null>(null);
  const [ranOnce, setRanOnce] = useState(false);
  const timers = useRef<ReturnType<typeof setTimeout>[]>([]);
  useEffect(() => () => timers.current.forEach(clearTimeout), []);

  const testRun = () => {
    timers.current.forEach(clearTimeout);
    timers.current = [];
    reportMeta?.({ retries: (ranOnce ? 1 : 0) + 1 });
    setRanOnce(true);
    items.forEach((_, i) => {
      timers.current.push(setTimeout(() => setRunIndex(i), i * 650));
    });
    timers.current.push(
      setTimeout(() => setRunIndex(null), items.length * 650 + 400),
    );
  };

  const move = (from: number, dir: -1 | 1) => {
    const to = from + dir;
    if (to < 0 || to >= items.length) return;
    onChange(arrayMove(items, from, to));
  };

  const sensors = useSensors(
    useSensor(PointerSensor, { activationConstraint: { distance: 5 } }),
    useSensor(KeyboardSensor, { coordinateGetter: sortableKeyboardCoordinates }),
  );
  const keyed = items.map((label, i) => ({ id: `${i}::${label}`, label }));
  const onDragEnd = (e: DragEndEvent) => {
    const { active, over } = e;
    if (!over || active.id === over.id) return;
    const oldIndex = keyed.findIndex((k) => k.id === active.id);
    const newIndex = keyed.findIndex((k) => k.id === over.id);
    onChange(arrayMove(items, oldIndex, newIndex));
  };

  const running = runIndex !== null;

  return (
    <div className="space-y-4">
      {/* ── "What is block coding?" explainer ── */}
      <AnimatePresence initial={false}>
        {showIntro && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="overflow-hidden"
          >
            <div className="rounded-[1.5rem] border-2 border-primary/30 bg-primary/5 p-5">
              <div className="flex items-center gap-2">
                <span className="grid size-10 place-items-center rounded-2xl bg-primary text-primary-foreground animate-bounce-soft">
                  {/* Minerva's owl — wisdom guide for kids */}
                  <svg viewBox="0 0 32 32" className="size-8" fill="none">
                    {/* Body */}
                    <ellipse cx="16" cy="22" rx="8" ry="7" fill="currentColor" fillOpacity="0.85" />
                    {/* Head */}
                    <circle cx="16" cy="13" r="7" fill="currentColor" />
                    {/* Ear tufts */}
                    <polygon points="10,7 12,12 8,12" fill="currentColor" />
                    <polygon points="22,7 20,12 24,12" fill="currentColor" />
                    {/* Eye whites */}
                    <circle cx="13" cy="13" r="3" fill="white" />
                    <circle cx="19" cy="13" r="3" fill="white" />
                    {/* Pupils */}
                    <circle cx="13.8" cy="13" r="1.6" fill="#2a1a0a" />
                    <circle cx="19.8" cy="13" r="1.6" fill="#2a1a0a" />
                    {/* Eye shine */}
                    <circle cx="14.3" cy="11.8" r="0.6" fill="white" />
                    <circle cx="20.3" cy="11.8" r="0.6" fill="white" />
                    {/* Beak */}
                    <path d="M14.5 15.5 L16 17.5 L17.5 15.5Z" fill="#d4821a" />
                    {/* Belly fluff */}
                    <ellipse cx="16" cy="22" rx="5" ry="4" fill="white" fillOpacity="0.18" />
                    {/* Feet */}
                    <path d="M12 29 Q11 27 13 27 Q15 27 14 29" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" fill="none" />
                    <path d="M20 29 Q19 27 21 27 Q23 27 22 29" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" fill="none" />
                  </svg>
                </span>
                <h3 className="font-display text-lg font-extrabold">
                  {t("block.introTitle")}
                </h3>
              </div>
              {/* Visual demo — shows the idea instead of describing it */}
              <BlockIntroDemo />

              {/* Three tiny picture-first takeaways */}
              <div className="mt-3 grid grid-cols-3 gap-2">
                {[
                  { icon: "🏛️", label: t("block.chip1") },
                  { icon: "⬇️", label: t("block.chip2") },
                  { icon: "🏆", label: t("block.chip3") },
                ].map((c) => (
                  <div
                    key={c.label}
                    className="flex flex-col items-center gap-1 rounded-xl bg-card px-2 py-3 text-center"
                  >
                    <span className="text-2xl">{c.icon}</span>
                    <span className="text-xs font-bold leading-tight">{c.label}</span>
                  </div>
                ))}
              </div>

              <div className="mt-4 flex justify-end">
                <Button size="sm" onClick={dismissIntro}>
                  <Sparkles className="size-4" /> {t("block.gotIt")}
                </Button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* ── Script header + reopen intro ── */}
      <div className="flex items-center justify-between gap-2">
        <p className="flex items-center gap-2 text-sm font-bold">
          <span className="grid size-7 place-items-center rounded-lg bg-secondary text-base">
            🤖
          </span>
          {t("block.scriptTitle")}
        </p>
        {!showIntro && (
          <button
            type="button"
            onClick={() => setShowIntro(true)}
            className="inline-flex items-center gap-1 rounded-full border border-border bg-card px-3 py-1 text-xs font-semibold text-muted-foreground transition-colors hover:bg-secondary"
          >
            <HelpCircle className="size-3.5" /> {t("block.howTitle")}
          </button>
        )}
      </div>

      {/* ── The block stack (Scratch canvas) ── */}
      <div className="rounded-[1.5rem] border-2 border-dashed border-border bg-secondary/30 p-3 sm:p-4 dots">
        <DndContext
          sensors={sensors}
          collisionDetection={closestCenter}
          onDragEnd={onDragEnd}
        >
          <SortableContext
            items={keyed.map((k) => k.id)}
            strategy={verticalListSortingStrategy}
          >
            <div className="space-y-2.5">
              {keyed.map((k, i) => (
                <div key={k.id} className="relative">
                  {/* running robot marker */}
                  <AnimatePresence>
                    {runIndex === i && (
                      <motion.span
                        layoutId="run-bot"
                        initial={{ opacity: 0, x: -8 }}
                        animate={{ opacity: 1, x: 0 }}
                        exit={{ opacity: 0 }}
                        className="absolute -left-9 top-1/2 -translate-y-1/2 text-2xl"
                      >
                        🤖
                      </motion.span>
                    )}
                  </AnimatePresence>
                  <BlockRow
                    id={k.id}
                    label={k.label}
                    index={i}
                    total={items.length}
                    active={runIndex === i}
                    onUp={() => move(i, -1)}
                    onDown={() => move(i, 1)}
                  />
                </div>
              ))}
            </div>
          </SortableContext>
        </DndContext>
      </div>

      {/* ── Hint + test run ── */}
      <div className="flex flex-col items-start justify-between gap-3 sm:flex-row sm:items-center">
        <p className="text-xs font-medium text-muted-foreground">
          {running ? t("block.running") : ranOnce ? t("block.runDone") : t("block.dragHint")}
        </p>
        <Button
          type="button"
          variant="accent"
          size="sm"
          onClick={testRun}
          disabled={running}
        >
          <Flame className="size-4" /> {t("block.run")}
        </Button>
      </div>
    </div>
  );
}
