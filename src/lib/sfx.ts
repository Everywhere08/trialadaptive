"use client";

import { create } from "zustand";
import { persist } from "zustand/middleware";

/**
 * Tiny WebAudio sound-cue generator — no audio files needed. Synthesizes short
 * "blip / pop / correct / wrong / win" tones on the fly. This powers the
 * "max playful" tactile feedback (taps, correct answers, celebrations) while
 * staying zero-asset and user-mutable.
 *
 * Respect the user: sound is OFF by default (browsers block autoplay anyway and
 * silent-by-default is the polite choice); a persisted toggle turns it on. Any
 * caller should also gate on reduced motion where appropriate.
 */

export type Cue = "tap" | "pop" | "correct" | "wrong" | "win";

interface SfxState {
  enabled: boolean;
  hydrated: boolean;
  setEnabled: (v: boolean) => void;
  toggle: () => void;
  setHydrated: () => void;
}

export const useSfxStore = create<SfxState>()(
  persist(
    (set) => ({
      enabled: false,
      hydrated: false,
      setEnabled: (enabled) => set({ enabled }),
      toggle: () => set((s) => ({ enabled: !s.enabled })),
      setHydrated: () => set({ hydrated: true }),
    }),
    { name: "lumina-sfx", skipHydration: true },
  ),
);

let ctx: AudioContext | null = null;

function getCtx(): AudioContext | null {
  if (typeof window === "undefined") return null;
  if (!ctx) {
    const AC = window.AudioContext || (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
    if (!AC) return null;
    ctx = new AC();
  }
  return ctx;
}

/** A cue is a list of {freq, start, dur} notes played on a triangle osc. */
const CUES: Record<Cue, { f: number; t: number; d: number }[]> = {
  tap: [{ f: 440, t: 0, d: 0.06 }],
  pop: [{ f: 660, t: 0, d: 0.08 }],
  correct: [
    { f: 587, t: 0, d: 0.1 },
    { f: 880, t: 0.09, d: 0.14 },
  ],
  wrong: [
    { f: 300, t: 0, d: 0.12 },
    { f: 200, t: 0.11, d: 0.16 },
  ],
  win: [
    { f: 523, t: 0, d: 0.12 },
    { f: 659, t: 0.11, d: 0.12 },
    { f: 784, t: 0.22, d: 0.12 },
    { f: 1047, t: 0.33, d: 0.22 },
  ],
};

/**
 * Play a named cue if sound is enabled. Safe to call from anywhere; it silently
 * no-ops on the server, when disabled, or when WebAudio is unavailable.
 */
export function playCue(cue: Cue) {
  const { enabled, hydrated } = useSfxStore.getState();
  if (!hydrated || !enabled) return;
  const audio = getCtx();
  if (!audio) return;
  if (audio.state === "suspended") audio.resume().catch(() => {});

  const now = audio.currentTime;
  for (const note of CUES[cue]) {
    const osc = audio.createOscillator();
    const gain = audio.createGain();
    osc.type = "triangle";
    osc.frequency.value = note.f;
    // Quick attack, exponential release — a soft, toy-like blip.
    gain.gain.setValueAtTime(0.0001, now + note.t);
    gain.gain.exponentialRampToValueAtTime(0.16, now + note.t + 0.01);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + note.t + note.d);
    osc.connect(gain).connect(audio.destination);
    osc.start(now + note.t);
    osc.stop(now + note.t + note.d + 0.02);
  }
}
