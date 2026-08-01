"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { motion } from "framer-motion";
import { Check, Eye } from "lucide-react";
import { AnswerValue, Question } from "@/lib/types";
import { useT } from "@/lib/i18n";
import { cn, shuffle } from "@/lib/utils";
import { Textarea } from "@/components/ui/textarea";
import { Select } from "@/components/ui/select";
import { Button } from "@/components/ui/button";
import { SortableList } from "./sortable-list";
import { BlockCodingRenderer } from "./block-coding";
import { BuildOrder } from "./instruction-games/build-order";
import { FollowMap } from "./instruction-games/follow-map";

export interface RendererProps {
  question: Question;
  value: AnswerValue | undefined;
  onChange: (v: AnswerValue) => void;
  reportMeta?: (m: { misclicks?: number; retries?: number }) => void;
}

const CODE_KINDS = new Set([
  "chooseOutput",
  "fixSyntax",
  "arrangeCode",
  "blockCoding",
]);

/* ─────────────────────────── Choice grids ──────────────────────────── */

/** Roman-themed rotating colours for the choice bubbles. */
const CHOICE_TINTS = [
  { bubble: "bg-[hsl(var(--primary))]",  soft: "bg-[hsl(var(--primary))]/10 border-[hsl(var(--primary))]"  },
  { bubble: "bg-[hsl(var(--crimson))]",  soft: "bg-[hsl(var(--crimson))]/10 border-[hsl(var(--crimson))]"  },
  { bubble: "bg-[hsl(var(--senate))]",   soft: "bg-[hsl(var(--senate))]/10 border-[hsl(var(--senate))]"    },
  { bubble: "bg-accent",                  soft: "bg-accent/10 border-accent"                                  },
];

function ChoiceRenderer({ question, value, onChange }: RendererProps) {
  const mono = CODE_KINDS.has(question.kind);
  return (
    <div className="grid gap-3 sm:grid-cols-2">
      {(question.choices ?? []).map((choice, i) => {
        const selected = value === i;
        const tint = CHOICE_TINTS[i % CHOICE_TINTS.length];
        return (
          <motion.button
            key={i}
            type="button"
            whileTap={{ scale: 0.96 }}
            whileHover={{ y: -3 }}
            onClick={() => onChange(i)}
            aria-pressed={selected}
            className={cn(
              "group relative flex items-center gap-3 rounded-3xl border-2 p-4 text-left transition-all sm:p-5",
              selected
                ? "border-primary bg-primary/10 ring-4 ring-primary/20 shadow-[0_8px_0_-3px_hsl(var(--primary)/0.35)]"
                : "border-border bg-card hover:border-primary/40 hover:bg-secondary/40",
            )}
          >
            <span
              className={cn(
                "grid size-10 shrink-0 place-items-center rounded-2xl text-base font-extrabold text-white shadow-sm transition-transform group-hover:scale-110 group-hover:-rotate-6",
                selected ? "bg-primary animate-tada" : tint.bubble,
              )}
            >
              {selected ? <Check className="size-5" /> : String.fromCharCode(65 + i)}
            </span>
            <span className={cn("text-base font-semibold sm:text-lg", mono && "font-mono text-sm sm:text-base")}>
              {choice}
            </span>
          </motion.button>
        );
      })}
    </div>
  );
}

/* ─────────────────────────── Short answer ──────────────────────────── */

function ShortAnswerRenderer({ question, value, onChange }: RendererProps) {
  const { t } = useT();
  const text = typeof value === "string" ? value : "";
  const [focused, setFocused] = useState(false);
  const chars = text.trim().length;
  // A gentle "good length" target so kids get a satisfying filling bar.
  const GOAL = 40;
  const fill = Math.min(100, (chars / GOAL) * 100);
  return (
    <div>
      <div
        className={cn(
          "rounded-3xl border-2 transition-all",
          focused ? "border-primary ring-4 ring-primary/15" : "border-transparent",
        )}
      >
        <Textarea
          value={text}
          onChange={(e) => onChange(e.target.value)}
          onFocus={() => setFocused(true)}
          onBlur={() => setFocused(false)}
          placeholder={t("rnd.answerPlaceholder")}
          className="min-h-[140px] border-border"
          aria-label={t("rnd.answerPlaceholder")}
        />
      </div>
      {/* Live filling bar + character count */}
      <div className="mt-2 flex items-center gap-3">
        <div className="h-1.5 flex-1 overflow-hidden rounded-full bg-secondary">
          <motion.div
            className="h-full rounded-full bg-primary"
            animate={{ width: `${fill}%` }}
            transition={{ type: "spring", stiffness: 200, damping: 26 }}
          />
        </div>
        <span className="shrink-0 text-xs font-semibold tabular-nums text-muted-foreground">
          {chars}
        </span>
      </div>
      <p className="mt-2 text-xs text-muted-foreground">
        {question.hints?.length
          ? t("rnd.hint", { hint: question.hints[0] })
          : t("rnd.tip")}
      </p>
    </div>
  );
}

/* ─────────────────────────── Ordering / code ───────────────────────── */

function OrderingRenderer({ question, value, onChange }: RendererProps) {
  const { t } = useT();
  const mono = CODE_KINDS.has(question.kind);
  const initial = useMemo(
    () => shuffle(question.sequence ?? []),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [question.id],
  );
  const current = Array.isArray(value) ? (value as string[]) : initial;

  useEffect(() => {
    if (!Array.isArray(value)) onChange(initial);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [question.id]);

  return (
    <div>
      <p className="mb-3 text-xs text-muted-foreground">{t("rnd.dragOrder")}</p>
      <SortableList items={current} onReorder={onChange} mono={mono} />
    </div>
  );
}

/* ─────────────────────────── Matching ──────────────────────────────── */

function MatchingRenderer({ question, value, onChange }: RendererProps) {
  const { t } = useT();
  const pairs = question.pairs ?? [];
  const map = (value as Record<string, string>) ?? {};
  const rights = useMemo(
    () => shuffle(pairs.map((p) => p.right)),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [question.id],
  );
  return (
    <div className="space-y-3">
      {pairs.map((p) => {
        const matched = Boolean(map[p.left]);
        return (
          <div
            key={p.left}
            className={cn(
              "flex flex-col gap-2 rounded-xl border-2 bg-card p-3 transition-colors sm:flex-row sm:items-center",
              matched ? "border-primary/60 bg-primary/5" : "border-border",
            )}
          >
            <span className="flex flex-1 items-center gap-2 text-sm font-medium">
              {/* Pair-lock badge pops in once a match is chosen */}
              {matched && (
                <motion.span
                  key="lock"
                  initial={{ scale: 0, rotate: -30 }}
                  animate={{ scale: 1, rotate: 0 }}
                  transition={{ type: "spring", stiffness: 500, damping: 15 }}
                  className="grid size-5 place-items-center rounded-full bg-primary text-primary-foreground"
                >
                  <Check className="size-3.5" />
                </motion.span>
              )}
              {p.left}
            </span>
            <Select
              className="sm:w-64"
              value={map[p.left] ?? ""}
              onChange={(e) => onChange({ ...map, [p.left]: e.target.value })}
              aria-label={`Match for ${p.left}`}
            >
              <option value="">{t("rnd.selectMatch")}</option>
              {rights.map((r) => (
                <option key={r} value={r}>
                  {r}
                </option>
              ))}
            </Select>
          </div>
        );
      })}
    </div>
  );
}

/* ─────────────────────────── Memory sequence ───────────────────────── */

function MemorySequenceRenderer({
  question,
  value,
  onChange,
  reportMeta,
}: RendererProps) {
  const { t } = useT();
  const activity = question.activity;
  const target = activity?.sequence ?? [];
  const symbols = activity?.symbols ?? [];
  const [phase, setPhase] = useState<"show" | "input">("show");
  const [replays, setReplays] = useState(0);
  const answer = Array.isArray(value) ? (value as string[]) : [];

  useEffect(() => {
    setPhase("show");
    const t = setTimeout(() => setPhase("input"), 900 + target.length * 700);
    return () => clearTimeout(t);
  }, [question.id, target.length, replays]);

  const replay = () => {
    setReplays((r) => r + 1);
    reportMeta?.({ retries: replays + 1 });
    onChange([]);
  };

  if (phase === "show") {
    return (
      <div className="flex flex-col items-center gap-6 py-8">
        <p className="text-sm text-muted-foreground">{t("rnd.memorise")}</p>
        <div className="flex flex-wrap items-center justify-center gap-3">
          {target.map((s, i) => (
            <motion.span
              key={i}
              initial={{ scale: 0, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ delay: 0.3 + i * 0.6, type: "spring" }}
              className="grid size-14 place-items-center rounded-2xl bg-secondary text-3xl shadow-sm"
            >
              {s}
            </motion.span>
          ))}
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-5">
      <div className="flex items-center justify-between">
        <p className="text-sm text-muted-foreground">{t("rnd.nowTap")}</p>
        <Button variant="ghost" size="sm" onClick={replay}>
          <Eye className="size-4" /> {t("rnd.showAgain")}
        </Button>
      </div>

      <div className="flex min-h-[64px] flex-wrap items-center gap-2 rounded-2xl border border-dashed border-border bg-secondary/40 p-3">
        {answer.length === 0 && (
          <span className="text-sm text-muted-foreground">{t("rnd.seqHere")}</span>
        )}
        {answer.map((s, i) => (
          <motion.span
            key={i}
            initial={{ scale: 0, y: 8 }}
            animate={{ scale: 1, y: 0 }}
            transition={{ type: "spring", stiffness: 500, damping: 16 }}
            className="grid size-11 place-items-center rounded-xl bg-card text-2xl shadow-sm"
          >
            {s}
          </motion.span>
        ))}
      </div>

      <div className="flex flex-wrap gap-3">
        {symbols.map((s, i) => (
          <motion.button
            key={i}
            type="button"
            whileTap={{ scale: 0.9 }}
            onClick={() => onChange([...answer, s])}
            className="grid size-14 place-items-center rounded-2xl border border-border bg-card text-3xl shadow-sm transition-colors hover:bg-secondary"
          >
            {s}
          </motion.button>
        ))}
      </div>

      {answer.length > 0 && (
        <Button variant="outline" size="sm" onClick={() => onChange([])}>
          {t("common.clear")}
        </Button>
      )}
    </div>
  );
}

/* ─────────────────────────── Visual search ─────────────────────────── */

function VisualSearchRenderer({
  question,
  value,
  onChange,
  reportMeta,
}: RendererProps) {
  const { t } = useT();
  const activity = question.activity;
  const symbols = activity?.symbols ?? [];
  const targets = activity?.targets ?? [];
  const size = activity?.gridSize ?? symbols.length;
  const cols = Math.round(Math.sqrt(size)) || 5;
  const selected = (Array.isArray(value) ? (value as number[]) : []) as number[];
  const misclicks = useRef(0);

  const toggle = (i: number) => {
    const has = selected.includes(i);
    const next = has ? selected.filter((x) => x !== i) : [...selected, i];
    if (!has && !targets.includes(i)) {
      misclicks.current += 1;
      reportMeta?.({ misclicks: misclicks.current });
    }
    onChange(next);
  };

  return (
    <div>
      <p className="mb-3 text-xs text-muted-foreground">
        {t("rnd.found", {
          n: selected.filter((s) => targets.includes(s)).length,
          total: targets.length,
        })}
      </p>
      <div
        className="mx-auto grid max-w-md gap-2"
        style={{ gridTemplateColumns: `repeat(${cols}, minmax(0, 1fr))` }}
      >
        {symbols.map((s, i) => {
          const isSel = selected.includes(i);
          return (
            <motion.button
              key={i}
              type="button"
              whileTap={{ scale: 0.85 }}
              onClick={() => toggle(i)}
              className={cn(
                "aspect-square rounded-xl border text-2xl transition-colors",
                isSel
                  ? "border-primary bg-primary/10 ring-2 ring-primary/30"
                  : "border-border bg-card hover:bg-secondary",
              )}
            >
              {s}
            </motion.button>
          );
        })}
      </div>
    </div>
  );
}

/* ─────────────────────── Instruction minigames ─────────────────────── */

function InstructionGameRenderer(props: RendererProps) {
  const { lang } = useT();
  const gp = { ...props, lang };
  switch (props.question.game?.game) {
    case "buildOrder":
      return <BuildOrder {...gp} />;
    case "followMap":
      return <FollowMap {...gp} />;
    default:
      return null;
  }
}

/* ─────────────────────────── Dispatcher ────────────────────────────── */

export function QuestionRenderer(props: RendererProps) {
  switch (props.question.kind) {
    case "shortAnswer":
      return <ShortAnswerRenderer {...props} />;
    case "ordering":
    case "arrangeCode":
      return <OrderingRenderer {...props} />;
    case "blockCoding":
      return <BlockCodingRenderer {...props} />;
    case "instructionGame":
      return <InstructionGameRenderer {...props} />;
    case "matching":
      return <MatchingRenderer {...props} />;
    case "memorySequence":
      return <MemorySequenceRenderer {...props} />;
    case "visualSearch":
    case "spotDifference":
      return <VisualSearchRenderer {...props} />;
    default:
      // multipleChoice, trueFalse, chooseOutput, fixSyntax, oddOneOut, patternRecognition
      return <ChoiceRenderer {...props} />;
  }
}

export function hasAnswer(question: Question, value: AnswerValue | undefined) {
  if (value === undefined || value === null) return false;
  switch (question.kind) {
    case "shortAnswer":
      return typeof value === "string" && value.trim().length > 0;
    case "matching": {
      const pairs = question.pairs ?? [];
      const map = value as Record<string, string>;
      return pairs.every((p) => map[p.left]);
    }
    case "memorySequence":
    case "visualSearch":
    case "spotDifference":
    case "ordering":
    case "arrangeCode":
    case "blockCoding":
    case "instructionGame":
      return Array.isArray(value) && value.length > 0;
    default:
      return typeof value === "number";
  }
}
