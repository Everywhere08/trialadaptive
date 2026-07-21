"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { useParams } from "next/navigation";
import { ArrowLeft, Check, Printer, Save, X } from "lucide-react";
import { usePlatformStore } from "@/lib/store";
import { describeAnswer, describeCorrect } from "@/lib/describe";
import { formatDuration } from "@/lib/utils";
import { MODULE_META } from "@/lib/types";
import { ResultProfile } from "@/components/results/result-profile";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Badge } from "@/components/ui/badge";
import { Skeleton } from "@/components/ui/skeleton";

export default function ResultDetailPage() {
  const params = useParams<{ id: string }>();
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
    () => new Map(questions.map((q) => [q.id, q])),
    [questions],
  );

  if (!hydrated) return <Skeleton className="h-96 w-full" />;

  if (!result) {
    return (
      <div className="py-16 text-center">
        <p className="text-muted-foreground">Result not found.</p>
        <Link href="/teacher/results" className="mt-4 inline-block">
          <Button variant="outline">
            <ArrowLeft className="size-4" /> Back to results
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
            <ArrowLeft className="size-4" /> Back
          </Button>
        </Link>
        <Button variant="outline" size="sm" onClick={() => window.print()}>
          <Printer className="size-4" /> Print report
        </Button>
      </div>

      <ResultProfile result={result} />

      {/* Teacher comment */}
      <Card className="no-print">
        <CardHeader>
          <CardTitle className="text-base">Teacher comment</CardTitle>
        </CardHeader>
        <CardContent className="space-y-3">
          <Textarea
            placeholder={
              result.teacherComment ?? "Add feedback for this student's report…"
            }
            value={comment}
            onChange={(e) => setComment(e.target.value)}
          />
          <Button onClick={saveComment} size="sm">
            <Save className="size-4" />
            {savedComment ? "Saved!" : "Save comment"}
          </Button>
        </CardContent>
      </Card>

      {/* Answer review */}
      <Card>
        <CardHeader>
          <CardTitle className="text-base">
            Answer review ({result.answers.length})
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
                  <Badge variant="secondary">{MODULE_META[a.module].short}</Badge>
                  <Badge variant="outline">{a.difficulty}</Badge>
                  {a.correct ? (
                    <Badge variant="accent" className="gap-1">
                      <Check className="size-3" /> Correct
                    </Badge>
                  ) : (
                    <Badge variant="destructive" className="gap-1">
                      <X className="size-3" /> Review
                    </Badge>
                  )}
                  <span className="ml-auto text-xs text-muted-foreground">
                    {a.timeSpent}s · {a.misclicks} misclicks · {a.retries} retries
                  </span>
                </div>

                <p className="whitespace-pre-wrap text-sm font-medium">
                  {q?.prompt ?? a.questionId}
                </p>

                <div className="mt-3 grid gap-3 text-sm sm:grid-cols-2">
                  <div className="rounded-xl bg-secondary/50 p-3">
                    <p className="text-xs font-medium text-muted-foreground">
                      Student answer
                    </p>
                    <p className="mt-1 whitespace-pre-wrap">
                      {q ? describeAnswer(q, a.value) : String(a.value)}
                    </p>
                  </div>
                  <div className="rounded-xl bg-accent/5 p-3">
                    <p className="text-xs font-medium text-muted-foreground">
                      Ideal / correct
                    </p>
                    <p className="mt-1 whitespace-pre-wrap">
                      {q ? describeCorrect(q) : "—"}
                    </p>
                  </div>
                </div>

                {q?.explanation && (
                  <p className="mt-2 text-xs text-muted-foreground">
                    <span className="font-medium">Why:</span> {q.explanation}
                  </p>
                )}

                <div className="mt-3 flex flex-wrap items-center gap-3">
                  <span className="text-xs text-muted-foreground">
                    Auto score:{" "}
                    <span className="font-semibold text-foreground">
                      {a.autoScore}%
                    </span>
                  </span>
                  <div className="flex items-center gap-2">
                    <span className="text-xs text-muted-foreground">
                      Override:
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
                      Final {effective}%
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
