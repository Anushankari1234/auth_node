'use client';

import { useState } from 'react';

export default function CounterCard() {
  const [count, setCount] = useState(0);

  return (
    <div className="counter-card rounded-container bg-card ring-foreground/5 p-6 shadow-[0_16px_40px_rgb(30_41_59/0.08)] ring-1 sm:p-8">
      <div
        className="rounded-container bg-muted mb-8 flex min-h-40 items-center justify-center px-6 py-8"
        aria-live="polite"
        aria-atomic="true"
      >
        <output className="font-heading text-card-foreground text-8xl font-bold tracking-tight tabular-nums sm:text-9xl">
          {count}
        </output>
      </div>

      <div className="grid grid-cols-2 gap-3">
        <button
          type="button"
          className="control-button"
          onClick={() => setCount((currentCount) => currentCount - 1)}
          aria-label="Decrease count"
        >
          <span aria-hidden="true" className="mr-2 text-xl leading-none">
            −
          </span>
          Decrease
        </button>
        <button
          type="button"
          className="control-button border-primary bg-primary text-primary-foreground hover:bg-primary/90"
          onClick={() => setCount((currentCount) => currentCount + 1)}
          aria-label="Increase count"
        >
          <span aria-hidden="true" className="mr-2 text-xl leading-none">
            +
          </span>
          Increase
        </button>
      </div>

      <button
        type="button"
        className="rounded-control text-muted-foreground decoration-border hover:text-foreground focus-visible:outline-ring mt-3 min-h-12 w-full px-4 py-3 text-base font-semibold underline decoration-2 underline-offset-4 transition-colors duration-150 focus-visible:outline-3 focus-visible:outline-offset-3 active:scale-[0.98]"
        onClick={() => setCount(0)}
      >
        Reset count
      </button>
    </div>
  );
}
