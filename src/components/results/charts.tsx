"use client";

import {
  Bar,
  BarChart,
  CartesianGrid,
  Cell,
  PolarAngleAxis,
  PolarGrid,
  PolarRadiusAxis,
  Radar,
  RadarChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import { DimensionScores, Dimension } from "@/lib/types";
import { useT } from "@/lib/i18n";

const chartTooltip = {
  contentStyle: {
    borderRadius: 12,
    border: "1px solid hsl(var(--border))",
    background: "hsl(var(--card))",
    fontSize: 12,
    boxShadow: "0 8px 24px rgba(0,0,0,0.08)",
  },
};

export function DimensionRadar({ scores }: { scores: DimensionScores }) {
  const { t } = useT();
  const data = (Object.keys(scores) as Dimension[]).map((k) => ({
    dimension: t(`dim.${k}`),
    value: scores[k],
  }));
  return (
    <ResponsiveContainer width="100%" height={320}>
      <RadarChart data={data} outerRadius="72%">
        <PolarGrid stroke="hsl(var(--border))" />
        <PolarAngleAxis
          dataKey="dimension"
          tick={{ fill: "hsl(var(--muted-foreground))", fontSize: 11 }}
        />
        <PolarRadiusAxis domain={[0, 100]} tick={false} axisLine={false} />
        <Radar
          dataKey="value"
          stroke="hsl(var(--primary))"
          fill="hsl(var(--primary))"
          fillOpacity={0.35}
          strokeWidth={2}
        />
        <Tooltip {...chartTooltip} />
      </RadarChart>
    </ResponsiveContainer>
  );
}

export function ModuleBar({
  data,
}: {
  data: { name: string; score: number }[];
}) {
  const colors = ["#2563EB", "#22C55E", "#8B5CF6"];
  return (
    <ResponsiveContainer width="100%" height={280}>
      <BarChart data={data} margin={{ top: 8, right: 8, left: -16, bottom: 0 }}>
        <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" vertical={false} />
        <XAxis
          dataKey="name"
          tick={{ fill: "hsl(var(--muted-foreground))", fontSize: 12 }}
          axisLine={false}
          tickLine={false}
        />
        <YAxis
          domain={[0, 100]}
          tick={{ fill: "hsl(var(--muted-foreground))", fontSize: 12 }}
          axisLine={false}
          tickLine={false}
        />
        <Tooltip {...chartTooltip} cursor={{ fill: "hsl(var(--secondary))" }} />
        <Bar dataKey="score" radius={[8, 8, 0, 0]} maxBarSize={64}>
          {data.map((_, i) => (
            <Cell key={i} fill={colors[i % colors.length]} />
          ))}
        </Bar>
      </BarChart>
    </ResponsiveContainer>
  );
}

/** Small horizontal bars for analytics tables. */
export function MiniBar({ data }: { data: { name: string; value: number }[] }) {
  return (
    <ResponsiveContainer width="100%" height={Math.max(160, data.length * 42)}>
      <BarChart
        data={data}
        layout="vertical"
        margin={{ top: 4, right: 16, left: 8, bottom: 4 }}
      >
        <XAxis type="number" domain={[0, 100]} hide />
        <YAxis
          type="category"
          dataKey="name"
          width={140}
          tick={{ fill: "hsl(var(--muted-foreground))", fontSize: 12 }}
          axisLine={false}
          tickLine={false}
        />
        <Tooltip {...chartTooltip} cursor={{ fill: "hsl(var(--secondary))" }} />
        <Bar dataKey="value" radius={[0, 8, 8, 0]} fill="hsl(var(--primary))" maxBarSize={20} />
      </BarChart>
    </ResponsiveContainer>
  );
}
