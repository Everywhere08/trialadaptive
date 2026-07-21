"use client";

import {
  Award,
  Brain,
  Clock,
  Lightbulb,
  Sparkles,
  Target,
  TrendingDown,
  TrendingUp,
} from "lucide-react";
import { AssessmentResult, DIMENSION_LABELS, Dimension, MODULE_META, ModuleId } from "@/lib/types";
import { formatDuration } from "@/lib/utils";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { DimensionRadar, ModuleBar } from "./charts";

function scoreTone(score: number) {
  if (score >= 85) return "text-accent";
  if (score >= 60) return "text-primary";
  if (score >= 40) return "text-amber-500";
  return "text-destructive";
}

export function ResultProfile({ result }: { result: AssessmentResult }) {
  const moduleData = (Object.keys(result.moduleScores) as ModuleId[]).map((m) => ({
    name: MODULE_META[m].short,
    score: result.moduleScores[m],
  }));
  const dims = Object.keys(result.dimensionScores) as Dimension[];

  return (
    <div className="space-y-6">
      {/* Hero score */}
      <Card className="overflow-hidden">
        <div className="grid gap-6 p-6 sm:grid-cols-[auto_1fr] sm:items-center sm:p-8">
          <div className="flex items-center gap-5">
            <div className="relative grid size-24 shrink-0 place-items-center">
              <svg className="size-24 -rotate-90" viewBox="0 0 100 100">
                <circle cx="50" cy="50" r="42" fill="none" stroke="hsl(var(--secondary))" strokeWidth="8" />
                <circle
                  cx="50"
                  cy="50"
                  r="42"
                  fill="none"
                  stroke="hsl(var(--primary))"
                  strokeWidth="8"
                  strokeLinecap="round"
                  strokeDasharray={`${(result.overallScore / 100) * 264} 264`}
                />
              </svg>
              <span className="absolute text-2xl font-bold tabular-nums">
                {result.overallScore}
              </span>
            </div>
            <div>
              <p className="text-sm text-muted-foreground">Overall learning index</p>
              <h2 className="text-xl font-semibold">{result.student.name}</h2>
              <p className="text-sm text-muted-foreground">
                {result.student.className} · ID {result.student.studentId}
              </p>
            </div>
          </div>
          <div className="flex flex-wrap gap-2 sm:justify-end">
            {result.learningStyles.map((s) => (
              <Badge key={s} variant="accent" className="gap-1 py-1.5">
                <Sparkles className="size-3" /> {s}
              </Badge>
            ))}
            <Badge variant="secondary" className="gap-1 py-1.5">
              <Clock className="size-3" /> {formatDuration(result.durationSeconds)}
            </Badge>
          </div>
        </div>
      </Card>

      {/* Charts */}
      <div className="grid gap-6 lg:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2 text-base">
              <Brain className="size-4 text-primary" /> Cognitive profile
            </CardTitle>
          </CardHeader>
          <CardContent>
            <DimensionRadar scores={result.dimensionScores} />
          </CardContent>
        </Card>
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2 text-base">
              <Target className="size-4 text-primary" /> Module scores
            </CardTitle>
          </CardHeader>
          <CardContent>
            <ModuleBar data={moduleData} />
          </CardContent>
        </Card>
      </div>

      {/* Dimension bars */}
      <Card>
        <CardHeader>
          <CardTitle className="text-base">Ability breakdown</CardTitle>
        </CardHeader>
        <CardContent className="grid gap-4 sm:grid-cols-2">
          {dims.map((d) => (
            <div key={d}>
              <div className="mb-1.5 flex items-center justify-between text-sm">
                <span className="font-medium">{DIMENSION_LABELS[d]}</span>
                <span className={`tabular-nums font-semibold ${scoreTone(result.dimensionScores[d])}`}>
                  {result.dimensionScores[d]}%
                </span>
              </div>
              <Progress value={result.dimensionScores[d]} />
            </div>
          ))}
        </CardContent>
      </Card>

      {/* Strengths / weaknesses / recs */}
      <div className="grid gap-6 md:grid-cols-3">
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2 text-base">
              <TrendingUp className="size-4 text-accent" /> Strengths
            </CardTitle>
          </CardHeader>
          <CardContent>
            <ul className="space-y-2 text-sm text-muted-foreground">
              {result.strengths.map((s) => (
                <li key={s} className="flex items-start gap-2">
                  <Award className="mt-0.5 size-4 shrink-0 text-accent" /> {s}
                </li>
              ))}
            </ul>
          </CardContent>
        </Card>
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2 text-base">
              <TrendingDown className="size-4 text-amber-500" /> Growth areas
            </CardTitle>
          </CardHeader>
          <CardContent>
            {result.weaknesses.length ? (
              <ul className="space-y-2 text-sm text-muted-foreground">
                {result.weaknesses.map((s) => (
                  <li key={s} className="flex items-start gap-2">
                    <Target className="mt-0.5 size-4 shrink-0 text-amber-500" /> {s}
                  </li>
                ))}
              </ul>
            ) : (
              <p className="text-sm text-muted-foreground">
                Balanced across the board — no clear weak spots.
              </p>
            )}
          </CardContent>
        </Card>
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2 text-base">
              <Lightbulb className="size-4 text-primary" /> Recommendations
            </CardTitle>
          </CardHeader>
          <CardContent>
            <ul className="space-y-2 text-sm text-muted-foreground">
              {result.recommendations.map((s) => (
                <li key={s} className="flex items-start gap-2">
                  <span className="mt-1.5 size-1.5 shrink-0 rounded-full bg-primary" /> {s}
                </li>
              ))}
            </ul>
          </CardContent>
        </Card>
      </div>

      {result.teacherComment && (
        <Card>
          <CardHeader>
            <CardTitle className="text-base">Teacher comment</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-sm text-muted-foreground">{result.teacherComment}</p>
          </CardContent>
        </Card>
      )}
    </div>
  );
}
