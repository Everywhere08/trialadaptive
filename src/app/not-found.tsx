import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Brand } from "@/components/brand";
import { Mascot } from "@/components/mascot";
import { Magnetic } from "@/components/motion";

export default function NotFound() {
  return (
    <div className="grid min-h-dvh place-items-center mesh-bg px-4">
      <div className="flex max-w-md flex-col items-center text-center">
        <Brand className="mb-10" />
        <Mascot mood="oops" size={120} />
        <h1 className="mt-6 text-3xl font-semibold tracking-tight">Lost in the ruins</h1>
        <p className="mt-2 text-muted-foreground">
          The page you&apos;re looking for doesn&apos;t exist or has moved.
        </p>
        <Link href="/" className="mt-6">
          <Magnetic strength={16}>
            <Button size="lg">Back to home</Button>
          </Magnetic>
        </Link>
      </div>
    </div>
  );
}
