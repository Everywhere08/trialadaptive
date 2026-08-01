"use client";

import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Brand } from "@/components/brand";
import { ThemeToggle } from "@/components/theme-toggle";
import { LanguageToggle } from "@/components/language-toggle";
import { SoundToggle } from "@/components/sound-toggle";
import { Mascot } from "@/components/mascot";
import { Button } from "@/components/ui/button";
import { PwaRegister } from "@/components/pwa-register";
import { Reveal } from "@/components/reveal";
import { Stagger, StaggerItem, TiltCard, Magnetic } from "@/components/motion";
import { useT } from "@/lib/i18n";

export default function LandingPage() {
  const { t } = useT();

  const characters = [
    { name: "Cavalry",   src: "/cavalry.png"   },
    { name: "Cleopatra", src: "/cleopatra.png" },
    { name: "Merchant",  src: "/merchant.png"  },
  ];

  return (
    <div className="relative min-h-dvh overflow-hidden text-foreground">
      {/* Background — extended 15% below so the watermark is clipped */}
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
        <PwaRegister />

        {/* ── Nav ── */}
        <header className="sticky top-0 z-40 border-b border-border/40 bg-background/70 backdrop-blur-xl">
          <div className="container flex h-14 items-center justify-between">
            <span className="text-[11px] font-bold uppercase tracking-[0.2em] text-primary/70">
              Roman Adventures
            </span>
            <nav className="flex items-center gap-2">
              <Link href="/teacher/login">
                <Button variant="ghost" size="sm">{t("nav.teacher")}</Button>
              </Link>
              <LanguageToggle />
              <SoundToggle />
              <ThemeToggle />
              <Link href="/login" className="hidden sm:block">
                <Magnetic>
                  <Button size="sm">{t("nav.start")}</Button>
                </Magnetic>
              </Link>
            </nav>
          </div>
        </header>

        {/* ── Hero ── */}
        <section className="container py-10 md:py-14">
          <div className="grid gap-12 md:grid-cols-2 md:items-center">
            <Reveal>
              <div>
                <p className="mb-3 text-sm font-bold uppercase tracking-widest text-primary">
                  Roman Adventures
                </p>
                <h1 className="mb-6 text-balance text-5xl font-extrabold leading-tight text-foreground md:text-6xl">
                  {t("landing.hero1")}{" "}
                  <span className="text-primary">{t("landing.heroHighlight")}</span>
                </h1>
                <Link href="/login">
                  <Magnetic strength={18}>
                    <Button size="lg" className="font-bold shadow-lg">
                      {t("landing.startPlaying")}
                      <ArrowRight className="transition-transform group-hover:translate-x-0.5" />
                    </Button>
                  </Magnetic>
                </Link>
              </div>
            </Reveal>

            <Reveal delay={0.1}>
              <TiltCard className="group relative">
                <div className="glare-sweep overflow-hidden rounded-2xl border border-border/30 shadow-xl">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src="/colloseum.avif"
                    alt="Colosseum"
                    className="h-60 w-full object-cover md:h-72"
                  />
                </div>
                {/* Otto waves hello from the corner of the hero image */}
                <div className="pointer-events-none absolute -bottom-6 -right-3 z-10">
                  <Mascot mood="wave" size={88} />
                </div>
              </TiltCard>
            </Reveal>
          </div>
        </section>

        {/* ── Character Cards ── */}
        <section className="container py-10">
          <Stagger className="grid gap-6 md:grid-cols-3">
            {characters.map(({ name, src }) => (
              <StaggerItem key={name}>
                <TiltCard className="group h-full">
                  <div className="glare-sweep h-full overflow-hidden rounded-2xl border border-border/40 bg-card/80 shadow-lg backdrop-blur-sm">
                    <div className="h-48 w-full overflow-hidden">
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img
                        src={src}
                        alt={name}
                        className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                      />
                    </div>
                    <div className="p-5">
                      <h3 className="text-xl font-bold text-foreground">{name}</h3>
                    </div>
                  </div>
                </TiltCard>
              </StaggerItem>
            ))}
          </Stagger>
        </section>

        {/* ── CTA ── */}
        <section className="py-10" style={{ background: "linear-gradient(135deg, hsl(44 50% 20% / 0.85), hsl(44 60% 26% / 0.85))" }}>
          <div className="container text-center">
            <Reveal>
              <h2 className="mb-6 text-3xl font-extrabold text-foreground md:text-4xl">
                {t("landing.ctaTitle")}
              </h2>
              <Link href="/login">
                <Magnetic strength={18}>
                  <Button size="lg" className="font-bold shadow-lg">
                    {t("landing.ctaBtn")} <ArrowRight />
                  </Button>
                </Magnetic>
              </Link>
            </Reveal>
          </div>
        </section>

        {/* ── Footer ── */}
        <footer className="border-t border-border/30 bg-background/60">
          <div className="container py-8">
            <div className="flex flex-col items-center gap-3 sm:flex-row sm:justify-between">
              <Brand />
            </div>
          </div>
        </footer>
      </div>
    </div>
  );
}
