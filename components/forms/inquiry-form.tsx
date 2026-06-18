"use client";

import { useState, useTransition } from "react";
import { MessageCircle } from "lucide-react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { NativeSelect, TextArea, TextInput } from "@/components/ui/native";
import { submitInquiry } from "@/lib/actions";
import { COMPANY } from "@/lib/content";

export function InquiryForm({ propertyName }: { propertyName: string }) {
  const [pending, startTransition] = useTransition();
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [contactMethod, setContactMethod] = useState("");
  const [message, setMessage] = useState("");

  const buildWhatsAppUrl = () => {
    const base = `https://wa.me/${COMPANY.whatsapp}`;
    const textParts = [
      `Hello Prime Bond Estates, I am making an enquiry about *${propertyName}*.`,
      "",
      `*My Details:*`,
      `- *Name:* ${name || "Not provided"}`,
      `- *Phone:* ${phone || "Not provided"}`,
      `- *Email:* ${email || "Not provided"}`,
      `- *Preferred Contact:* ${contactMethod || "WhatsApp"}`,
    ];
    
    if (message) {
      textParts.push("", `*Message:*`, message);
    }

    const text = encodeURIComponent(textParts.join("\n"));
    return `${base}?text=${text}`;
  };

  function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const formData = new FormData(form);
    startTransition(async () => {
      const res = await submitInquiry(formData);
      toast[res.ok ? "success" : "error"](res.message);
      if (res.ok) {
        window.open(buildWhatsAppUrl(), "_blank");
        form.reset();
        setName("");
        setPhone("");
        setEmail("");
        setContactMethod("");
        setMessage("");
      }
    });
  }

  return (
    <form onSubmit={onSubmit} className="space-y-3">
      <input type="hidden" name="property_name" value={propertyName} />
      <TextInput
        name="name"
        required
        placeholder="Your Full Name"
        value={name}
        onChange={(e) => setName(e.target.value)}
      />
      <TextInput
        name="phone"
        type="tel"
        placeholder="Phone Number"
        value={phone}
        onChange={(e) => setPhone(e.target.value)}
      />
      <TextInput
        name="email"
        type="email"
        placeholder="Email Address"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
      />
      <NativeSelect
        name="contact_method"
        value={contactMethod}
        onChange={(e) => setContactMethod(e.target.value)}
        required
      >
        <option value="" disabled>
          How are you contacting us?
        </option>
        <option value="WhatsApp">WhatsApp</option>
        <option value="Phone Call">Phone Call</option>
        <option value="Email">Email</option>
        <option value="Physical Visit">Physical Visit</option>
      </NativeSelect>
      <TextArea
        name="message"
        rows={3}
        placeholder="Message (optional)…"
        value={message}
        onChange={(e) => setMessage(e.target.value)}
      />
      <Button type="submit" disabled={pending} className="h-11 w-full">
        {pending ? "Sending…" : "Send Enquiry"}
      </Button>
      <a
        href={`https://wa.me/${COMPANY.whatsapp}?text=${encodeURIComponent(
          `Hello Prime Bond Estates, I am interested in inquiring about *${propertyName}*.`
        )}`}
        target="_blank"
        rel="noopener noreferrer"
        className="flex h-11 w-full items-center justify-center gap-2 rounded-lg bg-[#25D366] text-xs font-semibold uppercase tracking-wider text-white transition-colors hover:bg-[#1da851]"
      >
        <MessageCircle className="size-4" /> Chat on WhatsApp
      </a>
    </form>
  );
}
