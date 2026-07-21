"use client";

import { useEffect, useState } from "react";
import {
  Difficulty,
  Dimension,
  DIMENSION_LABELS,
  ModuleId,
  Question,
  QuestionKind,
} from "@/lib/types";
import { uid } from "@/lib/utils";
import { Modal } from "@/components/ui/modal";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Select } from "@/components/ui/select";
import { Badge } from "@/components/ui/badge";

const KIND_BY_MODULE: Record<ModuleId, { value: QuestionKind; label: string }[]> = {
  context: [
    { value: "multipleChoice", label: "Multiple choice" },
    { value: "trueFalse", label: "True / False" },
    { value: "shortAnswer", label: "Short answer (keyword-scored)" },
    { value: "ordering", label: "Ordering" },
    { value: "matching", label: "Matching" },
  ],
  instructions: [
    { value: "chooseOutput", label: "Choose output" },
    { value: "fixSyntax", label: "Fix syntax" },
    { value: "arrangeCode", label: "Arrange code" },
    { value: "blockCoding", label: "Block coding (kids)" },
  ],
  focus: [
    { value: "patternRecognition", label: "Pattern recognition" },
    { value: "oddOneOut", label: "Odd one out" },
    { value: "memorySequence", label: "Memory sequence" },
    { value: "visualSearch", label: "Visual search" },
  ],
};

const ALL_DIMENSIONS = Object.keys(DIMENSION_LABELS) as Dimension[];
const lines = (s: string) => s.split("\n").map((l) => l.trimEnd()).filter(Boolean);
const toText = (arr?: string[]) => (arr ?? []).join("\n");

function emptyQuestion(): Question {
  return {
    id: uid("q"),
    module: "context",
    kind: "multipleChoice",
    difficulty: "medium",
    category: "General",
    tags: [],
    points: 10,
    prompt: "",
    choices: ["", ""],
    correct: 0,
    dimensions: ["context"],
  };
}

export function QuestionEditor({
  open,
  onClose,
  initial,
  onSave,
}: {
  open: boolean;
  onClose: () => void;
  initial: Question | null;
  onSave: (q: Question) => void;
}) {
  const [draft, setDraft] = useState<Question>(emptyQuestion());

  useEffect(() => {
    if (open) setDraft(initial ? { ...initial } : emptyQuestion());
  }, [open, initial]);

  const set = <K extends keyof Question>(key: K, val: Question[K]) =>
    setDraft((d) => ({ ...d, [key]: val }));

  const choiceKind = [
    "multipleChoice",
    "trueFalse",
    "chooseOutput",
    "fixSyntax",
    "oddOneOut",
    "patternRecognition",
  ].includes(draft.kind);
  const seqKind = ["ordering", "arrangeCode", "blockCoding"].includes(draft.kind);
  const isMatching = draft.kind === "matching";
  const isShort = draft.kind === "shortAnswer";
  const isActivity = ["memorySequence", "visualSearch"].includes(draft.kind);

  const toggleDim = (d: Dimension) => {
    const has = draft.dimensions.includes(d);
    set(
      "dimensions",
      has ? draft.dimensions.filter((x) => x !== d) : [...draft.dimensions, d],
    );
  };

  const save = () => {
    if (!draft.prompt.trim()) return;
    onSave(draft);
    onClose();
  };

  return (
    <Modal
      open={open}
      onClose={onClose}
      title={initial ? "Edit question" : "New question"}
      className="max-w-2xl"
    >
      <div className="space-y-5">
        {/* Meta row */}
        <div className="grid gap-3 sm:grid-cols-3">
          <div className="space-y-1.5">
            <Label>Module</Label>
            <Select
              value={draft.module}
              onChange={(e) => {
                const mod = e.target.value as ModuleId;
                set("module", mod);
                set("kind", KIND_BY_MODULE[mod][0].value);
              }}
            >
              <option value="context">Context</option>
              <option value="instructions">Instructions</option>
              <option value="focus">Focus</option>
            </Select>
          </div>
          <div className="space-y-1.5">
            <Label>Type</Label>
            <Select
              value={draft.kind}
              onChange={(e) => set("kind", e.target.value as QuestionKind)}
            >
              {KIND_BY_MODULE[draft.module].map((k) => (
                <option key={k.value} value={k.value}>
                  {k.label}
                </option>
              ))}
            </Select>
          </div>
          <div className="space-y-1.5">
            <Label>Difficulty</Label>
            <Select
              value={draft.difficulty}
              onChange={(e) => set("difficulty", e.target.value as Difficulty)}
            >
              <option value="easy">Easy</option>
              <option value="medium">Medium</option>
              <option value="hard">Hard</option>
              <option value="expert">Expert</option>
            </Select>
          </div>
        </div>

        <div className="space-y-1.5">
          <Label>Prompt</Label>
          <Textarea
            value={draft.prompt}
            onChange={(e) => set("prompt", e.target.value)}
            placeholder="The question text (code allowed, newlines preserved)…"
          />
        </div>

        {/* Media */}
        <div className="grid gap-3 sm:grid-cols-3">
          <div className="space-y-1.5">
            <Label>Media type</Label>
            <Select
              value={draft.media?.type ?? ""}
              onChange={(e) => {
                const t = e.target.value;
                if (!t) set("media", undefined);
                else
                  set("media", {
                    type: t as "youtube" | "image" | "reading",
                    src: draft.media?.src ?? "",
                    caption: draft.media?.caption,
                  });
              }}
            >
              <option value="">None</option>
              <option value="youtube">YouTube ID</option>
              <option value="image">Image URL</option>
              <option value="reading">Reading passage</option>
            </Select>
          </div>
          {draft.media && (
            <div className="space-y-1.5 sm:col-span-2">
              <Label>
                {draft.media.type === "youtube"
                  ? "YouTube video ID"
                  : draft.media.type === "image"
                    ? "Image URL"
                    : "Passage text"}
              </Label>
              <Input
                value={draft.media.src}
                onChange={(e) =>
                  set("media", { ...draft.media!, src: e.target.value })
                }
                placeholder={
                  draft.media.type === "youtube" ? "e.g. aircAruvnKk" : "…"
                }
              />
            </div>
          )}
        </div>

        {/* Choices */}
        {choiceKind && (
          <div className="space-y-2">
            <Label>Choices (mark the correct one)</Label>
            {(draft.choices ?? []).map((c, i) => (
              <div key={i} className="flex items-center gap-2">
                <input
                  type="radio"
                  name="correct"
                  checked={draft.correct === i}
                  onChange={() => set("correct", i)}
                  className="size-4 accent-[hsl(var(--primary))]"
                />
                <Input
                  value={c}
                  onChange={(e) => {
                    const next = [...(draft.choices ?? [])];
                    next[i] = e.target.value;
                    set("choices", next);
                  }}
                  placeholder={`Choice ${i + 1}`}
                />
                <Button
                  variant="ghost"
                  size="icon"
                  onClick={() => {
                    const next = (draft.choices ?? []).filter((_, j) => j !== i);
                    set("choices", next);
                    if (draft.correct === i) set("correct", 0);
                  }}
                >
                  ✕
                </Button>
              </div>
            ))}
            <Button
              variant="outline"
              size="sm"
              onClick={() => set("choices", [...(draft.choices ?? []), ""])}
            >
              + Add choice
            </Button>
          </div>
        )}

        {/* Sequence */}
        {seqKind && (
          <div className="space-y-1.5">
            <Label>Items in CORRECT order (one per line)</Label>
            <Textarea
              value={toText(draft.sequence)}
              onChange={(e) => set("sequence", lines(e.target.value))}
              className="font-mono text-sm"
            />
          </div>
        )}

        {/* Matching */}
        {isMatching && (
          <div className="space-y-1.5">
            <Label>Pairs — one per line as "left | right"</Label>
            <Textarea
              value={(draft.pairs ?? []).map((p) => `${p.left} | ${p.right}`).join("\n")}
              onChange={(e) =>
                set(
                  "pairs",
                  lines(e.target.value).map((l) => {
                    const [left, right] = l.split("|");
                    return { left: (left ?? "").trim(), right: (right ?? "").trim() };
                  }),
                )
              }
            />
          </div>
        )}

        {/* Short answer scoring */}
        {isShort && (
          <div className="space-y-3">
            <div className="space-y-1.5">
              <Label>Ideal answer</Label>
              <Textarea
                value={draft.idealAnswer ?? ""}
                onChange={(e) => set("idealAnswer", e.target.value)}
              />
            </div>
            <div className="grid gap-3 sm:grid-cols-2">
              <div className="space-y-1.5">
                <Label>Keywords (one per line)</Label>
                <Textarea
                  value={toText(draft.keywords)}
                  onChange={(e) => set("keywords", lines(e.target.value))}
                />
              </div>
              <div className="space-y-1.5">
                <Label>Alt. keywords (one per line)</Label>
                <Textarea
                  value={toText(draft.altKeywords)}
                  onChange={(e) => set("altKeywords", lines(e.target.value))}
                />
              </div>
            </div>
          </div>
        )}

        {/* Activity (advanced JSON) */}
        {isActivity && (
          <div className="space-y-1.5">
            <Label>Activity payload (JSON)</Label>
            <Textarea
              value={JSON.stringify(draft.activity ?? {}, null, 2)}
              onChange={(e) => {
                try {
                  set("activity", JSON.parse(e.target.value));
                } catch {
                  /* keep typing */
                }
              }}
              className="font-mono text-xs"
            />
            <p className="text-xs text-muted-foreground">
              e.g. {`{ "variant": "sequence", "symbols": ["🔵","🟢"], "sequence": ["🔵","🟢"] }`}
            </p>
          </div>
        )}

        {/* Common fields */}
        <div className="grid gap-3 sm:grid-cols-3">
          <div className="space-y-1.5">
            <Label>Category</Label>
            <Input
              value={draft.category}
              onChange={(e) => set("category", e.target.value)}
            />
          </div>
          <div className="space-y-1.5">
            <Label>Points</Label>
            <Input
              type="number"
              value={draft.points}
              onChange={(e) => set("points", Number(e.target.value))}
            />
          </div>
          <div className="space-y-1.5">
            <Label>Time limit (s)</Label>
            <Input
              type="number"
              value={draft.timeLimit ?? ""}
              onChange={(e) =>
                set("timeLimit", e.target.value ? Number(e.target.value) : undefined)
              }
              placeholder="none"
            />
          </div>
        </div>

        <div className="space-y-1.5">
          <Label>Tags (comma separated)</Label>
          <Input
            value={draft.tags.join(", ")}
            onChange={(e) =>
              set(
                "tags",
                e.target.value
                  .split(",")
                  .map((t) => t.trim())
                  .filter(Boolean),
              )
            }
          />
        </div>

        <div className="space-y-1.5">
          <Label>Explanation</Label>
          <Textarea
            value={draft.explanation ?? ""}
            onChange={(e) => set("explanation", e.target.value)}
          />
        </div>

        {/* Dimensions */}
        <div className="space-y-2">
          <Label>Cognitive dimensions measured</Label>
          <div className="flex flex-wrap gap-2">
            {ALL_DIMENSIONS.map((d) => {
              const active = draft.dimensions.includes(d);
              return (
                <button
                  key={d}
                  type="button"
                  onClick={() => toggleDim(d)}
                  className="focus:outline-none"
                >
                  <Badge variant={active ? "default" : "outline"}>
                    {DIMENSION_LABELS[d]}
                  </Badge>
                </button>
              );
            })}
          </div>
        </div>

        <div className="flex justify-end gap-2 border-t border-border pt-4">
          <Button variant="outline" onClick={onClose}>
            Cancel
          </Button>
          <Button onClick={save} disabled={!draft.prompt.trim()}>
            Save question
          </Button>
        </div>
      </div>
    </Modal>
  );
}
