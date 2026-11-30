export default function Home() {
  return (
    <main className="flex min-h-screen items-center justify-center px-6 py-12">
      <section className="flex w-full max-w-2xl flex-col items-center gap-8 text-center">
        <div className="bg-primary text-primary-foreground flex size-16 items-center justify-center rounded-full shadow-sm">
          <span className="text-2xl font-semibold" aria-hidden="true">
            H
          </span>
        </div>
        <div className="flex flex-col gap-3">
          <p className="text-primary text-sm font-medium tracking-[0.2em] uppercase">Welcome</p>
          <h1 className="text-4xl font-semibold tracking-tight text-balance sm:text-5xl">
            Hello, world.
          </h1>
          <p className="text-muted-foreground mx-auto max-w-prose text-base leading-7 text-pretty">
            A simple starting point for something thoughtful.
          </p>
        </div>
      </section>
    </main>
  );
}
