import { MARQUEE_ITEMS } from "@/lib/content";
import { Diamond } from "lucide-react";

export function Marquee() {
  // Duplicate the list so the -50% translate animation loops seamlessly.
  const items = [...MARQUEE_ITEMS, ...MARQUEE_ITEMS];
  return (
    <div className="flex h-12 items-center overflow-hidden bg-primary">
      <div className="animate-marquee flex gap-12 whitespace-nowrap">
        {items.map((item, i) => (
          <span
            key={i}
            className="flex items-center gap-12 text-xs font-bold uppercase tracking-[0.25em] text-primary-foreground"
          >
            {item}
            <Diamond className="size-3 fill-current text-primary-foreground/40" />
          </span>
        ))}
      </div>
    </div>
  );
}
