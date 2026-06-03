"use client";

import { useTransition } from "react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { TextInput } from "@/components/ui/native";
import { subscribeNewsletter } from "@/lib/actions";

export function NewsletterForm() {
  const [pending, startTransition] = useTransition();

  function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const formData = new FormData(form);
    startTransition(async () => {
      const res = await subscribeNewsletter(formData);
      toast[res.ok ? "success" : "error"](res.message);
      if (res.ok) form.reset();
    });
  }

  return (
    <form onSubmit={onSubmit} className="flex w-full max-w-md flex-1 gap-2">
      <TextInput
        type="email"
        name="email"
        required
        placeholder="Enter your email address…"
      />
      <Button type="submit" disabled={pending} className="h-11 px-6">
        {pending ? "…" : "Subscribe"}
      </Button>
    </form>
  );
}
