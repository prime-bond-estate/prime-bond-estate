import * as React from "react";
import { cn } from "@/lib/utils";

/**
 * Lightweight native form controls styled to match the shadcn look.
 * Native elements guarantee correct FormData submission with Server Actions.
 */

export const fieldClasses =
  "flex h-11 w-full rounded-lg border border-input bg-input/20 px-4 py-2 text-sm text-foreground outline-none transition-colors placeholder:text-muted-foreground/70 focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/40 disabled:cursor-not-allowed disabled:opacity-50";

export function TextInput({
  className,
  ...props
}: React.ComponentProps<"input">) {
  return <input className={cn(fieldClasses, className)} {...props} />;
}

export function TextArea({
  className,
  ...props
}: React.ComponentProps<"textarea">) {
  return (
    <textarea
      className={cn(fieldClasses, "h-auto resize-y py-3", className)}
      {...props}
    />
  );
}

export function NativeSelect({
  className,
  children,
  ...props
}: React.ComponentProps<"select">) {
  return (
    <select
      className={cn(fieldClasses, "cursor-pointer pr-10", className)}
      {...props}
    >
      {children}
    </select>
  );
}

export function FieldLabel({
  className,
  ...props
}: React.ComponentProps<"label">) {
  return (
    <label
      className={cn(
        "mb-1.5 block text-[11px] font-semibold uppercase tracking-[0.15em] text-primary",
        className,
      )}
      {...props}
    />
  );
}
