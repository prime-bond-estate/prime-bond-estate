import * as React from "react";
import { cn } from "@/lib/utils";
import { FadeIn } from "@/components/site/motion";

/** Centered max-width content wrapper used across the site. */
export function Container({
  className,
  ...props
}: React.ComponentProps<"div">) {
  return (
    <div
      className={cn("mx-auto w-full max-w-7xl px-6", className)}
      {...props}
    />
  );
}

/** Small gold uppercase eyebrow label. */
export function Tag({ className, ...props }: React.ComponentProps<"span">) {
  return (
    <span
      className={cn(
        "mb-4 inline-block text-[11px] font-semibold uppercase tracking-[0.25em] text-primary",
        className,
      )}
      {...props}
    />
  );
}

/** Large serif section heading. */
export function SectionTitle({
  className,
  ...props
}: React.ComponentProps<"h2">) {
  return (
    <h2
      className={cn(
        "font-heading text-4xl font-semibold leading-tight text-foreground sm:text-5xl",
        className,
      )}
      {...props}
    />
  );
}

/** Page hero used on interior pages (Properties, About, etc.). */
export function PageHero({
  title,
  highlight,
  subtitle,
  breadcrumb,
}: {
  title: string;
  highlight?: string;
  subtitle?: string;
  breadcrumb?: React.ReactNode;
}) {
  return (
    <section className="relative overflow-hidden border-b border-border bg-gradient-to-b from-muted to-background px-4 pt-32 pb-16 text-center sm:pt-40 sm:pb-20">
      <Container>
        <FadeIn>
          {breadcrumb}
          <h1 className="font-heading text-5xl font-semibold sm:text-6xl">
            {title} {highlight && <span className="text-primary">{highlight}</span>}
          </h1>
          {subtitle && (
            <p className="mt-4 text-muted-foreground">{subtitle}</p>
          )}
        </FadeIn>
      </Container>
    </section>
  );
}

