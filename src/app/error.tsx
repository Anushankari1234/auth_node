'use client';

export default function Error({ reset }: { reset: () => void }) {
  return (
    <main className="mx-auto flex min-h-screen max-w-3xl flex-col items-center justify-center gap-4 px-6 text-center">
      <p className="text-destructive text-sm font-semibold tracking-[0.2em] uppercase">
        Something went wrong
      </p>
      <h1 className="font-heading text-3xl font-semibold">Your todos could not be loaded.</h1>
      <button
        className="bg-primary text-primary-foreground rounded-md px-5 py-3 font-semibold"
        onClick={reset}
      >
        Try again
      </button>
    </main>
  );
}
