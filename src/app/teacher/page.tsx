"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import {
  ArrowUpRight,
  Gauge,
  Hourglass,
  Scroll,
  Trophy,
  Users,
} from "lucide-react";
import { usePlatformStore } from "@/lib/store";
import { summaryStats, averageByModule } from "@/lib/analytics";
import { useT } from "@/lib/i18n";
import { formatDate, formatDuration } from "@/lib/utils";
import { StatCard } from "@/components/ui/stat-card";
import { EmptyState } from "@/components/ui/empty-state";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { MiniBar } from "@/components/results/charts";
import { Stagger, StaggerItem } from "@/components/motion";
import { Mascot } from "@/components/mascot";

export default function TeacherDashboard() {
  const { t } = useT();
  const hydrated = usePlatformStore((s) => s.hydrated);
  const results = usePlatformStore((s) => s.results);
  const students = usePlatformStore((s) => s.students);
  const questions = usePlatformStore((s) => s.questions);

  if (!hydrated) {
    return (
      <div className="space-y-6">
        <Skeleton className="h-9 w-48" />
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {Array.from({ length: 4 }).map((_, i) => (
            <Skeleton key={i} className="h-28 w-full" />
          ))}
        </div>
      </div>
    );
  }

  const stats = summaryStats(results);
  const moduleAvg = averageByModule(results).map((d) => ({
    ...d,
    name: t(`module.${d.name}.short`),
  }));
  const recent = results.slice(0, 6);

  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      className="space-y-8"
    >
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div className="flex items-center gap-3">
          <Mascot mood="wave" size={64} className="hidden sm:inline-flex" />
          <div>
            <h1 className="text-2xl font-semibold tracking-tight">{t("dash.title")}</h1>
            <p className="mt-1 text-sm text-muted-foreground">
              {t("dash.subtitle")}
            </p>
          </div>
        </div>
        <Link href="/teacher/questions">
          <Button>
            <Scroll className="size-4" /> {t("dash.manageQuestions")}
          </Button>
        </Link>
      </div>

      <Stagger className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <StaggerItem>
          <StatCard label={t("dash.assessments")} value={stats.count} numericValue={stats.count} icon={Trophy} />
        </StaggerItem>
        <StaggerItem>
          <StatCard label={t("dash.students")} value={students.length} numericValue={students.length} icon={Users} />
        </StaggerItem>
        <StaggerItem>
          <StatCard
            label={t("dash.avgScore")}
            value={`${stats.avg}%`}
            numericValue={stats.avg}
            suffix="%"
            icon={Gauge}
            hint={t("dash.highLow", { high: stats.high, low: stats.low })}
          />
        </StaggerItem>
        <StaggerItem>
          <StatCard
            label={t("dash.avgDuration")}
            value={formatDuration(stats.avgTime)}
            icon={Hourglass}
          />
        </StaggerItem>
      </Stagger>

      <div className="grid gap-6 lg:grid-cols-5">
        <Card className="lg:col-span-2">
          <CardHeader>
            <CardTitle className="text-base">{t("dash.avgByModule")}</CardTitle>
          </CardHeader>
          <CardContent>
            {results.length ? (
              <MiniBar data={moduleAvg} />
            ) : (
              <p className="py-10 text-center text-sm text-muted-foreground">
                {t("dash.noData")}
              </p>
            )}
          </CardContent>
        </Card>

        <Card className="lg:col-span-3">
          <CardHeader className="flex-row items-center justify-between space-y-0">
            <CardTitle className="text-base">{t("dash.recentResults")}</CardTitle>
            <Link
              href="/teacher/results"
              className="text-sm font-medium text-primary hover:underline"
            >
              {t("common.viewAll")}
            </Link>
          </CardHeader>
          <CardContent>
            {recent.length ? (
              <Stagger className="divide-y divide-border">
                {recent.map((r) => (
                  <StaggerItem key={r.id}>
                    <Link
                      href={`/teacher/results/${r.id}`}
                      className="group -mx-2 flex items-center gap-3 rounded-xl px-2 py-3 transition-colors hover:bg-secondary/60"
                    >
                      <span className="grid size-10 shrink-0 place-items-center rounded-xl bg-primary/10 text-sm font-semibold text-primary transition-transform duration-300 group-hover:scale-110">
                        {r.student.name.charAt(0).toUpperCase()}
                      </span>
                      <div className="min-w-0 flex-1">
                        <p className="truncate text-sm font-medium">
                          {r.student.name}
                        </p>
                        <p className="truncate text-xs text-muted-foreground">
                          {r.student.className} · {formatDate(r.completedAt)}
                        </p>
                      </div>
                      <Badge variant={r.overallScore >= 60 ? "accent" : "warning"}>
                        {r.overallScore}%
                      </Badge>
                      <ArrowUpRight className="size-4 text-muted-foreground transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                    </Link>
                  </StaggerItem>
                ))}
              </Stagger>
            ) : (
              <EmptyState
                icon={Trophy}
                title={t("dash.noResultsTitle")}
                description={t("dash.noResultsDesc")}
                action={
                  <Link href="/login">
                    <Button variant="outline">{t("dash.tryAssessment")}</Button>
                  </Link>
                }
              />
            )}
          </CardContent>
        </Card>
      </div>

      <p className="text-xs text-muted-foreground">
        {t("dash.bankSummary", { n: questions.length })}
      </p>
    </motion.div>
  );
}
