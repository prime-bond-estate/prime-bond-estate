"use client";

import { useTransition } from "react";
import { MessageCircle } from "lucide-react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { NativeSelect, TextArea, TextInput } from "@/components/ui/native";
import { submitInquiry } from "@/lib/actions";
import { COMPANY } from "@/lib/content";

export function InquiryForm({ propertyName }: { propertyName: string }) {
  const [pending, startTransition] = useTransition();

  function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const formData = new FormData(form);
    startTransition(async () => {
      const res = await submitInquiry(formData);
      toast[res.ok ? "success" : "error"](res.message);
      if (res.ok) form.reset();
    });
  }

  return (
    <form onSubmit={onSubmit} className="space-y-3">
      <input type="hidden" name="property_name" value={propertyName} />
      <TextInput name="name" required placeholder="Your Full Name" />
      <TextInput name="phone" type="tel" placeholder="Phone Number" />
      <TextInput name="email" type="email" placeholder="Email Address" />
      <NativeSelect name="contact_method" defaultValue="">
        <option value="" disabled>
          How are you contacting us?
        </option>
        <option>WhatsApp</option>
        <option>Phone Call</option>
        <option>Email</option>
        <option>Physical Visit</option>
      </NativeSelect>
      <TextArea name="message" rows={3} placeholder="Message (optional)…" />
      <Button type="submit" disabled={pending} className="h-11 w-full">
        {pending ? "Sending…" : "Send Enquiry"}
      </Button>
      <a
        href={COMPANY.whatsappUrl}
        target="_blank"
        rel="noopener noreferrer"
        className="flex h-11 w-full items-center justify-center gap-2 rounded-lg bg-[#25D366] text-xs font-semibold uppercase tracking-wider text-white transition-colors hover:bg-[#1da851]"
      >
        <MessageCircle className="size-4" /> Chat on WhatsApp
      </a>
    </form>
  );
}
