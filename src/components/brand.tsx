import Link from "next/link";
import { cn } from "@/lib/utils";

export function Brand({
  className,
  href = "/",
}: {
  className?: string;
  href?: string;
}) {
  return (
    <Link
      href={href}
      className={cn("group inline-flex items-center gap-2.5", className)}
      aria-label="Roman Adventures home"
    >
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src="/hat.png"
        alt=""
        className="size-10 object-contain transition-transform group-hover:-rotate-6 group-hover:scale-110"
      />
      <span className="font-display text-xl font-bold tracking-wide text-[hsl(var(--primary))]">
        Roman Adventures
      </span>
    </Link>
  );
}
