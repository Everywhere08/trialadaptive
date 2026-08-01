"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { Brand } from "@/components/brand";
import { ThemeToggle } from "@/components/theme-toggle";
import { LanguageToggle } from "@/components/language-toggle";
import { SoundToggle } from "@/components/sound-toggle";
import { Mascot } from "@/components/mascot";
import { Stagger, StaggerItem, TiltCard, Magnetic } from "@/components/motion";
import { Button } from "@/components/ui/button";
import SocialCards from "@/components/ui/card-fan-carousel";
import { useT } from "@/lib/i18n";
import { playCue } from "@/lib/sfx";

const fade = (delay = 0) => ({
  initial: { opacity: 0, y: 18 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.5, delay, ease: [0.22, 1, 0.36, 1] },
});

export default function IntroPage() {
  const router = useRouter();
  const { t } = useT();
  const [name, setName] = useState<string>("");
  const [mode, setMode] = useState<"kids" | "teens">("kids");

  useEffect(() => {
    const raw = sessionStorage.getItem("lumina-active-student");
    if (!raw) { router.replace("/login"); return; }
    try { setName(JSON.parse(raw).name ?? ""); } catch { router.replace("/login"); }
  }, [router]);

  const start = () => {
    playCue("win");
    sessionStorage.setItem("lumina-mode", mode);
    router.push("/assessment");
  };

  const mods = [
    { title: t("intro.mod1Title"), desc: t("intro.mod1Desc"), src: "/cavalry.png"   },
    { title: t("intro.mod2Title"), desc: t("intro.mod2Desc"), src: "/cleopatra.png" },
  ];

const displayName = name ? name.split(" ")[0] : "";

  return (
    <div className="relative min-h-dvh overflow-hidden text-foreground">
      <div className="absolute inset-0 overflow-hidden">
        <div
          className="absolute inset-x-0 top-0"
          style={{
            height: "115%",
            backgroundImage: "url('/background.webp')",
            backgroundSize: "cover",
            backgroundPosition: "center top",
          }}
        />
      </div>
      <div className="absolute inset-0 bg-background/80" />
      <div className="relative z-10">
      {/* ── Nav ── */}
      <header className="border-b border-border/40 bg-background/70 backdrop-blur-xl">
        <div className="container flex h-14 items-center justify-between">
          <Brand />
          <div className="flex items-center gap-2">
            <LanguageToggle />
            <SoundToggle />
            <ThemeToggle />
          </div>
        </div>
      </header>

      <main className="container max-w-3xl py-10 pb-16">

        {/* ── Greeting ── */}
        <motion.div {...fade(0)} className="mb-10 flex flex-col items-center text-center">
          <Mascot mood="happy" size={96} className="mb-4" />
          <p className="mb-3 text-xs font-bold uppercase tracking-[0.2em] text-primary/80">
            {t("intro.badge")}
          </p>
          <h1 className="text-5xl font-extrabold leading-tight md:text-6xl">
            {displayName
              ? <>{t("intro.hi")}<span className="text-primary">{displayName}</span>!</>
              : t("intro.hi")
            }
            {" "}<span className="inline-block animate-wiggle">👋</span>
          </h1>
          <div className="mx-auto mt-5 h-1 w-20 rounded-full bg-primary opacity-70" />
        </motion.div>

        {/* ── Module cards ── */}
        <Stagger className="mb-8 grid gap-4 sm:grid-cols-3">
          {mods.map(({ title, desc, src }) => (
            <StaggerItem key={title}>
              <TiltCard className="group h-full">
                <div className="glare-sweep h-full overflow-hidden rounded-2xl border border-border/40 bg-card shadow-lg">
                  <div className="h-40 w-full overflow-hidden">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={src}
                      alt={title}
                      className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                  </div>
                  <div className="p-4 text-center">
                    <h3 className="font-bold text-foreground">{title}</h3>
                    <p className="mt-1 text-xs text-muted-foreground">{desc}</p>
                  </div>
                </div>
              </TiltCard>
            </StaggerItem>
          ))}
        </Stagger>


        {/* ── Mode picker (fan carousel) ── */}
        <motion.div {...fade(0.5)} className="mb-10">
          <p className="mb-2 text-center text-xs font-bold uppercase tracking-[0.18em] text-primary/80">
            {t("intro.pickHow")}
          </p>
          <SocialCards
            selectedIndex={mode === "kids" ? 0 : 1}
            onCardSelect={(i) => setMode(i === 0 ? "kids" : "teens")}
            cards={[
              { imgUrl: "/scholar.png",   alt: t("intro.blocks"), label: t("intro.blocks") },
              { imgUrl: "/gladiator.jpg", alt: t("intro.typing"), label: t("intro.typing") },
            ]}
          />
          <p className="mx-auto max-w-xs text-center text-sm text-muted-foreground">
            {mode === "kids" ? t("intro.blocksDesc") : t("intro.typingDesc")}
          </p>
        </motion.div>

        {/* ── CTA ── */}
        <motion.div
          initial={{ opacity: 0, scale: 0.88 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.62, duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
          className="flex justify-center"
        >
          <Magnetic strength={18}>
            <Button
              size="lg"
              onClick={start}
              className="h-14 gap-2 px-10 text-lg font-extrabold shadow-lg"
            >
              {t("intro.ready")}
              <ArrowRight className="size-5" />
            </Button>
          </Magnetic>
        </motion.div>

      </main>
      </div>
    </div>
  );
}
