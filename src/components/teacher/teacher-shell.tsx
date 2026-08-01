"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { motion } from "framer-motion";
import {
  BarChart3,
  Landmark,
  LogOut,
  Menu,
  Scroll,
  Trophy,
  Users,
  X,
} from "lucide-react";
import { Brand } from "@/components/brand";
import { ThemeToggle } from "@/components/theme-toggle";
import { LanguageToggle } from "@/components/language-toggle";
import { SoundToggle } from "@/components/sound-toggle";
import { Button } from "@/components/ui/button";
import { useT } from "@/lib/i18n";
import { cn } from "@/lib/utils";

const NAV = [
  { href: "/teacher", labelKey: "tnav.dashboard", icon: Landmark },
  { href: "/teacher/students", labelKey: "tnav.students", icon: Users },
  { href: "/teacher/questions", labelKey: "tnav.questions", icon: Scroll },
  { href: "/teacher/results", labelKey: "tnav.results", icon: Trophy },
  { href: "/teacher/analytics", labelKey: "tnav.analytics", icon: BarChart3 },
];

export function TeacherShell({ children }: { children: React.ReactNode }) {
  const router = useRouter();
  const pathname = usePathname();
  const { t } = useT();
  const [authed, setAuthed] = useState<boolean | null>(null);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const ok = sessionStorage.getItem("lumina-teacher") === "1";
    setAuthed(ok);
    if (!ok) router.replace("/teacher/login");
  }, [router]);

  const logout = () => {
    sessionStorage.removeItem("lumina-teacher");
    router.push("/teacher/login");
  };

  if (authed === null) {
    return (
      <div className="grid min-h-dvh place-items-center">
        <motion.span
          className="size-10 rounded-2xl bg-gradient-to-br from-primary to-accent"
          animate={{ rotate: 360 }}
          transition={{ duration: 1.4, repeat: Infinity, ease: "linear" }}
        />
      </div>
    );
  }
  if (!authed) return null;

  const SidebarLinks = () => (
    <nav className="flex flex-col gap-1">
      {NAV.map((item) => {
        const active =
          item.href === "/teacher"
            ? pathname === "/teacher"
            : pathname.startsWith(item.href);
        return (
          <Link
            key={item.href}
            href={item.href}
            onClick={() => setOpen(false)}
            className={cn(
              "group relative flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium transition-colors",
              active
                ? "text-primary"
                : "text-muted-foreground hover:bg-secondary hover:text-foreground",
            )}
          >
            {active && (
              <motion.span
                layoutId="tnav-active"
                className="absolute inset-0 -z-10 rounded-xl bg-primary/10"
                transition={{ type: "spring", stiffness: 400, damping: 32 }}
              />
            )}
            <item.icon className="size-4 transition-transform duration-300 group-hover:-rotate-12 group-hover:scale-110" />
            {t(item.labelKey)}
          </Link>
        );
      })}
    </nav>
  );

  return (
    <div className="min-h-dvh bg-background">
      {/* Desktop sidebar */}
      <aside className="fixed inset-y-0 left-0 z-30 hidden w-64 flex-col border-r border-border bg-card/50 px-4 py-5 lg:flex">
        <Brand className="px-2" />
        <div className="mt-8 flex-1">
          <SidebarLinks />
        </div>
        <div className="space-y-2 border-t border-border pt-4">
          <div className="flex items-center justify-between px-2">
            <span className="text-xs text-muted-foreground">{t("tnav.theme")}</span>
            <div className="flex items-center gap-2">
              <LanguageToggle />
              <SoundToggle />
              <ThemeToggle />
            </div>
          </div>
          <Button variant="ghost" className="w-full justify-start" onClick={logout}>
            <LogOut className="size-4" /> {t("tnav.signOut")}
          </Button>
        </div>
      </aside>

      {/* Mobile top bar */}
      <div className="sticky top-0 z-30 flex h-16 items-center justify-between border-b border-border bg-card/70 px-4 backdrop-blur-xl lg:hidden">
        <Brand />
        <div className="flex items-center gap-2">
          <LanguageToggle />
          <ThemeToggle />
          <Button variant="outline" size="icon" onClick={() => setOpen(true)}>
            <Menu className="size-4" />
          </Button>
        </div>
      </div>

      {/* Mobile drawer */}
      {open && (
        <div className="fixed inset-0 z-40 lg:hidden">
          <div
            className="absolute inset-0 bg-black/50 backdrop-blur-sm"
            onClick={() => setOpen(false)}
          />
          <motion.aside
            initial={{ x: -280 }}
            animate={{ x: 0 }}
            className="absolute inset-y-0 left-0 w-64 border-r border-border bg-card px-4 py-5"
          >
            <div className="flex items-center justify-between">
              <Brand />
              <Button variant="ghost" size="icon" onClick={() => setOpen(false)}>
                <X className="size-4" />
              </Button>
            </div>
            <div className="mt-8">
              <SidebarLinks />
            </div>
            <Button
              variant="ghost"
              className="mt-4 w-full justify-start"
              onClick={logout}
            >
              <LogOut className="size-4" /> {t("tnav.signOut")}
            </Button>
          </motion.aside>
        </div>
      )}

      <main className="lg:pl-64">
        <div className="container max-w-6xl py-8">{children}</div>
      </main>
    </div>
  );
}
