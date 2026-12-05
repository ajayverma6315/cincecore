import { Reveal } from './Reveal';

export function StatementSection() {
  return (
    <section id="statement" className="bg-secondary">
      <div className="section-space mx-auto max-w-[1240px] px-5 md:px-8 xl:px-0">
        <Reveal>
          <div className="mx-auto max-w-[840px] rounded-[24px] bg-white px-6 py-10 text-center sm:px-10 md:rounded-[28px] md:px-14 md:py-12">
            <h2 className="font-display text-[26px] font-semibold leading-[1.18] tracking-[-0.02em] text-foreground sm:text-[32px] md:text-[38px]">
              Good Interior Decoration Is Not About More.
              <br className="hidden sm:inline" /> It Is About Better.
            </h2>
            <p className="mx-auto mt-4 max-w-[540px] text-[14px] leading-[1.65] text-muted-foreground sm:text-[15px]">
              A beautiful home does not need too many things, just the right
              one. We help you choose the right furniture, colors and little
              details to make your home feel comfortable, beautiful and
              complete.
            </p>
            <span
              aria-hidden="true"
              className="mx-auto mt-5 block h-[2.5px] w-9 rounded-full bg-[#3A9BB5]"
            />
          </div>
        </Reveal>
      </div>
    </section>
  );
}
