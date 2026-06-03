import { MessageCircle } from "lucide-react";
import { COMPANY } from "@/lib/content";

export function WhatsAppFloat() {
  return (
    <a
      href={COMPANY.whatsappUrl}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with us on WhatsApp"
      className="animate-wa-float group fixed bottom-7 right-7 z-40 flex size-14 items-center justify-center rounded-full bg-[#25D366] text-2xl shadow-[0_8px_30px_rgba(37,211,102,0.4)] transition-transform hover:scale-110"
    >
      <MessageCircle className="size-7" />
      <span className="pointer-events-none absolute right-[72px] whitespace-nowrap rounded-md border border-border bg-card px-3 py-2 text-xs font-semibold text-foreground opacity-0 transition-opacity group-hover:opacity-100">
        Chat with us
      </span>
    </a>
  );
}

