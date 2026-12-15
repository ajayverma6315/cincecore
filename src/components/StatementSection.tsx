import { Reveal } from './Reveal';

export function StatementSection() {
  return (
    <section id="statement" className="bg-secondary">
      <div className="section-space mx-auto max-w-[1240px] px-5 md:px-8 xl:px-0">
        <Reveal>
          <div className="mx-auto max-w-[1240px] rounded-[24px] bg-white px-6 py-12 text-center sm:px-10 md:rounded-[28px] md:px-14 md:py-16">
            <h2 className="mx-auto max-w-[920px] font-display text-[34px] font-semibold leading-[1.14] tracking-[-0.02em] text-foreground md:text-[44px]">
              Good Interior Decoration Is Not About More.
              <br className="hidden sm:inline" />{' '}
              <span className="text-primary">It Is About Better.</span>
            </h2>
            <p className="mx-auto mt-4 max-w-[580px] text-[15px] leading-[1.8] text-muted-foreground">
              A beautiful home does not need too many things, just the right
              one. We help you choose the right furniture, colors and little
              details to make your home feel comfortable, beautiful and
              complete.
            </p>
            <span
              aria-hidden="true"
              className="mx-auto mt-6 block h-[2.5px] w-10 rounded-full bg-[#3A9BB5]"
            />
          </div>
        </Reveal>
      </div>
    </section>
  );
}
