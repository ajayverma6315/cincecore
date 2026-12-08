import { IMAGES } from '../data/atelierData';
import { Reveal } from './Reveal';
import { SiteImage } from './SiteImage';

export function AboutBannerSection() {
  return (
    <section className="cv-auto bg-primary text-primary-foreground">
      <div className="section-space mx-auto max-w-[1240px] px-5 md:px-8 xl:px-0">
        <div className="grid items-center gap-8 md:gap-10 lg:grid-cols-[1fr_479px] lg:gap-14">
          <Reveal>
            <p className="eyebrow text-primary-foreground/60">
              Vastu for your home
            </p>
            <h2 className="mt-4 max-w-[560px] font-display text-[34px] font-semibold leading-[1.12] tracking-[-0.02em] md:text-[46px]">
              We plan your home with Vastu in mind.
            </h2>
            <p className="mt-4 max-w-[500px] text-[15px] leading-[1.8] text-primary-foreground/75">
              Tell us what your family wants. We will look at your floor plan
              and plan each room around your needs.
            </p>
            <p className="mt-3 max-w-[500px] text-[15px] leading-[1.8] text-primary-foreground/75">
              We will explain which changes can work and which depend on the
              walls and layout already in place.
            </p>
            <a
              href="/contact/"
              className="mt-6 inline-flex h-[52px] items-center justify-center rounded-full bg-white px-8 text-[13px] font-medium text-primary transition-colors hover:bg-secondary"
            >
              Talk about your home
            </a>
          </Reveal>

          <Reveal delay={0.12}>
            <div className="relative">
              <div className="overflow-hidden rounded-[18px]">
                <SiteImage
                  src={IMAGES.homeHeroMain}
                  alt="Sunlit Indian living room with open space and natural light"
                  className="aspect-[479/439] w-full"
                />
              </div>
              <div className="absolute -bottom-6 left-5 w-[240px] rounded-[12px] bg-deep p-5">
                <p className="font-display text-[21px] leading-none">Room by room</p>
                <p className="mt-2 text-[11px] uppercase tracking-[0.14em] text-primary-foreground/60">
                  Vastu in your room plan
                </p>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
