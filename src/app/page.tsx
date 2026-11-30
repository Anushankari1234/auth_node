import CounterCard from './counter-card';

export default function Home() {

  return (
    <main className="flex min-h-screen items-center justify-center px-6 py-12">
      <section className="animate-fade-up w-full max-w-lg" aria-labelledby="counter-title">
        <div className="mb-8 space-y-3 text-center">
          <p className="text-primary text-sm font-semibold tracking-[0.16em] uppercase">
            Simple utility
          </p>
          <h1
            id="counter-title"
            className="font-heading text-4xl font-bold tracking-tight text-balance sm:text-5xl"
          >
            Keep count.
          </h1>
          <p className="text-muted-foreground mx-auto max-w-md text-base leading-6">
            Adjust the number with one clear tap, or reset it whenever you need a fresh start.
          </p>
        </div>

        <CounterCard />
      </section>
    </main>
  );
}
