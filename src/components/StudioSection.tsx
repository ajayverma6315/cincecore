import { ArrowRight } from 'lucide-react';
import { IMAGES } from '../data/atelierData';
import { Reveal } from './Reveal';
import { SiteImage } from './SiteImage';

interface StudioSectionProps {
  onOpenAbout: () => void;
}

export function StudioSection({ onOpenAbout }: StudioSectionProps) {
  return (
    <section id="studio" className="bg-secondary">
      <div className="section-space mx-auto max-w-[1240px] px-5 md:px-8 xl:px-0">
        <div className="grid items-center gap-10 lg:grid-cols-[449px_1fr] lg:gap-16">
          <Reveal>
            <p className="eyebrow mb-4 text-primary/70">About the studio</p>
            <div className="group overflow-hidden rounded-[18px] bg-accent">
              <SiteImage
                src={IMAGES.studio}
                alt="Interior design studio with linen sofa and oak table"
                className="aspect-[449/469] w-full transition-transform duration-[1100ms] ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.03]"
              />
            </div>
          </Reveal>

          <Reveal delay={0.1}>
            <h2 className="max-w-[580px] font-display text-[34px] font-semibold leading-[1.14] tracking-[-0.02em] text-foreground md:text-[44px]">
              A Studio That Listens Before It Designs
            </h2>
            <p className="mt-4 max-w-[580px] text-[15px] leading-[1.8] text-muted-foreground">
              At Cinecore Interior Design, we design residential spaces across Jaipur. We start by understanding your requirements, room sizes and budget. From furniture placement and space planning to individual room designs, we plan each part of your home to make better use of the available space. Whether you need interiors for your entire home or just one room, we help you plan it right.
            </p>
            <button
              type="button"
              onClick={onOpenAbout}
              className="mt-6 inline-flex h-[52px] items-center justify-center gap-2.5 rounded-full bg-primary px-8 text-[13px] font-medium text-primary-foreground transition-colors hover:bg-deep"
            >
              <span>About Us</span>
              <ArrowRight className="h-4 w-4" />
            </button>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

