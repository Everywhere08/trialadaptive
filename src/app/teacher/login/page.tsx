"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { motion } from "framer-motion";
import { KeyRound, Lock } from "lucide-react";
import { Brand } from "@/components/brand";
import { ThemeToggle } from "@/components/theme-toggle";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

const TEACHER_PASSWORD =
  process.env.NEXT_PUBLIC_TEACHER_PASSWORD ?? "admin123";

export default function TeacherLoginPage() {
  const router = useRouter();
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    if (password === TEACHER_PASSWORD) {
      sessionStorage.setItem("lumina-teacher", "1");
      router.push("/teacher");
    } else {
      setError("Incorrect password. Try again.");
    }
  };

  return (
    <div className="relative flex min-h-dvh items-center justify-center mesh-bg p-4">
      <header className="absolute inset-x-0 top-0">
        <div className="container flex h-16 items-center justify-between">
          <Brand />
          <ThemeToggle />
        </div>
      </header>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="w-full max-w-sm"
      >
        <div className="rounded-3xl border border-border bg-card p-8 shadow-xl">
          <div className="mb-6 flex flex-col items-center text-center">
            <span className="mb-4 grid size-12 place-items-center rounded-2xl bg-primary/10">
              <Lock className="size-6 text-primary" />
            </span>
            <h1 className="text-2xl font-semibold tracking-tight">Teacher access</h1>
            <p className="mt-1.5 text-sm text-muted-foreground">
              Enter the admin password to manage the platform.
            </p>
          </div>

          <form onSubmit={submit} className="space-y-4">
            <div className="space-y-1.5">
              <Label htmlFor="pw">Password</Label>
              <Input
                id="pw"
                type="password"
                placeholder="••••••••"
                value={password}
                onChange={(e) => {
                  setPassword(e.target.value);
                  setError("");
                }}
                autoFocus
              />
              {error && <p className="text-xs text-destructive">{error}</p>}
            </div>
            <Button type="submit" size="lg" className="w-full">
              <KeyRound className="size-4" /> Unlock dashboard
            </Button>
          </form>
          <p className="mt-4 text-center text-xs text-muted-foreground">
            Default demo password: <code className="rounded bg-secondary px-1.5 py-0.5">admin123</code>
          </p>
        </div>
      </motion.div>
    </div>
  );
}
