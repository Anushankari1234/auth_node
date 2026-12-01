export default function Home() {
  return (
    <main className="relative flex min-h-screen items-center justify-center overflow-hidden px-6 py-12 sm:px-10">
      <div
        aria-hidden="true"
        className="bg-primary/10 absolute top-0 left-1/2 h-64 w-64 -translate-x-1/2 rounded-full blur-3xl"
      />

      <section className="animate-rise relative w-full max-w-xl text-center">
        <div className="border-border bg-card text-muted-foreground shadow-card mb-8 inline-flex items-center gap-2 rounded-full border px-4 py-2 text-sm font-medium">
          <span className="bg-accent h-2 w-2 rounded-full" />A small hello from your new app
        </div>

        <div className="rounded-container border-border bg-card shadow-card border p-8 sm:p-12">
          <p className="text-primary mb-4 text-sm font-semibold tracking-[0.18em] uppercase">
            Welcome
          </p>
          <h1 className="font-heading text-foreground text-4xl font-bold tracking-tight text-balance sm:text-5xl">
            Hello, world.
          </h1>
          <p className="text-muted-foreground mx-auto mt-6 max-w-prose text-base leading-7 text-pretty sm:text-lg">
            Your responsive starting point is ready. It looks great on a phone, tablet, or desktop,
            so you can focus on what comes next.
          </p>
          <div className="mt-8 flex flex-col items-center gap-3 sm:flex-row sm:justify-center">
            <a
              className="rounded-control bg-primary text-primary-foreground hover:bg-primary/90 focus-visible:outline-ring inline-flex min-h-11 w-full items-center justify-center px-6 py-3 text-base font-semibold transition duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 active:scale-[0.98] sm:w-auto"
              href="https://nextjs.org/docs"
              target="_blank"
              rel="noreferrer"
            >
              Start building
            </a>
            <span className="text-muted-foreground text-sm">Made to adapt</span>
          </div>
        </div>
      </section>
    </main>
  );
}
