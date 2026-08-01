"use client";

import { useMemo, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  Copy,
  Download,
  Scroll,
  Pencil,
  Plus,
  RotateCcw,
  Search,
  Trash2,
  Upload,
} from "lucide-react";
import { usePlatformStore } from "@/lib/store";
import { ModuleId, Question } from "@/lib/types";
import { useT } from "@/lib/i18n";
import { downloadJson, readJsonFile } from "@/lib/io";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Select } from "@/components/ui/select";
import { Badge } from "@/components/ui/badge";
import { EmptyState } from "@/components/ui/empty-state";
import { Skeleton } from "@/components/ui/skeleton";
import { QuestionEditor } from "@/components/teacher/question-editor";

export default function QuestionsPage() {
  const { t } = useT();
  const hydrated = usePlatformStore((s) => s.hydrated);
  const questions = usePlatformStore((s) => s.questions);
  const addQuestion = usePlatformStore((s) => s.addQuestion);
  const updateQuestion = usePlatformStore((s) => s.updateQuestion);
  const deleteQuestion = usePlatformStore((s) => s.deleteQuestion);
  const duplicateQuestion = usePlatformStore((s) => s.duplicateQuestion);
  const importQuestions = usePlatformStore((s) => s.importQuestions);
  const resetQuestions = usePlatformStore((s) => s.resetQuestions);

  const [query, setQuery] = useState("");
  const [moduleFilter, setModuleFilter] = useState<ModuleId | "all">("all");
  const [diffFilter, setDiffFilter] = useState("all");
  const [editorOpen, setEditorOpen] = useState(false);
  const [editing, setEditing] = useState<Question | null>(null);
  const fileRef = useRef<HTMLInputElement>(null);

  const filtered = useMemo(() => {
    const q = query.toLowerCase();
    return questions.filter((item) => {
      const matchesQ =
        !q ||
        item.prompt.toLowerCase().includes(q) ||
        item.category.toLowerCase().includes(q) ||
        item.tags.some((t) => t.toLowerCase().includes(q));
      const matchesM = moduleFilter === "all" || item.module === moduleFilter;
      const matchesD = diffFilter === "all" || item.difficulty === diffFilter;
      return matchesQ && matchesM && matchesD;
    });
  }, [questions, query, moduleFilter, diffFilter]);

  const openNew = () => {
    setEditing(null);
    setEditorOpen(true);
  };
  const openEdit = (q: Question) => {
    setEditing(q);
    setEditorOpen(true);
  };
  const save = (q: Question) => {
    if (questions.some((x) => x.id === q.id)) updateQuestion(q.id, q);
    else addQuestion(q);
  };

  const onImport = async (file: File) => {
    try {
      const data = await readJsonFile<Question[]>(file);
      if (Array.isArray(data)) {
        importQuestions(data, "merge");
        alert(t("qb.imported", { n: data.length }));
      } else {
        alert(t("qb.invalidFile"));
      }
    } catch {
      alert(t("qb.parseError"));
    }
  };

  if (!hydrated) return <Skeleton className="h-96 w-full" />;

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <h1 className="text-2xl font-semibold tracking-tight">{t("qb.title")}</h1>
          <p className="mt-1 text-sm text-muted-foreground">
            {t("qb.subtitle", { n: questions.length })}
          </p>
        </div>
        <div className="flex flex-wrap gap-2">
          <input
            ref={fileRef}
            type="file"
            accept="application/json"
            className="hidden"
            onChange={(e) => {
              const f = e.target.files?.[0];
              if (f) onImport(f);
              e.target.value = "";
            }}
          />
          <Button variant="outline" size="sm" onClick={() => fileRef.current?.click()}>
            <Upload className="size-4" /> {t("common.import")}
          </Button>
          <Button
            variant="outline"
            size="sm"
            onClick={() => downloadJson("lumina-questions.json", questions)}
          >
            <Download className="size-4" /> {t("common.export")}
          </Button>
          <Button
            variant="ghost"
            size="sm"
            onClick={() => {
              if (confirm(t("qb.confirmReset"))) resetQuestions();
            }}
          >
            <RotateCcw className="size-4" /> {t("common.reset")}
          </Button>
          <Button size="sm" onClick={openNew}>
            <Plus className="size-4" /> {t("common.new")}
          </Button>
        </div>
      </div>

      <div className="flex flex-col gap-3 sm:flex-row">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />
          <Input
            className="pl-9"
            placeholder={t("qb.searchPh")}
            value={query}
            onChange={(e) => setQuery(e.target.value)}
          />
        </div>
        <Select
          className="sm:w-44"
          value={moduleFilter}
          onChange={(e) => setModuleFilter(e.target.value as ModuleId | "all")}
        >
          <option value="all">{t("common.allModules")}</option>
          <option value="context">{t("module.context.short")}</option>
          <option value="instructions">{t("module.instructions.short")}</option>
        </Select>
        <Select
          className="sm:w-40"
          value={diffFilter}
          onChange={(e) => setDiffFilter(e.target.value)}
        >
          <option value="all">{t("common.allLevels")}</option>
          <option value="easy">{t("diff.easy")}</option>
          <option value="medium">{t("diff.medium")}</option>
          <option value="hard">{t("diff.hard")}</option>
          <option value="expert">{t("diff.expert")}</option>
        </Select>
      </div>

      {filtered.length ? (
        <motion.div layout className="grid gap-3">
          <AnimatePresence mode="popLayout">
          {filtered.map((q) => (
            <motion.div
              key={q.id}
              layout
              initial={{ opacity: 0, y: 16, scale: 0.97 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, scale: 0.8, transition: { duration: 0.25 } }}
              transition={{ type: "spring", stiffness: 420, damping: 26 }}
            >
            <Card className="flex flex-col gap-3 p-4 sm:flex-row sm:items-center">
              <div className="min-w-0 flex-1">
                <div className="mb-1.5 flex flex-wrap items-center gap-2">
                  <Badge variant="default">{t(`module.${q.module}.short`)}</Badge>
                  <Badge variant="secondary">{t(`diff.${q.difficulty}`)}</Badge>
                  <Badge variant="outline">{q.category}</Badge>
                  <span className="text-xs text-muted-foreground">
                    {t("qb.pts", { n: q.points })}
                  </span>
                </div>
                <p className="line-clamp-2 whitespace-pre-wrap text-sm font-medium">
                  {q.prompt}
                </p>
              </div>
              <div className="flex shrink-0 gap-1">
                <Button variant="ghost" size="icon" onClick={() => openEdit(q)} aria-label={t("qb.edit")}>
                  <Pencil className="size-4" />
                </Button>
                <Button
                  variant="ghost"
                  size="icon"
                  onClick={() => duplicateQuestion(q.id)}
                  aria-label={t("qb.duplicate")}
                >
                  <Copy className="size-4" />
                </Button>
                <Button
                  variant="ghost"
                  size="icon"
                  onClick={() => {
                    if (confirm(t("qb.confirmDelete"))) deleteQuestion(q.id);
                  }}
                  aria-label={t("qb.delete")}
                >
                  <Trash2 className="size-4 text-destructive" />
                </Button>
              </div>
            </Card>
            </motion.div>
          ))}
          </AnimatePresence>
        </motion.div>
      ) : (
        <EmptyState
          icon={Scroll}
          title={t("qb.noneTitle")}
          description={t("qb.noneDesc")}
          action={
            <Button onClick={openNew}>
              <Plus className="size-4" /> {t("qb.newQuestion")}
            </Button>
          }
        />
      )}

      <QuestionEditor
        open={editorOpen}
        onClose={() => setEditorOpen(false)}
        initial={editing}
        onSave={save}
      />
    </div>
  );
}
