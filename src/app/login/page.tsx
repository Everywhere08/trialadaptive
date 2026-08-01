"use client";

import { useRouter } from "next/navigation";
import { useForm } from "react-hook-form";
import { motion, useAnimation } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { Brand } from "@/components/brand";
import { ThemeToggle } from "@/components/theme-toggle";
import { LanguageToggle } from "@/components/language-toggle";
import { SoundToggle } from "@/components/sound-toggle";
import { Mascot } from "@/components/mascot";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { usePlatformStore } from "@/lib/store";
import { useT } from "@/lib/i18n";
import { playCue } from "@/lib/sfx";
import { uid } from "@/lib/utils";

interface LoginForm {
  name: string;
  age: string;
  className: string;
}

const fade = (delay = 0) => ({
  initial: { opacity: 0, y: 16 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.45, delay, ease: [0.22, 1, 0.36, 1] as const },
});

export default function LoginPage() {
  const router = useRouter();
  const { t } = useT();
  const upsertStudent = usePlatformStore((s) => s.upsertStudent);
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<LoginForm>();

  const shakeControls = useAnimation();

  const onSubmit = (data: LoginForm) => {
    playCue("correct");
    upsertStudent({
      id: uid("stu"),
      name: data.name.trim(),
      studentId: data.age.trim(),
      className: data.className.trim(),
      createdAt: new Date().toISOString(),
    });
    sessionStorage.setItem(
      "lumina-active-student",
      JSON.stringify({
        name: data.name.trim(),
        studentId: data.age.trim(),
        className: data.className.trim(),
      }),
    );
    router.push("/assessment/intro");
  };

  // Invalid submit → the form shakes (a nudge, not a scolding).
  const onInvalid = () => {
    playCue("wrong");
    shakeControls.start({ x: [0, -10, 10, -6, 6, 0], transition: { duration: 0.5 } });
  };

  return (
    <div className="relative flex min-h-dvh items-center justify-center overflow-hidden p-4">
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

      {/* Nav */}
      <header className="absolute inset-x-0 top-0 z-20">
        <div className="container flex h-14 items-center justify-between">
          <Brand />
          <div className="flex items-center gap-2">
            <LanguageToggle />
            <SoundToggle />
            <ThemeToggle />
          </div>
        </div>
      </header>

      {/* Card */}
      <div className="relative z-10 flex w-full max-w-4xl items-center gap-0 overflow-hidden rounded-[2rem] border border-border/50 shadow-[0_24px_64px_-16px_hsl(var(--primary)/0.4)]">

        {/* Left illustration panel */}
        <div className="relative hidden h-full min-h-[520px] w-[45%] md:block">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/colloseum.avif"
            alt="Colosseum"
            className="absolute inset-0 h-full w-full object-cover"
          />
          {/* gradient overlay for text legibility */}
          <div className="absolute inset-0 bg-gradient-to-r from-background/10 via-transparent to-background/60" />
          <div className="absolute bottom-8 left-6 right-6">
            <motion.p
              {...fade(0.3)}
              className="text-2xl font-extrabold leading-snug text-white drop-shadow-lg"
            >
              Roman<br />Adventures
            </motion.p>
          </div>
        </div>

        {/* Right form panel */}
        <div className="flex-1 bg-card/95 p-8 sm:p-10 backdrop-blur-md">
          <motion.div {...fade(0)}>
            {/* Header */}
            <div className="mb-8 flex flex-col items-center text-center">
              <motion.div
                initial={{ scale: 0, rotate: -20 }}
                animate={{ scale: 1, rotate: 0 }}
                transition={{ type: "spring", stiffness: 260, damping: 14, delay: 0.1 }}
                className="mb-4"
              >
                <Mascot mood="wave" size={88} />
              </motion.div>
              <h1 className="text-3xl font-extrabold tracking-tight">{t("login.hi")}</h1>
              <div className="mx-auto mt-3 h-1 w-12 rounded-full bg-primary opacity-60" />
            </div>

            {/* Form */}
            <motion.form
              onSubmit={handleSubmit(onSubmit, onInvalid)}
              className="space-y-5"
              animate={shakeControls}
            >
              {/* Name */}
              <motion.div {...fade(0.12)} className="space-y-1.5">
                <Label htmlFor="name" className="text-sm font-bold uppercase tracking-wider text-muted-foreground">
                  {t("login.nameLabel")}
                </Label>
                <Input
                  id="name"
                  className="h-12 rounded-2xl border-border/60 bg-background/50 text-base focus:border-primary"
                  placeholder={t("login.namePlaceholder")}
                  autoComplete="name"
                  {...register("name", { required: t("login.nameError") })}
                />
                {errors.name && (
                  <p className="text-xs font-semibold text-destructive">{errors.name.message}</p>
                )}
              </motion.div>

              {/* Age */}
              <motion.div {...fade(0.2)} className="space-y-1.5">
                <Label htmlFor="age" className="text-sm font-bold uppercase tracking-wider text-muted-foreground">
                  {t("login.ageLabel")}
                </Label>
                <Input
                  id="age"
                  type="number"
                  min="1"
                  max="99"
                  className="h-12 rounded-2xl border-border/60 bg-background/50 text-base focus:border-primary"
                  placeholder={t("login.agePlaceholder")}
                  {...register("age", { required: t("login.ageError") })}
                />
                {errors.age && (
                  <p className="text-xs font-semibold text-destructive">{errors.age.message}</p>
                )}
              </motion.div>

              {/* Class */}
              <motion.div {...fade(0.28)} className="space-y-1.5">
                <Label htmlFor="className" className="text-sm font-bold uppercase tracking-wider text-muted-foreground">
                  {t("login.classLabel")}
                </Label>
                <Input
                  id="className"
                  className="h-12 rounded-2xl border-border/60 bg-background/50 text-base focus:border-primary"
                  placeholder={t("login.classPlaceholder")}
                  {...register("className", { required: t("login.classError") })}
                />
                {errors.className && (
                  <p className="text-xs font-semibold text-destructive">{errors.className.message}</p>
                )}
              </motion.div>

              <motion.div {...fade(0.36)} whileHover={{ y: -2 }} whileTap={{ scale: 0.98 }}>
                <Button
                  type="submit"
                  size="lg"
                  className="mt-2 h-13 w-full text-base font-extrabold shadow-lg"
                  disabled={isSubmitting}
                >
                  {t("login.go")}
                  <ArrowRight className="size-5" />
                </Button>
              </motion.div>
            </motion.form>

          </motion.div>
        </div>
      </div>
    </div>
  );
}
