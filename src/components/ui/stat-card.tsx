"use client";

import { LucideIcon } from "lucide-react";
import { Card } from "./card";
import { cn } from "@/lib/utils";
import { TiltCard } from "@/components/motion/tilt-card";
import { AnimatedNumber } from "@/components/motion/animated-number";

export function StatCard({
  label,
  value,
  icon: Icon,
  hint,
  className,
  /** When provided, the number counts up on view (value is ignored for display). */
  numericValue,
  prefix,
  suffix,
  decimals = 0,
}: {
  label: string;
  value: string | number;
  icon: LucideIcon;
  hint?: string;
  className?: string;
  numericValue?: number;
  prefix?: string;
  suffix?: string;
  decimals?: number;
}) {
  return (
    <TiltCard maxTilt={7} lift={6} className="group h-full">
      <Card className={cn("glare-sweep h-full p-5", className)}>
        <div className="flex items-center justify-between">
          <span className="text-sm text-muted-foreground">{label}</span>
          <span className="grid size-9 place-items-center rounded-xl bg-secondary transition-transform duration-300 group-hover:scale-110 group-hover:rotate-6">
            <Icon className="size-4 text-primary" />
          </span>
        </div>
        <p className="mt-3 text-2xl font-semibold tabular-nums">
          {typeof numericValue === "number" ? (
            <AnimatedNumber value={numericValue} prefix={prefix} suffix={suffix} decimals={decimals} />
          ) : (
            value
          )}
        </p>
        {hint && <p className="mt-1 text-xs text-muted-foreground">{hint}</p>}
      </Card>
    </TiltCard>
  );
}
