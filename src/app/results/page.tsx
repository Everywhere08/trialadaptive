"use client";

import { Suspense, useEffect, useState } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { motion } from "framer-motion";
import { Home, Printer, RotateCcw } from "lucide-react";
import { usePlatformStore } from "@/lib/store";
import { AssessmentResult } from "@/lib/types";
import { Brand } from "@/components/brand";
import { ThemeToggle } from "@/components/theme-toggle";
import { LanguageToggle } from "@/components/language-toggle";
import { SoundToggle } from "@/components/sound-toggle";
import { Mascot } from "@/components/mascot";
import { Burst } from "@/components/motion";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import { ResultProfile } from "@/components/results/result-profile";
import { useT } from "@/lib/i18n";
import { playCue } from "@/lib/sfx";

function ResultsInner() {
  const params = useSearchParams();
  const { t } = useT();
  const hydrated = usePlatformStore((s) => s.hydrated);
  const results = usePlatformStore((s) => s.results);
  const [result, setResult] = useState<AssessmentResult | null>(null);
  const [celebrate, setCelebrate] = useState(0);

  useEffect(() => {
    if (!hydrated) return;
    const id = params.get("id") ?? sessionStorage.getItem("lumina-last-result");
    const found = results.find((r) => r.id === id) ?? results[0] ?? null;
    setResult(found);
    // A little fanfare when the score lands — bigger for a strong result.
    if (found) {
      playCue("win");
      if (found.overallScore >= 70) setCelebrate((c) => c + 1);
    }
  }, [hydrated, params, results]);

  if (!hydrated) {
    return (
      <div className="container max-w-4xl space-y-6 py-10">
        <Skeleton className="h-32 w-full" />
        <div className="grid gap-6 lg:grid-cols-2">
          <Skeleton className="h-80 w-full" />
          <Skeleton className="h-80 w-full" />
        </div>
      </div>
    );
  }

  if (!result) {
    return (
      <div className="container flex max-w-md flex-col items-center gap-4 py-24 text-center">
        <div className="grid size-16 place-items-center rounded-2xl bg-secondary">
          <RotateCcw className="size-7 text-muted-foreground" />
        </div>
        <h1 className="text-xl font-semibold">{t("results.noResult")}</h1>
        <p className="text-sm text-muted-foreground">
          {t("results.noResultSub")}
        </p>
        <Link href="/login">
          <Button>{t("results.takeAssessment")}</Button>
        </Link>
      </div>
    );
  }

  return (
    <div className="container max-w-4xl py-8 sm:py-10">
      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        className="relative mb-8 flex items-start justify-between gap-4 no-print"
      >
        <div>
          <p className="text-sm font-medium text-accent">{t("results.complete")}</p>
          <h1 className="mt-1 text-3xl font-semibold tracking-tight">
            {t("results.title")}
          </h1>
          <p className="mt-2 text-muted-foreground">{t("results.subtitle")}</p>
        </div>
        {/* Otto celebrates a strong result; laurels burst around him */}
        <div className="relative hidden shrink-0 sm:block">
          <Burst trigger={celebrate} variant="laurel" count={20} spread={130} />
          <Mascot mood={celebrate ? "cheer" : "happy"} size={92} />
        </div>
      </motion.div>

      <ResultProfile result={result} />

      <div className="mt-8 flex flex-wrap gap-3 no-print">
        <Button variant="outline" onClick={() => window.print()}>
          <Printer className="size-4" /> {t("results.print")}
        </Button>
        <Link href="/login">
          <Button variant="outline">
            <RotateCcw className="size-4" /> {t("results.takeAgain")}
          </Button>
        </Link>
        <Link href="/">
          <Button variant="ghost">
            <Home className="size-4" /> {t("results.home")}
          </Button>
        </Link>
      </div>
    </div>
  );
}

export default function ResultsPage() {
  return (
    <div className="min-h-dvh mesh-bg">
      <header className="border-b border-border/50 bg-background/70 backdrop-blur-xl no-print">
        <div className="container flex h-16 items-center justify-between">
          <Brand />
          <div className="flex items-center gap-2">
            <LanguageToggle />
            <SoundToggle />
            <ThemeToggle />
          </div>
        </div>
      </header>
      <Suspense
        fallback={
          <div className="container max-w-4xl py-10">
            <Skeleton className="h-32 w-full" />
          </div>
        }
      >
        <ResultsInner />
      </Suspense>
    </div>
  );
}
