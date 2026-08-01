"use client";

/**
 * Content preview / QA page — renders EVERY question from the source question
 * bank (SEED_QUESTIONS, not the persisted store) grouped by module, with its
 * media stimulus (including the YouTube video card) shown. A sticky section
 * navigation lets you jump straight to any module or question.
 *
 * Because it reads the source bank directly, it always reflects the latest
 * code even if a device's localStorage still holds a stale bank — handy for
 * verifying content like the Speed Maximus video card.
 */

import { useMemo, useState } from "react";
import Link from "next/link";
import { SEED_QUESTIONS } from "@/data/questionBank";
import { MediaStimulus } from "@/components/assessment/media-stimulus";
import { Badge } from "@/components/ui/badge";
import { useT, useLang, localizeQuestion } from "@/lib/i18n";
import { ModuleId, Question } from "@/lib/types";
import { CheckCircle2 } from "lucide-react";

const MODULE_ORDER: ModuleId[] = ["context", "instructions"];

/** Human label for the question's answer shape when there are no choices. */
function kindNote(q: Question): string | null {
  switch (q.kind) {
    case "instructionGame":
      return `Interactive minigame (${q.game?.game ?? "game"}) — play it in the assessment.`;
    case "shortAnswer":
      return "Short-answer (typed response).";
    case "memorySequence":
    case "visualSearch":
    case "spotDifference":
      return "Interactive focus activity — play it in the assessment.";
    default:
      return null;
  }
}

export default function PreviewPage() {
  const { t } = useT();
  const lang = useLang();
  const [mode, setMode] = useState<"kids" | "teens" | "all">("all");

  const grouped = useMemo(() => {
    return MODULE_ORDER.map((m) => ({
      module: m,
      questions: SEED_QUESTIONS.filter(
        (q) =>
          q.module === m &&
          (mode === "all" || !q.modes || q.modes.includes(mode)),
      ).map((q) => localizeQuestion(q, lang)),
    }));
  }, [lang, mode]);

  const total = grouped.reduce((n, g) => n + g.questions.length, 0);

  return (
    <div className="mx-auto min-h-screen max-w-3xl px-4 py-8">
      {/* Sticky section navigation */}
      <div className="sticky top-0 z-20 -mx-4 mb-8 border-b border-border bg-background/85 px-4 py-3 backdrop-blur">
        <div className="mb-2 flex items-center justify-between gap-3">
          <h1 className="text-lg font-extrabold">Content preview</h1>
          <span className="text-xs text-muted-foreground">{total} questions</span>
        </div>
        <div className="flex flex-wrap items-center gap-2">
          {grouped.map((g) => (
            <a
              key={g.module}
              href={`#mod-${g.module}`}
              className="rounded-full border border-border bg-secondary/60 px-3 py-1 text-xs font-bold hover:bg-secondary"
            >
              {t(`module.${g.module}.short`)}{" "}
              <span className="text-muted-foreground">({g.questions.length})</span>
            </a>
          ))}
          <div className="ml-auto flex items-center gap-1">
            {(["all", "kids", "teens"] as const).map((m) => (
              <button
                key={m}
                onClick={() => setMode(m)}
                className={`rounded-full px-3 py-1 text-xs font-bold capitalize transition ${
                  mode === m
                    ? "bg-primary text-primary-foreground"
                    : "border border-border text-muted-foreground hover:bg-secondary"
                }`}
              >
                {m}
              </button>
            ))}
          </div>
        </div>
      </div>

      {grouped.map((g) => (
        <section key={g.module} id={`mod-${g.module}`} className="mb-12 scroll-mt-28">
          <div className="mb-4 flex items-baseline gap-2">
            <h2 className="text-2xl font-extrabold">{t(`module.${g.module}.title`)}</h2>
            <span className="text-sm text-muted-foreground">
              {g.questions.length} questions
            </span>
          </div>

          {g.questions.map((q, i) => {
            const note = kindNote(q);
            const correct = Array.isArray(q.correct) ? q.correct : [q.correct];
            return (
              <article
                key={q.id}
                id={`q-${q.id}`}
                className="mb-5 scroll-mt-28 rounded-2xl border border-border bg-card p-5 shadow-sm sm:p-6"
              >
                <div className="mb-3 flex flex-wrap items-center gap-2">
                  <Badge variant="secondary" className="font-bold">
                    {i + 1}
                  </Badge>
                  <Badge variant="outline">{t(`diff.${q.difficulty}`)}</Badge>
                  <Badge variant="outline" className="text-muted-foreground">
                    {q.category}
                  </Badge>
                  {q.modes && (
                    <Badge variant="outline" className="text-primary">
                      {q.modes.join(" / ")}
                    </Badge>
                  )}
                  <code className="ml-auto text-[11px] text-muted-foreground">{q.id}</code>
                </div>

                <MediaStimulus question={q} />

                <p className="mb-4 whitespace-pre-wrap text-lg font-bold leading-relaxed">
                  {q.prompt}
                </p>

                {q.choices && q.choices.length > 0 && (
                  <ul className="space-y-1.5">
                    {q.choices.map((c, idx) => {
                      const isCorrect = correct.includes(idx);
                      return (
                        <li
                          key={idx}
                          className={`flex items-center gap-2 rounded-lg border px-3 py-2 text-sm ${
                            isCorrect
                              ? "border-emerald-500/50 bg-emerald-500/10 font-semibold"
                              : "border-border"
                          }`}
                        >
                          <span className="grid size-5 shrink-0 place-items-center rounded-full bg-secondary text-xs font-bold">
                            {String.fromCharCode(65 + idx)}
                          </span>
                          {c}
                          {isCorrect && (
                            <CheckCircle2 className="ml-auto size-4 text-emerald-600" />
                          )}
                        </li>
                      );
                    })}
                  </ul>
                )}

                {note && (
                  <p className="rounded-lg border border-dashed border-border bg-secondary/40 px-3 py-2 text-sm text-muted-foreground">
                    {note}
                  </p>
                )}
              </article>
            );
          })}
        </section>
      ))}

      <div className="pb-16 text-center text-sm text-muted-foreground">
        <Link href="/" className="font-semibold text-primary hover:underline">
          ← Back home
        </Link>
      </div>
    </div>
  );
}
