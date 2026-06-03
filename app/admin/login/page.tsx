"use client";

import { useTransition } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { FieldLabel, TextInput } from "@/components/ui/native";
import { signInAdmin } from "@/lib/actions";

export default function AdminLoginPage() {
  const router = useRouter();
  const [pending, startTransition] = useTransition();

  function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const formData = new FormData(e.currentTarget);
    startTransition(async () => {
      const res = await signInAdmin(formData);
      if (res.ok) {
        toast.success(res.message);
        router.push("/admin");
        router.refresh();
      } else {
        toast.error(res.message);
      }
    });
  }

  return (
    <div className="flex min-h-screen items-center justify-center bg-muted px-4">
      <div className="w-full max-w-sm rounded-md border border-primary/15 bg-card p-10">
        <div className="mb-9 text-center">
          <div className="mx-auto mb-3 flex size-16 items-center justify-center rounded bg-primary text-2xl font-black text-primary-foreground">
            PB
          </div>
          <h1 className="font-heading text-2xl font-semibold">Admin Portal</h1>
          <p className="text-sm text-muted-foreground">
            Prime Bond Estates Limited
          </p>
        </div>

        <form onSubmit={onSubmit} className="space-y-4">
          <div>
            <FieldLabel htmlFor="email">Email</FieldLabel>
            <TextInput
              id="email"
              name="email"
              type="email"
              required
              placeholder="admin@primebond.com"
            />
          </div>
          <div>
            <FieldLabel htmlFor="password">Password</FieldLabel>
            <TextInput
              id="password"
              name="password"
              type="password"
              required
              placeholder="••••••••"
            />
          </div>
          <Button type="submit" disabled={pending} className="h-11 w-full">
            {pending ? (
              "Signing in..."
            ) : (
              <>
                Sign In <ArrowRight className="size-4" />
              </>
            )}
          </Button>
        </form>

        <p className="mt-5 text-center text-xs text-muted-foreground">
          Create an admin user in your Supabase dashboard
          <br /> (Authentication / Users / Add user).
        </p>
        <Button
          variant="outline"
          className="mt-3 w-full"
          render={<Link href="/" />}
        >
          <ArrowLeft className="size-4" /> Back to Website
        </Button>
      </div>
    </div>
  );
}

