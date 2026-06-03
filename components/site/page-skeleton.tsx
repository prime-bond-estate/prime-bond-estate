import { Container } from "@/components/site/primitives";

export function PageSkeleton() {
  return (
    <div className="pt-28">
      <section className="border-b border-border bg-muted py-16">
        <Container>
          <div className="mx-auto h-4 w-32 animate-pulse rounded bg-primary/20" />
          <div className="mx-auto mt-6 h-14 max-w-xl animate-pulse rounded bg-card" />
          <div className="mx-auto mt-4 h-5 max-w-md animate-pulse rounded bg-card" />
        </Container>
      </section>
      <Container className="grid gap-6 py-16 sm:grid-cols-2 lg:grid-cols-3">
        {Array.from({ length: 6 }).map((_, i) => (
          <div
            key={i}
            className="h-72 animate-pulse rounded-md border border-border bg-card"
          />
        ))}
      </Container>
    </div>
  );
}
