"use client";

import { Volume2, VolumeX } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useLang } from "@/lib/i18n";
import { playCue, useSfxStore } from "@/lib/sfx";

/** Small pill that turns the playful sound cues on/off (persisted). */
export function SoundToggle() {
  const enabled = useSfxStore((s) => s.enabled);
  const hydrated = useSfxStore((s) => s.hydrated);
  const toggle = useSfxStore((s) => s.toggle);
  const lang = useLang();

  const on = hydrated && enabled;
  const label = lang === "id" ? "Suara" : "Sound";

  return (
    <Button
      variant="outline"
      size="icon"
      aria-pressed={on}
      aria-label={`${label} ${on ? "on" : "off"}`}
      title={`${label} ${on ? "on" : "off"}`}
      onClick={() => {
        toggle();
        // Give instant feedback the moment sound is switched on.
        if (!enabled) setTimeout(() => playCue("pop"), 0);
      }}
      className="size-10"
    >
      {on ? <Volume2 className="size-5" /> : <VolumeX className="size-5 opacity-60" />}
    </Button>
  );
}
