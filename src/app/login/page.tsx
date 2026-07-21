"use client";

import { useRouter } from "next/navigation";
import { useForm } from "react-hook-form";
import { motion } from "framer-motion";
import { ArrowRight, GraduationCap } from "lucide-react";
import { Brand } from "@/components/brand";
import { ThemeToggle } from "@/components/theme-toggle";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { usePlatformStore } from "@/lib/store";
import { uid } from "@/lib/utils";

interface LoginForm {
  name: string;
  studentId: string;
  className: string;
}

export default function LoginPage() {
  const router = useRouter();
  const upsertStudent = usePlatformStore((s) => s.upsertStudent);
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<LoginForm>();

  const onSubmit = (data: LoginForm) => {
    upsertStudent({
      id: uid("stu"),
      name: data.name.trim(),
      studentId: data.studentId.trim(),
      className: data.className.trim(),
      createdAt: new Date().toISOString(),
    });
    // Stash the current identity for the intro/assessment flow.
    sessionStorage.setItem(
      "lumina-active-student",
      JSON.stringify({
        name: data.name.trim(),
        studentId: data.studentId.trim(),
        className: data.className.trim(),
      }),
    );
    router.push("/assessment/intro");
  };

  return (
    <div className="relative flex min-h-dvh items-center justify-center mesh-bg p-4">
      <header className="absolute inset-x-0 top-0 z-10">
        <div className="container flex h-16 items-center justify-between">
          <Brand />
          <ThemeToggle />
        </div>
      </header>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
        className="w-full max-w-md"
      >
        <div className="rounded-3xl border border-border bg-card p-8 shadow-xl">
          <div className="mb-6 flex flex-col items-center text-center">
            <span className="mb-4 grid size-12 place-items-center rounded-2xl bg-primary/10">
              <GraduationCap className="size-6 text-primary" />
            </span>
            <h1 className="text-2xl font-semibold tracking-tight">
              Let&apos;s get started
            </h1>
            <p className="mt-1.5 text-sm text-muted-foreground">
              No password needed. This helps your teacher see your results.
            </p>
          </div>

          <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
            <div className="space-y-1.5">
              <Label htmlFor="name">Full name</Label>
              <Input
                id="name"
                placeholder="e.g. Aisha Rahman"
                autoComplete="name"
                {...register("name", { required: "Please enter your name" })}
              />
              {errors.name && (
                <p className="text-xs text-destructive">{errors.name.message}</p>
              )}
            </div>

            <div className="space-y-1.5">
              <Label htmlFor="studentId">Student ID</Label>
              <Input
                id="studentId"
                placeholder="e.g. S-10234"
                {...register("studentId", { required: "Please enter your ID" })}
              />
              {errors.studentId && (
                <p className="text-xs text-destructive">
                  {errors.studentId.message}
                </p>
              )}
            </div>

            <div className="space-y-1.5">
              <Label htmlFor="className">Class</Label>
              <Input
                id="className"
                placeholder="e.g. Grade 7B"
                {...register("className", { required: "Please enter your class" })}
              />
              {errors.className && (
                <p className="text-xs text-destructive">
                  {errors.className.message}
                </p>
              )}
            </div>

            <Button
              type="submit"
              size="lg"
              className="w-full"
              disabled={isSubmitting}
            >
              Continue
              <ArrowRight />
            </Button>
          </form>
        </div>
        <p className="mt-6 text-center text-xs text-muted-foreground">
          Your data stays on this device unless a teacher exports it.
        </p>
      </motion.div>
    </div>
  );
}
