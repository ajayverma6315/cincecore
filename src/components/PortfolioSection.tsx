import { ArrowRight } from 'lucide-react';
import { type PageRoute, PROJECTS } from '../data/atelierData';
import { Reveal } from './Reveal';
import { SiteImage } from './SiteImage';

interface PortfolioSectionProps {
  onNavigate?: (page: PageRoute, sectionId?: string) => void;
}

export function PortfolioSection({ onNavigate }: PortfolioSectionProps) {
  return (
    <section id="work" className="cv-auto bg-secondary">
      <div className="section-space mx-auto max-w-[1240px] px-5 md:px-8 xl:px-0">
        <Reveal>
          <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
            <div>
              <p className="eyebrow text-primary/70">Design inspiration</p>
              <h2 className="mt-4 max-w-[640px] font-display text-[34px] font-semibold leading-[1.12] tracking-[-0.02em] text-foreground md:text-[46px]">
                Spaces shaped around real lives.
              </h2>
            </div>
            {onNavigate && (
              <button
                type="button"
                onClick={() => onNavigate('portfolio')}
                className="inline-flex items-center gap-2 self-start text-[13.5px] font-medium text-primary transition-colors hover:text-deep md:self-auto"
              >
                <span>View full portfolio</span>
                <ArrowRight className="h-4 w-4" />
              </button>
            )}
          </div>
        </Reveal>

        <div className="mt-8 grid gap-6 md:mt-10 md:grid-cols-2 md:gap-8">
          {PROJECTS.map((project, idx) => (
            <Reveal key={project.title} delay={idx * 0.1}>
              <a
                href="/portfolio/"
                onClick={(event) => {
                  if (onNavigate) {
                    event.preventDefault();
                    onNavigate('portfolio');
                  }
                }}
                className="group block"
              >
                <div className="overflow-hidden rounded-[18px] bg-accent transition-shadow duration-500 group-hover:shadow-[0_30px_70px_-38px_rgba(11,85,117,0.55)]">
                  <SiteImage
                    src={project.image}
                    alt={`${project.title} interior`}
                    className="aspect-[16/10] w-full transition-transform duration-[900ms] ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.04]"
                  />
                </div>
                <div className="mt-4 flex flex-col items-start gap-1 pb-4 sm:flex-row sm:items-baseline sm:justify-between sm:gap-4">
                  <h3 className="font-display text-[22px] font-light text-foreground">
                    {project.title}
                  </h3>
                  <p className="text-[13px] leading-5 text-foreground/70 sm:text-right sm:uppercase sm:tracking-[0.08em]">
                    {project.meta}
                  </p>
                </div>
              </a>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
