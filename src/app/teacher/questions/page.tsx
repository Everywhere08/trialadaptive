"use client";

import { useMemo, useRef, useState } from "react";
import {
  Copy,
  Download,
  ListChecks,
  Pencil,
  Plus,
  RotateCcw,
  Search,
  Trash2,
  Upload,
} from "lucide-react";
import { usePlatformStore } from "@/lib/store";
import { MODULE_META, ModuleId, Question } from "@/lib/types";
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
        alert(`Imported ${data.length} questions.`);
      } else {
        alert("Invalid file: expected a JSON array of questions.");
      }
    } catch {
      alert("Could not parse the file. Make sure it's valid JSON.");
    }
  };

  if (!hydrated) return <Skeleton className="h-96 w-full" />;

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <h1 className="text-2xl font-semibold tracking-tight">Question Bank</h1>
          <p className="mt-1 text-sm text-muted-foreground">
            {questions.length} questions · create, edit, import & export.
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
            <Upload className="size-4" /> Import
          </Button>
          <Button
            variant="outline"
            size="sm"
            onClick={() => downloadJson("lumina-questions.json", questions)}
          >
            <Download className="size-4" /> Export
          </Button>
          <Button
            variant="ghost"
            size="sm"
            onClick={() => {
              if (confirm("Reset the question bank to the built-in defaults?"))
                resetQuestions();
            }}
          >
            <RotateCcw className="size-4" /> Reset
          </Button>
          <Button size="sm" onClick={openNew}>
            <Plus className="size-4" /> New
          </Button>
        </div>
      </div>

      <div className="flex flex-col gap-3 sm:flex-row">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />
          <Input
            className="pl-9"
            placeholder="Search prompt, category, tags…"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
          />
        </div>
        <Select
          className="sm:w-44"
          value={moduleFilter}
          onChange={(e) => setModuleFilter(e.target.value as ModuleId | "all")}
        >
          <option value="all">All modules</option>
          <option value="context">Context</option>
          <option value="instructions">Instructions</option>
          <option value="focus">Focus</option>
        </Select>
        <Select
          className="sm:w-40"
          value={diffFilter}
          onChange={(e) => setDiffFilter(e.target.value)}
        >
          <option value="all">All levels</option>
          <option value="easy">Easy</option>
          <option value="medium">Medium</option>
          <option value="hard">Hard</option>
          <option value="expert">Expert</option>
        </Select>
      </div>

      {filtered.length ? (
        <div className="grid gap-3">
          {filtered.map((q) => (
            <Card key={q.id} className="flex flex-col gap-3 p-4 sm:flex-row sm:items-center">
              <div className="min-w-0 flex-1">
                <div className="mb-1.5 flex flex-wrap items-center gap-2">
                  <Badge variant="default">{MODULE_META[q.module].short}</Badge>
                  <Badge variant="secondary">{q.difficulty}</Badge>
                  <Badge variant="outline">{q.category}</Badge>
                  <span className="text-xs text-muted-foreground">{q.points} pts</span>
                </div>
                <p className="line-clamp-2 whitespace-pre-wrap text-sm font-medium">
                  {q.prompt}
                </p>
              </div>
              <div className="flex shrink-0 gap-1">
                <Button variant="ghost" size="icon" onClick={() => openEdit(q)} aria-label="Edit">
                  <Pencil className="size-4" />
                </Button>
                <Button
                  variant="ghost"
                  size="icon"
                  onClick={() => duplicateQuestion(q.id)}
                  aria-label="Duplicate"
                >
                  <Copy className="size-4" />
                </Button>
                <Button
                  variant="ghost"
                  size="icon"
                  onClick={() => {
                    if (confirm("Delete this question?")) deleteQuestion(q.id);
                  }}
                  aria-label="Delete"
                >
                  <Trash2 className="size-4 text-destructive" />
                </Button>
              </div>
            </Card>
          ))}
        </div>
      ) : (
        <EmptyState
          icon={ListChecks}
          title="No matching questions"
          description="Try a different search or filter, or create a new question."
          action={
            <Button onClick={openNew}>
              <Plus className="size-4" /> New question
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
