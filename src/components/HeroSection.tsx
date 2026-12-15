import { ArrowDown } from 'lucide-react';
import { HERO_STATS, IMAGES } from '../data/atelierData';
import { SiteImage } from './SiteImage';

export function HeroSection() {
  return (
    <section id="top" className="bg-secondary">
      <div className="section-space mx-auto max-w-[1240px] px-5 md:px-8 xl:px-0">
        <div className="grid gap-8 md:gap-10 lg:grid-cols-[1.05fr_1fr] lg:grid-rows-[1fr_auto] lg:gap-x-12 lg:gap-y-12">
          {/* Intro: Single-line H1, Copy, and CTA */}
          <div className="order-1 lg:col-start-1 lg:row-start-1">
            <h1 className="max-w-full font-display text-[clamp(2.25rem,10vw,4.875rem)] font-normal leading-[1.02] tracking-[-0.03em] text-foreground sm:text-[48px] lg:text-[45px] xl:text-[45px]">
              Interior Designers in Jaipur for Homes Designed Around You
            </h1>

            <p className="mt-5 max-w-[390px] text-[15px] leading-[1.7] text-muted-foreground lg:mt-8">
              Cinecore Interior Design works on home interiors across Jaipur from complete 1–4 BHK homes to individual kitchens, bathrooms and bedrooms. We help plan room layouts, furniture placement and design details to make the best use of your available space.
            </p>

            <button
              type="button"
              onClick={() => document.getElementById('work')?.scrollIntoView({ behavior: 'smooth' })}
              className="mt-6 inline-flex h-12 items-center justify-center bg-primary px-8 text-[13.5px] font-medium text-primary-foreground transition-colors hover:bg-deep"
            >
              Explore our work
            </button>
          </div>

          {/* Right Column (Desktop) / Middle (Mobile): Overlapping Dual Photos + Scroll Arrow */}
          <div className="relative order-2 pr-10 pb-6 md:pb-0 md:pr-10 lg:col-start-2 lg:row-start-1 lg:row-span-2 lg:pr-12">
            <div className="group ml-auto w-[70%] overflow-hidden">
              <SiteImage
                src={IMAGES.homeHeroMain}
                alt="Sunlit Indian living room with warm wood details and a patterned rug"
                eager
                priority="high"
                sizes="(max-width: 767px) 66vw, 420px"
                className="aspect-[447/383] w-full"
                imgClassName="transition-transform duration-[1100ms] ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.03]"
              />
            </div>

            <div className="group relative z-10 -mt-[28%] w-[74%] overflow-hidden">
              <SiteImage
                src={IMAGES.homeHeroDetail}
                alt="Bright Indian living room with neutral chairs and soft daylight"
                eager
                priority="auto"
                sizes="(max-width: 767px) 70vw, 440px"
                className="aspect-[508/328] w-full"
                imgClassName="transition-transform duration-[1100ms] ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.03]"
              />
            </div>

            <button
              type="button"
              onClick={() => document.getElementById('statement')?.scrollIntoView({ behavior: 'smooth' })}
              aria-label="Scroll to next section"
              className="absolute bottom-0 right-0 flex h-12 w-12 items-center justify-center bg-primary text-primary-foreground transition-colors hover:bg-deep md:h-14 md:w-14"
            >
              <ArrowDown className="h-5 w-5 stroke-[1.75]" />
            </button>
          </div>

          {/* Stats: Below images on mobile in a single 3-column row; bottom-left on desktop */}
          <dl className="order-3 grid grid-cols-3 gap-3 sm:gap-6 lg:col-start-1 lg:row-start-2 lg:flex lg:flex-wrap lg:gap-x-12 lg:self-end">
            {HERO_STATS.map((stat) => (
              <div key={stat.label}>
                <dt className="font-display text-[28px] font-normal leading-none text-primary sm:text-[36px] md:text-[42px]">
                  {stat.value}
                </dt>
                <dd className="mt-2 text-[11px] leading-[1.35] text-muted-foreground sm:mt-2.5 sm:text-[12px]">
                  {stat.label}
                </dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </section>
  );
}

