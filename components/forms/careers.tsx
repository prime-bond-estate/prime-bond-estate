"use client";

import { useTransition } from "react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { TextInput } from "@/components/ui/native";
import { submitInquiry } from "@/lib/actions";

export function ApplyButton({ role }: { role: string }) {
  const [pending, startTransition] = useTransition();
  return (
    <Button
      className="h-10 px-5 text-xs uppercase tracking-wider"
      disabled={pending}
      onClick={() => {
        const fd = new FormData();
        fd.set("name", "Career applicant");
        fd.set("property_name", `Career: ${role}`);
        fd.set("contact_method", "Careers");
        fd.set("message", `Application started for: ${role}`);
        startTransition(async () => {
          const res = await submitInquiry(fd);
          toast[res.ok ? "success" : "error"](
            res.ok ? "Application started — we'll be in touch!" : res.message,
          );
        });
      }}
    >
      Apply Now
    </Button>
  );
}

export function OpenApplicationForm() {
  const [pending, startTransition] = useTransition();

  function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const formData = new FormData(form);
    formData.set("property_name", "Open Application");
    formData.set("contact_method", "Careers");
    startTransition(async () => {
      const res = await submitInquiry(formData);
      toast[res.ok ? "success" : "error"](
        res.ok ? "Application submitted!" : res.message,
      );
      if (res.ok) form.reset();
    });
  }

  return (
    <form onSubmit={onSubmit} className="space-y-3">
      <TextInput name="name" required placeholder="Your Full Name" />
      <TextInput name="email" type="email" placeholder="Email Address" />
      <Button type="submit" disabled={pending} className="h-11">
        {pending ? "Submitting…" : "Submit Application"}
      </Button>
    </form>
  );
}
