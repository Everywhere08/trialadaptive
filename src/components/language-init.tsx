"use client";

import { useEffect } from "react";
import { useLangStore } from "@/lib/i18n";
import { useSfxStore } from "@/lib/sfx";

/**
 * Loads persisted client prefs after mount (keeps SSR/first render
 * deterministic): the saved language and the sound-cue on/off preference.
 */
export function LanguageInit() {
  useEffect(() => {
    Promise.resolve(useLangStore.persist.rehydrate()).finally(() =>
      useLangStore.setState({ hydrated: true }),
    );
    Promise.resolve(useSfxStore.persist.rehydrate()).finally(() =>
      useSfxStore.setState({ hydrated: true }),
    );
  }, []);
  return null;
}
