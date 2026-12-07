export function NotFoundPage() {
  return (
    <main className="section-space mx-auto grid min-h-[65vh] max-w-[1240px] items-center gap-12 px-5 md:grid-cols-[1fr_0.85fr] md:px-8 xl:px-0">
      <section aria-labelledby="not-found-title">
        <p className="eyebrow text-primary">A little off the plan</p>
        <p aria-hidden="true" className="font-display text-[clamp(88px,13vw,150px)] font-bold leading-[0.8] tracking-[-0.09em] text-primary">404</p>
        <h1 id="not-found-title" className="mt-8 max-w-[540px] text-4xl leading-[1.04] md:text-5xl">
          This page is out of place.
        </h1>
        <p className="mt-4 max-w-[390px] text-base leading-7 text-foreground/75">
          We couldn’t find this page. Let’s get you back to the right room.
        </p>
        <a href="/" className="mt-7 inline-flex min-h-[50px] items-center gap-2 rounded-full bg-primary px-6 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90">
          Back to Home <span aria-hidden="true">→</span>
        </a>
      </section>
      <div
        aria-hidden="true"
        className="relative grid min-h-[240px] place-items-center overflow-hidden border border-white/20 bg-[linear-gradient(rgba(248,248,246,.045)_1px,transparent_1px),linear-gradient(90deg,rgba(248,248,246,.045)_1px,transparent_1px)] bg-[size:36px_36px] md:min-h-[360px]"
      >
        <span className="absolute left-1/2 top-0 h-full w-px bg-white/20" />
        <span className="absolute left-0 top-1/2 h-px w-full bg-white/20" />
        <span className="relative z-10 flex aspect-square w-40 rotate-[-7deg] items-end border border-white/70 p-4 text-[10px] tracking-[0.2em] text-white/75 md:w-[min(70%,260px)]">
          ROOM 404
          <span className="absolute -right-px -top-px h-[42%] w-[42%] rounded-bl-full border-b border-l border-white/70" />
        </span>
        <span className="absolute right-[26%] top-[27%] z-20 h-3 w-3 rounded-full bg-primary shadow-[0_0_0_7px_rgba(255,54,134,.14)]" />
      </div>
    </main>
  );
}
