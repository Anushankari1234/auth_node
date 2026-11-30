export default function Loading() {
  return (
    <main
      className="mx-auto min-h-screen max-w-3xl px-6 py-16"
      role="status"
      aria-label="Loading todos"
    >
      <div className="bg-muted h-12 w-48 animate-pulse rounded-md" />
      <div className="mt-10 space-y-3">
        {Array.from({ length: 4 }, (_, index) => (
          <div
            className="bg-card ring-foreground/10 h-16 animate-pulse rounded-xl ring-1"
            key={`loading-skeleton-${index}`}
          />
        ))}
      </div>
    </main>
  );
}
