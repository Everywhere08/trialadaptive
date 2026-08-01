"use client";

import { create } from "zustand";
import { persist } from "zustand/middleware";
import { Question } from "./types";
import { en } from "./locales/en";
import { id } from "./locales/id";

export type Language = "id" | "en";

const DICTS: Record<Language, Record<string, string>> = { en, id };

interface LangState {
  lang: Language;
  hydrated: boolean;
  setLang: (l: Language) => void;
  toggle: () => void;
  setHydrated: () => void;
}

/**
 * Language store. Uses `skipHydration` so the first client render always
 * matches the server (default "id"); the real value is loaded in an effect
 * (see <LanguageInit/>). This avoids hydration mismatches.
 */
export const useLangStore = create<LangState>()(
  persist(
    (set) => ({
      lang: "id",
      hydrated: false,
      setLang: (lang) => set({ lang }),
      toggle: () => set((s) => ({ lang: s.lang === "id" ? "en" : "id" })),
      setHydrated: () => set({ hydrated: true }),
    }),
    { name: "lumina-lang", skipHydration: true },
  ),
);

/** The active language (falls back to "id" until the store has hydrated). */
export function useLang(): Language {
  const lang = useLangStore((s) => s.lang);
  const hydrated = useLangStore((s) => s.hydrated);
  return hydrated ? lang : "id";
}

function interpolate(s: string, vars?: Record<string, string | number>) {
  if (!vars) return s;
  return Object.keys(vars).reduce(
    (acc, k) => acc.replace(new RegExp(`\\{${k}\\}`, "g"), String(vars[k])),
    s,
  );
}

/** Translate a key with the given language (falls back to English, then key). */
export function translate(
  lang: Language,
  key: string,
  vars?: Record<string, string | number>,
): string {
  const s = DICTS[lang][key] ?? DICTS.en[key] ?? key;
  return interpolate(s, vars);
}

/** Hook returning a `t(key, vars)` translator plus the active language. */
export function useT() {
  const lang = useLang();
  const t = (key: string, vars?: Record<string, string | number>) =>
    translate(lang, key, vars);
  /**
   * Translate a `prefix.value` key, falling back to `value` itself when the
   * key is missing (keeps older results that stored display text working).
   */
  const tk = (prefix: string, value: string) => {
    const key = `${prefix}.${value}`;
    const out = translate(lang, key);
    return out === key ? value : out;
  };
  return { t, tk, lang };
}

/**
 * Return a copy of a question with text swapped to the requested language.
 * English is the base; other languages provide overrides via `question.i18n`.
 */
export function localizeQuestion(q: Question, lang: Language): Question {
  const o = q.i18n?.[lang];
  if (!o) return q;
  return {
    ...q,
    prompt: o.prompt ?? q.prompt,
    category: o.category ?? q.category,
    choices: o.choices ?? q.choices,
    sequence: o.sequence ?? q.sequence,
    idealAnswer: o.idealAnswer ?? q.idealAnswer,
    keywords: o.keywords ?? q.keywords,
    altKeywords: o.altKeywords ?? q.altKeywords,
    explanation: o.explanation ?? q.explanation,
    hints: o.hints ?? q.hints,
    media: q.media
      ? {
          ...q.media,
          src: o.mediaSrc ?? q.media.src,
          reading: o.mediaReading ?? q.media.reading,
          caption: o.mediaCaption ?? q.media.caption,
        }
      : q.media,
  };
}
