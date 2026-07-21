import Link from "next/link";
import { Compass } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Brand } from "@/components/brand";

export default function NotFound() {
  return (
    <div className="grid min-h-dvh place-items-center mesh-bg px-4">
      <div className="flex max-w-md flex-col items-center text-center">
        <Brand className="mb-10" />
        <span className="mb-5 grid size-16 place-items-center rounded-2xl bg-secondary">
          <Compass className="size-8 text-primary" />
        </span>
        <h1 className="text-3xl font-semibold tracking-tight">Page not found</h1>
        <p className="mt-2 text-muted-foreground">
          The page you&apos;re looking for doesn&apos;t exist or has moved.
        </p>
        <Link href="/" className="mt-6">
          <Button size="lg">Back to home</Button>
        </Link>
      </div>
    </div>
  );
}
