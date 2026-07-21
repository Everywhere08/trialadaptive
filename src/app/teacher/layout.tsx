"use client";

import { usePathname } from "next/navigation";
import { TeacherShell } from "@/components/teacher/teacher-shell";

export default function TeacherLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const pathname = usePathname();
  // The login route renders standalone (no shell / auth gate).
  if (pathname === "/teacher/login") return <>{children}</>;
  return <TeacherShell>{children}</TeacherShell>;
}
