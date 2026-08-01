"use client";

import { create } from "zustand";
import { persist } from "zustand/middleware";
import {
  AssessmentProgress,
  AssessmentResult,
  Question,
  Student,
} from "./types";
import { SEED_QUESTIONS } from "@/data/questionBank";
import { uid } from "./utils";

/**
 * Central client-side data store. Everything is persisted to localStorage as
 * JSON — mirroring a future `/data/*.json` backend. To migrate to Supabase,
 * replace the `persist` storage with async DB calls; the shape stays the same.
 */
interface PlatformState {
  questions: Question[];
  students: Student[];
  results: AssessmentResult[];
  progress: AssessmentProgress | null;
  hydrated: boolean;

  setHydrated: () => void;

  // Question bank CRUD
  addQuestion: (q: Question) => void;
  updateQuestion: (id: string, patch: Partial<Question>) => void;
  deleteQuestion: (id: string) => void;
  duplicateQuestion: (id: string) => void;
  importQuestions: (qs: Question[], mode: "replace" | "merge") => void;
  resetQuestions: () => void;

  // Students & results
  upsertStudent: (s: Student) => Student;
  addResult: (r: AssessmentResult) => void;
  updateResult: (id: string, patch: Partial<AssessmentResult>) => void;
  overrideScore: (
    resultId: string,
    questionId: string,
    manualScore: number | null,
  ) => void;
  deleteResult: (id: string) => void;

  // In-progress assessment (autosave / resume)
  setProgress: (p: AssessmentProgress | null) => void;
}

export const usePlatformStore = create<PlatformState>()(
  persist(
    (set, get) => ({
      questions: SEED_QUESTIONS,
      students: [],
      results: [],
      progress: null,
      hydrated: false,

      setHydrated: () => set({ hydrated: true }),

      addQuestion: (q) => set((s) => ({ questions: [...s.questions, q] })),
      updateQuestion: (id, patch) =>
        set((s) => ({
          questions: s.questions.map((q) =>
            q.id === id ? { ...q, ...patch } : q,
          ),
        })),
      deleteQuestion: (id) =>
        set((s) => ({ questions: s.questions.filter((q) => q.id !== id) })),
      duplicateQuestion: (id) =>
        set((s) => {
          const orig = s.questions.find((q) => q.id === id);
          if (!orig) return s;
          const copy: Question = {
            ...orig,
            id: uid("q"),
            prompt: `${orig.prompt} (copy)`,
          };
          const idx = s.questions.findIndex((q) => q.id === id);
          const next = [...s.questions];
          next.splice(idx + 1, 0, copy);
          return { questions: next };
        }),
      importQuestions: (qs, mode) =>
        set((s) => {
          if (mode === "replace") return { questions: qs };
          const ids = new Set(s.questions.map((q) => q.id));
          const merged = [...s.questions];
          for (const q of qs) {
            if (ids.has(q.id)) {
              const i = merged.findIndex((m) => m.id === q.id);
              merged[i] = q;
            } else {
              merged.push(q);
            }
          }
          return { questions: merged };
        }),
      resetQuestions: () => set({ questions: SEED_QUESTIONS }),

      upsertStudent: (s) => {
        const existing = get().students.find(
          (x) => x.studentId === s.studentId && x.className === s.className,
        );
        if (existing) {
          set((state) => ({
            students: state.students.map((x) =>
              x.id === existing.id ? { ...x, ...s, id: existing.id } : x,
            ),
          }));
          return { ...existing, ...s, id: existing.id };
        }
        set((state) => ({ students: [...state.students, s] }));
        return s;
      },

      addResult: (r) => set((s) => ({ results: [r, ...s.results] })),
      updateResult: (id, patch) =>
        set((s) => ({
          results: s.results.map((r) => (r.id === id ? { ...r, ...patch } : r)),
        })),
      overrideScore: (resultId, questionId, manualScore) =>
        set((s) => ({
          results: s.results.map((r) => {
            if (r.id !== resultId) return r;
            return {
              ...r,
              answers: r.answers.map((a) =>
                a.questionId === questionId ? { ...a, manualScore } : a,
              ),
            };
          }),
        })),
      deleteResult: (id) =>
        set((s) => ({ results: s.results.filter((r) => r.id !== id) })),

      setProgress: (p) => set({ progress: p }),
    }),
    {
      name: "adaptive-learning-store",
      // Bump when the seed template changes so existing devices pick it up.
      // v8: Instructions module replaced with instruction-following minigames.
      // v9: removed Simon Commands & Stop & Go games; added Speed Maximus video
      //     questions; Context capped at 5. Re-seed so old devices refresh.
      // v10: removed the "smartphone" Focus question; video repositioned after
      //     the reading. Re-seed so old devices refresh.
      version: 10,
      migrate: (persisted, fromVersion) => {
        const state = persisted as Partial<PlatformState> | undefined;
        // Any device below the current seed version gets the fresh question
        // bank (and any stale in-progress assessment cleared so it can't replay
        // a deleted question).
        if (fromVersion < 10 && state) {
          return {
            ...state,
            questions: SEED_QUESTIONS,
            progress: null,
          } as PlatformState;
        }
        return state as PlatformState;
      },
      partialize: (s) => ({
        questions: s.questions,
        students: s.students,
        results: s.results,
        progress: s.progress,
      }),
      onRehydrateStorage: () => (state) => {
        state?.setHydrated();
      },
    },
  ),
);
