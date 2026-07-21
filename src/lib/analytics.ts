import { AssessmentResult, ModuleId, Question } from "./types";

export function scoreOf(result: AssessmentResult) {
  return result.overallScore;
}

export function averageScore(results: AssessmentResult[]) {
  if (!results.length) return 0;
  return Math.round(
    results.reduce((a, r) => a + r.overallScore, 0) / results.length,
  );
}

export function summaryStats(results: AssessmentResult[]) {
  if (!results.length) {
    return { avg: 0, high: 0, low: 0, avgTime: 0, count: 0 };
  }
  const scores = results.map((r) => r.overallScore);
  const avgTime = Math.round(
    results.reduce((a, r) => a + r.durationSeconds, 0) / results.length,
  );
  return {
    avg: averageScore(results),
    high: Math.max(...scores),
    low: Math.min(...scores),
    avgTime,
    count: results.length,
  };
}

/** Average score per class. */
export function averageByClass(results: AssessmentResult[]) {
  const map = new Map<string, { sum: number; n: number }>();
  for (const r of results) {
    const key = r.student.className || "Unassigned";
    const cur = map.get(key) ?? { sum: 0, n: 0 };
    cur.sum += r.overallScore;
    cur.n += 1;
    map.set(key, cur);
  }
  return [...map.entries()]
    .map(([name, v]) => ({ name, value: Math.round(v.sum / v.n) }))
    .sort((a, b) => b.value - a.value);
}

/** Average score per module across all results. */
export function averageByModule(results: AssessmentResult[]) {
  const modules: ModuleId[] = ["context", "instructions", "focus"];
  const labels: Record<ModuleId, string> = {
    context: "Context",
    instructions: "Instructions",
    focus: "Focus",
  };
  return modules.map((m) => {
    const vals = results.map((r) => r.moduleScores[m]).filter((v) => v > 0);
    return {
      name: labels[m],
      value: vals.length
        ? Math.round(vals.reduce((a, b) => a + b, 0) / vals.length)
        : 0,
    };
  });
}

interface QuestionPerf {
  id: string;
  prompt: string;
  attempts: number;
  avgScore: number;
  skips: number;
}

/** Per-question performance aggregated across every answer log. */
export function questionPerformance(
  results: AssessmentResult[],
  questions: Question[],
): QuestionPerf[] {
  const promptById = new Map(questions.map((q) => [q.id, q.prompt]));
  const agg = new Map<string, { sum: number; n: number; skips: number }>();
  for (const r of results) {
    for (const a of r.answers) {
      const cur = agg.get(a.questionId) ?? { sum: 0, n: 0, skips: 0 };
      const score = a.manualScore ?? a.autoScore;
      cur.sum += score;
      cur.n += 1;
      if (score === 0) cur.skips += 1;
      agg.set(a.questionId, cur);
    }
  }
  return [...agg.entries()].map(([id, v]) => ({
    id,
    prompt: promptById.get(id) ?? id,
    attempts: v.n,
    avgScore: Math.round(v.sum / v.n),
    skips: v.skips,
  }));
}

export function hardestQuestions(perf: QuestionPerf[], n = 5) {
  return [...perf].sort((a, b) => a.avgScore - b.avgScore).slice(0, n);
}

export function difficultyDistribution(results: AssessmentResult[]) {
  const dist: Record<string, number> = { easy: 0, medium: 0, hard: 0, expert: 0 };
  for (const r of results)
    for (const a of r.answers) dist[a.difficulty] = (dist[a.difficulty] ?? 0) + 1;
  return [
    { name: "Easy", value: dist.easy },
    { name: "Medium", value: dist.medium },
    { name: "Hard", value: dist.hard },
    { name: "Expert", value: dist.expert },
  ];
}

export function studentsBySpeed(results: AssessmentResult[]) {
  return [...results]
    .filter((r) => r.durationSeconds > 0)
    .sort((a, b) => a.durationSeconds - b.durationSeconds);
}

/** Learning trend: overall score over time (chronological). */
export function learningTrend(results: AssessmentResult[]) {
  return [...results]
    .sort(
      (a, b) =>
        new Date(a.completedAt).getTime() - new Date(b.completedAt).getTime(),
    )
    .map((r, i) => ({ name: `#${i + 1}`, value: r.overallScore }));
}
