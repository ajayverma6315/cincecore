import { IMAGES } from '../data/atelierData';
import { Reveal } from './Reveal';
import { SiteImage } from './SiteImage';

export function AboutBannerSection() {
  return (
    <section className="cv-auto bg-primary text-primary-foreground">
      <div className="mx-auto max-w-[1240px] px-5 py-20 md:px-8 md:py-24 lg:px-0">
        <div className="grid items-center gap-14 lg:grid-cols-[1fr_479px] lg:gap-20">
          <Reveal>
            <p className="eyebrow text-primary-foreground/60">
              About Atelier Verde
            </p>
            <h2 className="mt-5 max-w-[560px] font-display text-[34px] font-semibold leading-[1.12] tracking-[-0.02em] md:text-[46px]">
              We design for the life inside the building.
            </h2>
            <p className="mt-6 max-w-[500px] text-[15px] leading-[1.8] text-primary-foreground/75">
              Every scheme starts with a question: who will wake up here? The
              answer shapes the light, the storage, the materials underfoot. It
              is the difference between a unit that sells and a home someone
              keeps.
            </p>
            <p className="mt-4 max-w-[500px] text-[15px] leading-[1.8] text-primary-foreground/75">
              Our home feels like a reflection of us — calm, warm and completely
              ours.
            </p>
            <a
              href="#work"
              className="mt-9 inline-flex h-[52px] items-center justify-center rounded-full bg-white px-8 text-[13px] font-medium text-primary transition-colors hover:bg-secondary"
            >
              Explore our work
            </a>
          </Reveal>

          <Reveal delay={0.12}>
            <div className="relative">
              <div className="overflow-hidden rounded-[18px]">
                <SiteImage
                  src={IMAGES.studio}
                  alt="Studio interior with warm plaster walls"
                  className="aspect-[479/439] w-full"
                />
              </div>
              <div className="absolute -bottom-6 left-5 w-[240px] rounded-[12px] bg-deep p-5">
                <p className="font-display text-[21px] leading-none">1–4 BHK</p>
                <p className="mt-2 text-[11px] uppercase tracking-[0.14em] text-primary-foreground/60">
                  Homes &amp; full schemes
                </p>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
