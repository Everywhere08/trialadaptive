"use client";

import { useMemo } from "react";
import { BarChart3, Timer, TrendingUp, Zap } from "lucide-react";
import { usePlatformStore } from "@/lib/store";
import {
  averageByClass,
  averageByModule,
  difficultyDistribution,
  hardestQuestions,
  learningTrend,
  questionPerformance,
  studentsBySpeed,
} from "@/lib/analytics";
import { useT } from "@/lib/i18n";
import { formatDuration } from "@/lib/utils";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { EmptyState } from "@/components/ui/empty-state";
import { Skeleton } from "@/components/ui/skeleton";
import { Badge } from "@/components/ui/badge";
import { MiniBar } from "@/components/results/charts";
import {
  CartesianGrid,
  Line,
  LineChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";

export default function AnalyticsPage() {
  const { t } = useT();
  const hydrated = usePlatformStore((s) => s.hydrated);
  const results = usePlatformStore((s) => s.results);
  const questions = usePlatformStore((s) => s.questions);

  const data = useMemo(() => {
    const perf = questionPerformance(results, questions);
    return {
      byClass: averageByClass(results),
      byModule: averageByModule(results).map((d) => ({
        ...d,
        name: t(`module.${d.name}.short`),
      })),
      difficulty: difficultyDistribution(results).map((d) => ({
        ...d,
        name: t(`diff.${d.name}`),
      })),
      hardest: hardestQuestions(perf, 5),
      trend: learningTrend(results),
      speed: studentsBySpeed(results),
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [results, questions, t]);

  if (!hydrated) return <Skeleton className="h-96 w-full" />;

  if (!results.length) {
    return (
      <div className="space-y-6">
        <h1 className="text-2xl font-semibold tracking-tight">{t("ana.title")}</h1>
        <EmptyState
          icon={BarChart3}
          title={t("ana.noneTitle")}
          description={t("ana.noneDesc")}
        />
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-semibold tracking-tight">{t("ana.title")}</h1>
        <p className="mt-1 text-sm text-muted-foreground">
          {t("ana.subtitle", { n: results.length })}
        </p>
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2 text-base">
              <TrendingUp className="size-4 text-primary" /> {t("ana.learningTrend")}
            </CardTitle>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={240}>
              <LineChart data={data.trend} margin={{ left: -16, right: 8, top: 8 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" vertical={false} />
                <XAxis dataKey="name" tick={{ fill: "hsl(var(--muted-foreground))", fontSize: 12 }} axisLine={false} tickLine={false} />
                <YAxis domain={[0, 100]} tick={{ fill: "hsl(var(--muted-foreground))", fontSize: 12 }} axisLine={false} tickLine={false} />
                <Tooltip
                  contentStyle={{
                    borderRadius: 12,
                    border: "1px solid hsl(var(--border))",
                    background: "hsl(var(--card))",
                    fontSize: 12,
                  }}
                />
                <Line
                  type="monotone"
                  dataKey="value"
                  stroke="hsl(var(--primary))"
                  strokeWidth={2.5}
                  dot={{ r: 3 }}
                  activeDot={{ r: 5 }}
                />
              </LineChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="text-base">{t("dash.avgByModule")}</CardTitle>
          </CardHeader>
          <CardContent>
            <MiniBar data={data.byModule} />
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="text-base">{t("ana.avgByClass")}</CardTitle>
          </CardHeader>
          <CardContent>
            {data.byClass.length ? (
              <MiniBar data={data.byClass} />
            ) : (
              <p className="py-8 text-center text-sm text-muted-foreground">
                {t("ana.noClasses")}
              </p>
            )}
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="text-base">{t("ana.difficultyDist")}</CardTitle>
          </CardHeader>
          <CardContent>
            <MiniBar data={data.difficulty} />
          </CardContent>
        </Card>
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2 text-base">
              <Zap className="size-4 text-amber-500" /> {t("ana.hardest")}
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            {data.hardest.map((q) => (
              <div key={q.id} className="flex items-center gap-3">
                <div className="min-w-0 flex-1">
                  <p className="truncate text-sm">{q.prompt}</p>
                  <p className="text-xs text-muted-foreground">
                    {t("ana.attemptsSkipped", { a: q.attempts, s: q.skips })}
                  </p>
                </div>
                <Badge variant={q.avgScore >= 60 ? "secondary" : "warning"}>
                  {q.avgScore}%
                </Badge>
              </div>
            ))}
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2 text-base">
              <Timer className="size-4 text-primary" /> {t("ana.fastestSlowest")}
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div>
              <p className="mb-2 text-xs font-medium uppercase text-muted-foreground">
                {t("ana.fastest")}
              </p>
              {data.speed.slice(0, 3).map((r) => (
                <div key={r.id} className="flex items-center justify-between py-1 text-sm">
                  <span>{r.student.name}</span>
                  <span className="tabular-nums text-muted-foreground">
                    {formatDuration(r.durationSeconds)}
                  </span>
                </div>
              ))}
            </div>
            <div>
              <p className="mb-2 text-xs font-medium uppercase text-muted-foreground">
                {t("ana.slowest")}
              </p>
              {data.speed.slice(-3).reverse().map((r) => (
                <div key={r.id} className="flex items-center justify-between py-1 text-sm">
                  <span>{r.student.name}</span>
                  <span className="tabular-nums text-muted-foreground">
                    {formatDuration(r.durationSeconds)}
                  </span>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
