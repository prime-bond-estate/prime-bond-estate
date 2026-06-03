"use client";

import { useTransition } from "react";
import { Mail } from "lucide-react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import {
  FieldLabel,
  NativeSelect,
  TextArea,
  TextInput,
} from "@/components/ui/native";
import { submitContact } from "@/lib/actions";
import { CONTACT_SUBJECTS } from "@/lib/content";

export function ContactForm() {
  const [pending, startTransition] = useTransition();

  function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const formData = new FormData(form);
    startTransition(async () => {
      const res = await submitContact(formData);
      toast[res.ok ? "success" : "error"](res.message);
      if (res.ok) form.reset();
    });
  }

  return (
    <form onSubmit={onSubmit} className="space-y-4">
      <div>
        <FieldLabel htmlFor="c-name">Full Name</FieldLabel>
        <TextInput id="c-name" name="name" required placeholder="John Doe" />
      </div>
      <div>
        <FieldLabel htmlFor="c-email">Email</FieldLabel>
        <TextInput
          id="c-email"
          name="email"
          type="email"
          placeholder="john@email.com"
        />
      </div>
      <div>
        <FieldLabel htmlFor="c-phone">Phone</FieldLabel>
        <TextInput id="c-phone" name="phone" type="tel" placeholder="+234…" />
      </div>
      <div>
        <FieldLabel htmlFor="c-subject">Subject</FieldLabel>
        <NativeSelect id="c-subject" name="subject" defaultValue={CONTACT_SUBJECTS[0]}>
          {CONTACT_SUBJECTS.map((s) => (
            <option key={s}>{s}</option>
          ))}
        </NativeSelect>
      </div>
      <div>
        <FieldLabel htmlFor="c-message">Message</FieldLabel>
        <TextArea
          id="c-message"
          name="message"
          rows={4}
          placeholder="Tell us more about what you need…"
        />
      </div>
      <Button type="submit" disabled={pending} className="h-11 w-full">
        {pending ? (
          "Sending..."
        ) : (
          <>
            Send Message <Mail className="size-4" />
          </>
        )}
      </Button>
    </form>
  );
}
