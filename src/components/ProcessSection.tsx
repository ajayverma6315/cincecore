import { IMAGES, PROCESS_STEPS } from '../data/atelierData';
import { Reveal } from './Reveal';
import { SiteImage } from './SiteImage';

export function ProcessSection() {
  return (
    <section id="process" className="cv-auto bg-secondary">
      <div className="mx-auto max-w-[1240px] px-5 pb-24 md:px-8 lg:px-0">
        <Reveal>
          <p className="eyebrow text-primary/70">How it works</p>
          <h2 className="mt-5 max-w-[560px] font-display text-[34px] font-semibold leading-[1.12] tracking-[-0.02em] text-foreground md:text-[46px]">
            Our process, shaped
            <br />
            around you.
          </h2>
        </Reveal>

        <div className="mt-10 grid gap-10 lg:grid-cols-12 lg:items-start lg:gap-14">
          <div className="lg:col-span-5">
            {PROCESS_STEPS.map((step, idx) => (
              <Reveal key={step.index} delay={idx * 0.08}>
                <div className="border-t border-primary/15 py-7 first:border-t-0 first:pt-0 last:pb-0">
                  <p className="font-display text-[14px] font-medium tracking-[0.18em] text-primary/70">
                    {step.index}
                  </p>
                  <h3 className="mt-2.5 font-display text-[24px] font-medium leading-[1.25] text-foreground">
                    {step.title}
                  </h3>
                  <p className="mt-2.5 text-[15px] leading-[1.75] text-muted-foreground">
                    {step.body}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>

          <Reveal delay={0.1} className="lg:col-span-7 lg:-mt-14">
            <div className="grid grid-cols-2 gap-4 md:gap-5">
              <div className="group col-span-2 overflow-hidden rounded-[16px]">
                <SiteImage
                  src={IMAGES.processWide}
                  alt="Sunlit living room with layered textiles"
                  imgClassName="object-[50%_58%]"
                  className="aspect-[16/9] w-full transition-transform duration-[900ms] ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.04] lg:aspect-[21/10]"
                />
              </div>
              <div className="group overflow-hidden rounded-[16px]">
                <SiteImage
                  src={IMAGES.processMaterial}
                  alt="Kitchen materials and surfaces"
                  className="aspect-[430/286] w-full transition-transform duration-[900ms] ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.04] lg:aspect-[16/10]"
                />
              </div>
              <div className="group overflow-hidden rounded-[16px]">
                <SiteImage
                  src={IMAGES.processDetail}
                  alt="Layered interior detail"
                  className="aspect-[407/283] w-full transition-transform duration-[900ms] ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.04] lg:aspect-[16/10]"
                />
              </div>
            </div>
            <p className="mt-4 text-[12px] uppercase tracking-[0.14em] text-muted-foreground">
              Considered details. Beautifully lived spaces.
            </p>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
