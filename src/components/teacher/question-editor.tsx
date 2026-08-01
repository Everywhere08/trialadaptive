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
import { useT } from "@/lib/i18n";
import { Modal } from "@/components/ui/modal";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Select } from "@/components/ui/select";
import { Badge } from "@/components/ui/badge";

const KIND_BY_MODULE: Record<ModuleId, QuestionKind[]> = {
  context: ["multipleChoice", "trueFalse", "shortAnswer", "ordering", "matching"],
  instructions: ["chooseOutput", "fixSyntax", "arrangeCode", "blockCoding"],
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
  const { t } = useT();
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
      title={initial ? t("qed.editTitle") : t("qed.newTitle")}
      className="max-w-2xl"
    >
      <div className="space-y-5">
        {/* Meta row */}
        <div className="grid gap-3 sm:grid-cols-3">
          <div className="space-y-1.5">
            <Label>{t("qed.module")}</Label>
            <Select
              value={draft.module}
              onChange={(e) => {
                const mod = e.target.value as ModuleId;
                set("module", mod);
                set("kind", KIND_BY_MODULE[mod][0]);
              }}
            >
              <option value="context">{t("module.context.short")}</option>
              <option value="instructions">{t("module.instructions.short")}</option>
            </Select>
          </div>
          <div className="space-y-1.5">
            <Label>{t("qed.type")}</Label>
            <Select
              value={draft.kind}
              onChange={(e) => set("kind", e.target.value as QuestionKind)}
            >
              {KIND_BY_MODULE[draft.module].map((k) => (
                <option key={k} value={k}>
                  {t(`qed.kind.${k}`)}
                </option>
              ))}
            </Select>
          </div>
          <div className="space-y-1.5">
            <Label>{t("qed.difficulty")}</Label>
            <Select
              value={draft.difficulty}
              onChange={(e) => set("difficulty", e.target.value as Difficulty)}
            >
              <option value="easy">{t("diff.easy")}</option>
              <option value="medium">{t("diff.medium")}</option>
              <option value="hard">{t("diff.hard")}</option>
              <option value="expert">{t("diff.expert")}</option>
            </Select>
          </div>
        </div>

        <div className="space-y-1.5">
          <Label>{t("qed.prompt")}</Label>
          <Textarea
            value={draft.prompt}
            onChange={(e) => set("prompt", e.target.value)}
            placeholder={t("qed.promptPh")}
          />
        </div>

        {/* Media */}
        <div className="grid gap-3 sm:grid-cols-3">
          <div className="space-y-1.5">
            <Label>{t("qed.mediaType")}</Label>
            <Select
              value={draft.media?.type ?? ""}
              onChange={(e) => {
                const val = e.target.value;
                if (!val) set("media", undefined);
                else
                  set("media", {
                    type: val as "youtube" | "image" | "reading",
                    src: draft.media?.src ?? "",
                    caption: draft.media?.caption,
                  });
              }}
            >
              <option value="">{t("qed.mediaNone")}</option>
              <option value="youtube">{t("qed.mediaYoutube")}</option>
              <option value="image">{t("qed.mediaImage")}</option>
              <option value="reading">{t("qed.mediaReading")}</option>
            </Select>
          </div>
          {draft.media && (
            <div className="space-y-1.5 sm:col-span-2">
              <Label>
                {draft.media.type === "youtube"
                  ? t("qed.ytId")
                  : draft.media.type === "image"
                    ? t("qed.imgUrl")
                    : t("qed.passageText")}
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
            <Label>{t("qed.choices")}</Label>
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
                  placeholder={t("qed.choiceN", { n: i + 1 })}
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
              {t("qed.addChoice")}
            </Button>
          </div>
        )}

        {/* Sequence */}
        {seqKind && (
          <div className="space-y-1.5">
            <Label>{t("qed.seqOrder")}</Label>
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
            <Label>{t("qed.pairs")}</Label>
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
              <Label>{t("qed.idealAnswer")}</Label>
              <Textarea
                value={draft.idealAnswer ?? ""}
                onChange={(e) => set("idealAnswer", e.target.value)}
              />
            </div>
            <div className="grid gap-3 sm:grid-cols-2">
              <div className="space-y-1.5">
                <Label>{t("qed.keywords")}</Label>
                <Textarea
                  value={toText(draft.keywords)}
                  onChange={(e) => set("keywords", lines(e.target.value))}
                />
              </div>
              <div className="space-y-1.5">
                <Label>{t("qed.altKeywords")}</Label>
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
            <Label>{t("qed.activityJson")}</Label>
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
            <Label>{t("qed.category")}</Label>
            <Input
              value={draft.category}
              onChange={(e) => set("category", e.target.value)}
            />
          </div>
          <div className="space-y-1.5">
            <Label>{t("qed.points")}</Label>
            <Input
              type="number"
              value={draft.points}
              onChange={(e) => set("points", Number(e.target.value))}
            />
          </div>
          <div className="space-y-1.5">
            <Label>{t("qed.timeLimit")}</Label>
            <Input
              type="number"
              value={draft.timeLimit ?? ""}
              onChange={(e) =>
                set("timeLimit", e.target.value ? Number(e.target.value) : undefined)
              }
              placeholder={t("qed.timeNone")}
            />
          </div>
        </div>

        <div className="space-y-1.5">
          <Label>{t("qed.tags")}</Label>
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
          <Label>{t("qed.explanation")}</Label>
          <Textarea
            value={draft.explanation ?? ""}
            onChange={(e) => set("explanation", e.target.value)}
          />
        </div>

        {/* Dimensions */}
        <div className="space-y-2">
          <Label>{t("qed.dimensions")}</Label>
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
                    {t(`dim.${d}`)}
                  </Badge>
                </button>
              );
            })}
          </div>
        </div>

        <div className="flex justify-end gap-2 border-t border-border pt-4">
          <Button variant="outline" onClick={onClose}>
            {t("common.cancel")}
          </Button>
          <Button onClick={save} disabled={!draft.prompt.trim()}>
            {t("qed.saveQuestion")}
          </Button>
        </div>
      </div>
    </Modal>
  );
}
