"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import {
  ArrowUpRight,
  Award,
  Clock,
  FileText,
  Gauge,
  ListChecks,
  Users,
} from "lucide-react";
import { usePlatformStore } from "@/lib/store";
import { summaryStats, averageByModule } from "@/lib/analytics";
import { formatDate, formatDuration } from "@/lib/utils";
import { StatCard } from "@/components/ui/stat-card";
import { EmptyState } from "@/components/ui/empty-state";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { MiniBar } from "@/components/results/charts";

export default function TeacherDashboard() {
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
  const moduleAvg = averageByModule(results);
  const recent = results.slice(0, 6);

  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      className="space-y-8"
    >
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <h1 className="text-2xl font-semibold tracking-tight">Dashboard</h1>
          <p className="mt-1 text-sm text-muted-foreground">
            Overview of student performance and platform activity.
          </p>
        </div>
        <Link href="/teacher/questions">
          <Button>
            <ListChecks className="size-4" /> Manage questions
          </Button>
        </Link>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <StatCard label="Assessments" value={stats.count} icon={FileText} />
        <StatCard label="Students" value={students.length} icon={Users} />
        <StatCard
          label="Average score"
          value={`${stats.avg}%`}
          icon={Gauge}
          hint={`High ${stats.high}% · Low ${stats.low}%`}
        />
        <StatCard
          label="Avg. duration"
          value={formatDuration(stats.avgTime)}
          icon={Clock}
        />
      </div>

      <div className="grid gap-6 lg:grid-cols-5">
        <Card className="lg:col-span-2">
          <CardHeader>
            <CardTitle className="text-base">Average by module</CardTitle>
          </CardHeader>
          <CardContent>
            {results.length ? (
              <MiniBar data={moduleAvg} />
            ) : (
              <p className="py-10 text-center text-sm text-muted-foreground">
                No data yet.
              </p>
            )}
          </CardContent>
        </Card>

        <Card className="lg:col-span-3">
          <CardHeader className="flex-row items-center justify-between space-y-0">
            <CardTitle className="text-base">Recent results</CardTitle>
            <Link
              href="/teacher/results"
              className="text-sm font-medium text-primary hover:underline"
            >
              View all
            </Link>
          </CardHeader>
          <CardContent>
            {recent.length ? (
              <ul className="divide-y divide-border">
                {recent.map((r) => (
                  <li key={r.id}>
                    <Link
                      href={`/teacher/results/${r.id}`}
                      className="-mx-2 flex items-center gap-3 rounded-xl px-2 py-3 transition-colors hover:bg-secondary/60"
                    >
                      <span className="grid size-10 shrink-0 place-items-center rounded-xl bg-primary/10 text-sm font-semibold text-primary">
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
                      <ArrowUpRight className="size-4 text-muted-foreground" />
                    </Link>
                  </li>
                ))}
              </ul>
            ) : (
              <EmptyState
                icon={Award}
                title="No results yet"
                description="Once students complete the assessment, their profiles appear here."
                action={
                  <Link href="/login">
                    <Button variant="outline">Try the assessment</Button>
                  </Link>
                }
              />
            )}
          </CardContent>
        </Card>
      </div>

      <p className="text-xs text-muted-foreground">
        {questions.length} questions in the bank across 3 modules.
      </p>
    </motion.div>
  );
}
