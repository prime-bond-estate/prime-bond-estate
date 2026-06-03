import Link from "next/link";
import { Home } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function NotFound() {
  return (
    <main className="flex min-h-screen items-center justify-center bg-background px-6 text-center">
      <div className="max-w-md">
        <p className="text-xs font-semibold uppercase tracking-[0.25em] text-primary">
          Page not found
        </p>
        <h1 className="mt-4 font-heading text-5xl font-semibold">
          This page is unavailable.
        </h1>
        <p className="mt-4 text-muted-foreground">
          Use the homepage to continue browsing Prime Bond Estates.
        </p>
        <Button className="mt-8 h-11 px-6" render={<Link href="/" />}>
          <Home className="size-4" /> Go Home
        </Button>
      </div>
    </main>
  );
}
