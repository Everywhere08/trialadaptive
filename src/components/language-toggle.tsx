"use client";

import { Button } from "@/components/ui/button";
import { useLang, useLangStore } from "@/lib/i18n";

/** Small pill that flips between Bahasa Indonesia and English. */
export function LanguageToggle() {
  const toggle = useLangStore((s) => s.toggle);
  const lang = useLang();
  return (
    <Button
      variant="outline"
      size="sm"
      onClick={toggle}
      aria-label="Ganti bahasa / Switch language"
      title="Ganti bahasa / Switch language"
      className="gap-1.5 font-extrabold"
    >
      {lang === "id" ? "EN" : "ID"}
    </Button>
  );
}
