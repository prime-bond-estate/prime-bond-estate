export default function Loading() {
  return (
    <div className="space-y-6">
      <div className="h-12 w-56 animate-pulse rounded bg-card" />
      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {Array.from({ length: 4 }).map((_, i) => (
          <div key={i} className="h-32 animate-pulse rounded-md bg-card" />
        ))}
      </div>
      <div className="h-96 animate-pulse rounded-md bg-card" />
    </div>
  );
}
