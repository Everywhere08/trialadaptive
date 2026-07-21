"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { motion } from "framer-motion";
import { Check, Eye } from "lucide-react";
import { AnswerValue, Question } from "@/lib/types";
import { cn, shuffle } from "@/lib/utils";
import { Textarea } from "@/components/ui/textarea";
import { Select } from "@/components/ui/select";
import { Button } from "@/components/ui/button";
import { SortableList } from "./sortable-list";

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

function ChoiceRenderer({ question, value, onChange }: RendererProps) {
  const mono = CODE_KINDS.has(question.kind);
  return (
    <div className="grid gap-3 sm:grid-cols-2">
      {(question.choices ?? []).map((choice, i) => {
        const selected = value === i;
        return (
          <motion.button
            key={i}
            type="button"
            whileTap={{ scale: 0.98 }}
            onClick={() => onChange(i)}
            aria-pressed={selected}
            className={cn(
              "group relative flex items-center gap-3 rounded-2xl border p-4 text-left transition-all",
              selected
                ? "border-primary bg-primary/5 ring-2 ring-primary/30"
                : "border-border bg-card hover:border-primary/40 hover:bg-secondary/50",
            )}
          >
            <span
              className={cn(
                "grid size-6 shrink-0 place-items-center rounded-full border text-xs font-semibold transition-colors",
                selected
                  ? "border-primary bg-primary text-primary-foreground"
                  : "border-border text-muted-foreground",
              )}
            >
              {selected ? <Check className="size-3.5" /> : String.fromCharCode(65 + i)}
            </span>
            <span className={cn("text-sm", mono && "font-mono")}>{choice}</span>
          </motion.button>
        );
      })}
    </div>
  );
}

/* ─────────────────────────── Short answer ──────────────────────────── */

function ShortAnswerRenderer({ question, value, onChange }: RendererProps) {
  const text = typeof value === "string" ? value : "";
  return (
    <div>
      <Textarea
        value={text}
        onChange={(e) => onChange(e.target.value)}
        placeholder="Type your answer in your own words…"
        className="min-h-[140px]"
        aria-label="Your answer"
      />
      <p className="mt-2 text-xs text-muted-foreground">
        {question.hints?.length
          ? `Hint: ${question.hints[0]}`
          : "Tip: include the key ideas, not just one word."}
      </p>
    </div>
  );
}

/* ─────────────────────────── Ordering / code ───────────────────────── */

function OrderingRenderer({ question, value, onChange }: RendererProps) {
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
      <p className="mb-3 text-xs text-muted-foreground">
        Drag the blocks into the correct order.
      </p>
      <SortableList items={current} onReorder={onChange} mono={mono} />
    </div>
  );
}

/* ─────────────────────────── Matching ──────────────────────────────── */

function MatchingRenderer({ question, value, onChange }: RendererProps) {
  const pairs = question.pairs ?? [];
  const map = (value as Record<string, string>) ?? {};
  const rights = useMemo(
    () => shuffle(pairs.map((p) => p.right)),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [question.id],
  );
  return (
    <div className="space-y-3">
      {pairs.map((p) => (
        <div
          key={p.left}
          className="flex flex-col gap-2 rounded-xl border border-border bg-card p-3 sm:flex-row sm:items-center"
        >
          <span className="flex-1 text-sm font-medium">{p.left}</span>
          <Select
            className="sm:w-64"
            value={map[p.left] ?? ""}
            onChange={(e) => onChange({ ...map, [p.left]: e.target.value })}
            aria-label={`Match for ${p.left}`}
          >
            <option value="">Select a match…</option>
            {rights.map((r) => (
              <option key={r} value={r}>
                {r}
              </option>
            ))}
          </Select>
        </div>
      ))}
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
        <p className="text-sm text-muted-foreground">Memorise this order…</p>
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
        <p className="text-sm text-muted-foreground">
          Now tap the symbols in the same order.
        </p>
        <Button variant="ghost" size="sm" onClick={replay}>
          <Eye className="size-4" /> Show again
        </Button>
      </div>

      <div className="flex min-h-[64px] flex-wrap items-center gap-2 rounded-2xl border border-dashed border-border bg-secondary/40 p-3">
        {answer.length === 0 && (
          <span className="text-sm text-muted-foreground">
            Your sequence appears here…
          </span>
        )}
        {answer.map((s, i) => (
          <span
            key={i}
            className="grid size-11 place-items-center rounded-xl bg-card text-2xl shadow-sm"
          >
            {s}
          </span>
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
          Clear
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
        Found {selected.filter((s) => targets.includes(s)).length} / {targets.length}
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

/* ─────────────────────────── Dispatcher ────────────────────────────── */

export function QuestionRenderer(props: RendererProps) {
  switch (props.question.kind) {
    case "shortAnswer":
      return <ShortAnswerRenderer {...props} />;
    case "ordering":
    case "arrangeCode":
    case "blockCoding":
      return <OrderingRenderer {...props} />;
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
      return Array.isArray(value) && value.length > 0;
    default:
      return typeof value === "number";
  }
}
