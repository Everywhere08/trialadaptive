"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { Search, Users } from "lucide-react";
import { usePlatformStore } from "@/lib/store";
import { useT } from "@/lib/i18n";
import { formatDate } from "@/lib/utils";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Select } from "@/components/ui/select";
import { Badge } from "@/components/ui/badge";
import { EmptyState } from "@/components/ui/empty-state";
import { Skeleton } from "@/components/ui/skeleton";

export default function StudentsPage() {
  const { t } = useT();
  const hydrated = usePlatformStore((s) => s.hydrated);
  const students = usePlatformStore((s) => s.students);
  const results = usePlatformStore((s) => s.results);
  const [query, setQuery] = useState("");
  const [cls, setCls] = useState("all");

  const classes = useMemo(
    () => Array.from(new Set(students.map((s) => s.className))).sort(),
    [students],
  );

  const rows = useMemo(() => {
    return students
      .map((s) => {
        const theirResults = results.filter(
          (r) => r.student.studentId === s.studentId,
        );
        const latest = theirResults[0];
        const avg = theirResults.length
          ? Math.round(
              theirResults.reduce((a, r) => a + r.overallScore, 0) /
                theirResults.length,
            )
          : null;
        return { student: s, attempts: theirResults.length, avg, latest };
      })
      .filter((row) => {
        const q = query.toLowerCase();
        const matchesQ =
          !q ||
          row.student.name.toLowerCase().includes(q) ||
          row.student.studentId.toLowerCase().includes(q);
        const matchesC = cls === "all" || row.student.className === cls;
        return matchesQ && matchesC;
      });
  }, [students, results, query, cls]);

  if (!hydrated) {
    return <Skeleton className="h-96 w-full" />;
  }

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-semibold tracking-tight">{t("stu.title")}</h1>
        <p className="mt-1 text-sm text-muted-foreground">
          {t("stu.subtitle", { n: students.length })}
        </p>
      </div>

      <div className="flex flex-col gap-3 sm:flex-row">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />
          <Input
            className="pl-9"
            placeholder={t("stu.searchNameId")}
            value={query}
            onChange={(e) => setQuery(e.target.value)}
          />
        </div>
        <Select
          className="sm:w-48"
          value={cls}
          onChange={(e) => setCls(e.target.value)}
        >
          <option value="all">{t("common.allClasses")}</option>
          {classes.map((c) => (
            <option key={c} value={c}>
              {c}
            </option>
          ))}
        </Select>
      </div>

      {rows.length ? (
        <Card className="overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead className="border-b border-border bg-secondary/40 text-left text-xs uppercase text-muted-foreground">
                <tr>
                  <th className="px-4 py-3 font-medium">{t("stu.colStudent")}</th>
                  <th className="px-4 py-3 font-medium">{t("stu.colClass")}</th>
                  <th className="px-4 py-3 font-medium">{t("stu.colAttempts")}</th>
                  <th className="px-4 py-3 font-medium">{t("stu.colAvg")}</th>
                  <th className="px-4 py-3 font-medium">{t("stu.colLastActive")}</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border">
                {rows.map((row) => (
                  <tr key={row.student.id} className="hover:bg-secondary/40">
                    <td className="px-4 py-3">
                      {row.latest ? (
                        <Link
                          href={`/teacher/results/${row.latest.id}`}
                          className="font-medium text-primary hover:underline"
                        >
                          {row.student.name}
                        </Link>
                      ) : (
                        <span className="font-medium">{row.student.name}</span>
                      )}
                      <span className="block text-xs text-muted-foreground">
                        {row.student.studentId}
                      </span>
                    </td>
                    <td className="px-4 py-3 text-muted-foreground">
                      {row.student.className}
                    </td>
                    <td className="px-4 py-3 tabular-nums">{row.attempts}</td>
                    <td className="px-4 py-3">
                      {row.avg !== null ? (
                        <Badge variant={row.avg >= 60 ? "accent" : "warning"}>
                          {row.avg}%
                        </Badge>
                      ) : (
                        <span className="text-muted-foreground">—</span>
                      )}
                    </td>
                    <td className="px-4 py-3 text-muted-foreground">
                      {row.latest ? formatDate(row.latest.completedAt) : "—"}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </Card>
      ) : (
        <EmptyState
          icon={Users}
          title={t("stu.noneTitle")}
          description={t("stu.noneDesc")}
        />
      )}
    </div>
  );
}
