"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { useParams } from "next/navigation";
import { ArrowLeft, Check, Printer, Save, X } from "lucide-react";
import { usePlatformStore } from "@/lib/store";
import { describeAnswer, describeCorrect } from "@/lib/describe";
import { useT, useLang, localizeQuestion } from "@/lib/i18n";
import { formatDuration } from "@/lib/utils";
import { ResultProfile } from "@/components/results/result-profile";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Badge } from "@/components/ui/badge";
import { Skeleton } from "@/components/ui/skeleton";

export default function ResultDetailPage() {
  const params = useParams<{ id: string }>();
  const { t } = useT();
  const lang = useLang();
  const hydrated = usePlatformStore((s) => s.hydrated);
  const result = usePlatformStore((s) =>
    s.results.find((r) => r.id === params.id),
  );
  const questions = usePlatformStore((s) => s.questions);
  const overrideScore = usePlatformStore((s) => s.overrideScore);
  const updateResult = usePlatformStore((s) => s.updateResult);

  const [comment, setComment] = useState("");
  const [savedComment, setSavedComment] = useState(false);

  const questionById = useMemo(
    () => new Map(questions.map((q) => [q.id, localizeQuestion(q, lang)])),
    [questions, lang],
  );

  if (!hydrated) return <Skeleton className="h-96 w-full" />;

  if (!result) {
    return (
      <div className="py-16 text-center">
        <p className="text-muted-foreground">{t("resd.notFound")}</p>
        <Link href="/teacher/results" className="mt-4 inline-block">
          <Button variant="outline">
            <ArrowLeft className="size-4" /> {t("resd.backToResults")}
          </Button>
        </Link>
      </div>
    );
  }

  const saveComment = () => {
    updateResult(result.id, { teacherComment: comment || result.teacherComment });
    setSavedComment(true);
    setTimeout(() => setSavedComment(false), 1800);
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between no-print">
        <Link href="/teacher/results">
          <Button variant="ghost" size="sm">
            <ArrowLeft className="size-4" /> {t("common.back")}
          </Button>
        </Link>
        <Button variant="outline" size="sm" onClick={() => window.print()}>
          <Printer className="size-4" /> {t("resd.printReport")}
        </Button>
      </div>

      <ResultProfile result={result} />

      {/* Teacher comment */}
      <Card className="no-print">
        <CardHeader>
          <CardTitle className="text-base">{t("rp.teacherComment")}</CardTitle>
        </CardHeader>
        <CardContent className="space-y-3">
          <Textarea
            placeholder={result.teacherComment ?? t("resd.commentPlaceholder")}
            value={comment}
            onChange={(e) => setComment(e.target.value)}
          />
          <Button onClick={saveComment} size="sm">
            <Save className="size-4" />
            {savedComment ? t("resd.saved") : t("resd.saveComment")}
          </Button>
        </CardContent>
      </Card>

      {/* Answer review */}
      <Card>
        <CardHeader>
          <CardTitle className="text-base">
            {t("resd.answerReview")} ({result.answers.length})
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          {result.answers.map((a, i) => {
            const q = questionById.get(a.questionId);
            const effective = a.manualScore ?? a.autoScore;
            return (
              <div
                key={`${a.questionId}-${i}`}
                className="rounded-2xl border border-border p-4"
              >
                <div className="mb-2 flex flex-wrap items-center gap-2">
                  <Badge variant="secondary">{t(`module.${a.module}.short`)}</Badge>
                  <Badge variant="outline">{t(`diff.${a.difficulty}`)}</Badge>
                  {a.correct ? (
                    <Badge variant="accent" className="gap-1">
                      <Check className="size-3" /> {t("resd.correct")}
                    </Badge>
                  ) : (
                    <Badge variant="destructive" className="gap-1">
                      <X className="size-3" /> {t("resd.review")}
                    </Badge>
                  )}
                  <span className="ml-auto text-xs text-muted-foreground">
                    {t("resd.stats", {
                      time: a.timeSpent,
                      mis: a.misclicks,
                      ret: a.retries,
                    })}
                  </span>
                </div>

                <p className="whitespace-pre-wrap text-sm font-medium">
                  {q?.prompt ?? a.questionId}
                </p>

                <div className="mt-3 grid gap-3 text-sm sm:grid-cols-2">
                  <div className="rounded-xl bg-secondary/50 p-3">
                    <p className="text-xs font-medium text-muted-foreground">
                      {t("resd.studentAnswer")}
                    </p>
                    <p className="mt-1 whitespace-pre-wrap">
                      {q ? describeAnswer(q, a.value, t) : String(a.value)}
                    </p>
                  </div>
                  <div className="rounded-xl bg-accent/5 p-3">
                    <p className="text-xs font-medium text-muted-foreground">
                      {t("resd.idealCorrect")}
                    </p>
                    <p className="mt-1 whitespace-pre-wrap">
                      {q ? describeCorrect(q, t) : "—"}
                    </p>
                  </div>
                </div>

                {q?.explanation && (
                  <p className="mt-2 text-xs text-muted-foreground">
                    <span className="font-medium">{t("resd.why")}</span>{" "}
                    {q.explanation}
                  </p>
                )}

                <div className="mt-3 flex flex-wrap items-center gap-3">
                  <span className="text-xs text-muted-foreground">
                    {t("resd.autoScore")}{" "}
                    <span className="font-semibold text-foreground">
                      {a.autoScore}%
                    </span>
                  </span>
                  <div className="flex items-center gap-2">
                    <span className="text-xs text-muted-foreground">
                      {t("resd.override")}
                    </span>
                    <Input
                      type="number"
                      min={0}
                      max={100}
                      defaultValue={a.manualScore ?? ""}
                      placeholder="—"
                      className="h-9 w-20"
                      onBlur={(e) => {
                        const v = e.target.value.trim();
                        overrideScore(
                          result.id,
                          a.questionId,
                          v === "" ? null : Math.max(0, Math.min(100, Number(v))),
                        );
                      }}
                    />
                    <Badge variant={effective >= 60 ? "accent" : "warning"}>
                      {t("resd.final", { v: effective })}
                    </Badge>
                  </div>
                </div>
              </div>
            );
          })}
        </CardContent>
      </Card>
    </div>
  );
}
