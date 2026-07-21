"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { ArrowUpRight, Download, FileText, Search } from "lucide-react";
import { usePlatformStore } from "@/lib/store";
import { formatDate, formatDuration } from "@/lib/utils";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Select } from "@/components/ui/select";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { EmptyState } from "@/components/ui/empty-state";
import { Skeleton } from "@/components/ui/skeleton";
import { downloadJson } from "@/lib/io";

type SortKey = "recent" | "scoreDesc" | "scoreAsc" | "fastest" | "slowest";

export default function ResultsListPage() {
  const hydrated = usePlatformStore((s) => s.hydrated);
  const results = usePlatformStore((s) => s.results);
  const [query, setQuery] = useState("");
  const [sort, setSort] = useState<SortKey>("recent");

  const rows = useMemo(() => {
    const filtered = results.filter((r) => {
      const q = query.toLowerCase();
      return (
        !q ||
        r.student.name.toLowerCase().includes(q) ||
        r.student.className.toLowerCase().includes(q) ||
        r.student.studentId.toLowerCase().includes(q)
      );
    });
    const sorters: Record<SortKey, (a: typeof filtered[0], b: typeof filtered[0]) => number> = {
      recent: (a, b) =>
        new Date(b.completedAt).getTime() - new Date(a.completedAt).getTime(),
      scoreDesc: (a, b) => b.overallScore - a.overallScore,
      scoreAsc: (a, b) => a.overallScore - b.overallScore,
      fastest: (a, b) => a.durationSeconds - b.durationSeconds,
      slowest: (a, b) => b.durationSeconds - a.durationSeconds,
    };
    return [...filtered].sort(sorters[sort]);
  }, [results, query, sort]);

  if (!hydrated) return <Skeleton className="h-96 w-full" />;

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <h1 className="text-2xl font-semibold tracking-tight">Results</h1>
          <p className="mt-1 text-sm text-muted-foreground">
            {results.length} completed assessments.
          </p>
        </div>
        <Button
          variant="outline"
          onClick={() => downloadJson("lumina-results.json", results)}
          disabled={!results.length}
        >
          <Download className="size-4" /> Export JSON
        </Button>
      </div>

      <div className="flex flex-col gap-3 sm:flex-row">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />
          <Input
            className="pl-9"
            placeholder="Search students…"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
          />
        </div>
        <Select
          className="sm:w-48"
          value={sort}
          onChange={(e) => setSort(e.target.value as SortKey)}
        >
          <option value="recent">Most recent</option>
          <option value="scoreDesc">Highest score</option>
          <option value="scoreAsc">Lowest score</option>
          <option value="fastest">Fastest</option>
          <option value="slowest">Slowest</option>
        </Select>
      </div>

      {rows.length ? (
        <div className="grid gap-3">
          {rows.map((r) => (
            <Link key={r.id} href={`/teacher/results/${r.id}`}>
              <Card className="flex items-center gap-4 p-4 transition-all hover:-translate-y-0.5 hover:shadow-md">
                <span className="grid size-11 shrink-0 place-items-center rounded-xl bg-primary/10 text-sm font-semibold text-primary">
                  {r.student.name.charAt(0).toUpperCase()}
                </span>
                <div className="min-w-0 flex-1">
                  <p className="truncate font-medium">{r.student.name}</p>
                  <p className="truncate text-xs text-muted-foreground">
                    {r.student.className} · {formatDate(r.completedAt)} ·{" "}
                    {formatDuration(r.durationSeconds)}
                  </p>
                </div>
                <div className="hidden gap-1.5 sm:flex">
                  {r.learningStyles.slice(0, 2).map((s) => (
                    <Badge key={s} variant="secondary">
                      {s}
                    </Badge>
                  ))}
                </div>
                <Badge variant={r.overallScore >= 60 ? "accent" : "warning"}>
                  {r.overallScore}%
                </Badge>
                <ArrowUpRight className="size-4 text-muted-foreground" />
              </Card>
            </Link>
          ))}
        </div>
      ) : (
        <EmptyState
          icon={FileText}
          title="No results"
          description="Completed assessments will show up here for review."
        />
      )}
    </div>
  );
}
