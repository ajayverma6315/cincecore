import { useState } from 'react';
import { ArrowRight, ArrowUpRight } from 'lucide-react';
import {
  type PageRoute,
  PORTFOLIO_CASE_STUDIES,
  type PortfolioCaseStudy,
  SERVICE_PAGES,
} from '../data/atelierData';
import { Reveal } from './Reveal';
import { SiteImage } from './SiteImage';

interface PortfolioPageProps {
  onNavigate: (page: PageRoute, sectionId?: string) => void;
}

const CATEGORIES = [
  'All',
  'Full Homes',
  'Kitchen & Dining',
  'Bathrooms & Suites',
] as const;

type FilterCategory = (typeof CATEGORIES)[number];

export function PortfolioPage({ onNavigate }: PortfolioPageProps) {
  const [activeCategory, setActiveCategory] = useState<FilterCategory>('All');

  const visibleProjects: PortfolioCaseStudy[] =
    activeCategory === 'All'
      ? PORTFOLIO_CASE_STUDIES
      : PORTFOLIO_CASE_STUDIES.filter((p) => p.category === activeCategory);

  return (
    <div className="bg-secondary">
      <main>
        {/* Header Band */}
        <section className="bg-[#E0F2F7]">
          <div className="mx-auto max-w-[1240px] px-5 pb-14 pt-12 md:px-8 md:pb-20 md:pt-16 lg:px-0">
            <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-primary">
              Selected Portfolio
            </p>
            <div className="mt-4 flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
              <h1 className="max-w-[640px] font-display text-[40px] font-semibold leading-[1.06] tracking-[-0.025em] text-foreground sm:text-[52px] lg:text-[62px]">
                Spaces shaped around real lives.
              </h1>
              <p className="max-w-[400px] text-[15px] leading-[1.75] text-muted-foreground">
                Completed residential developments, show apartments, bespoke
                kitchens and peaceful private suites across Europe.
              </p>
            </div>

            <div className="mt-10 flex flex-wrap gap-2.5">
              {CATEGORIES.map((category) => {
                const selected = category === activeCategory;
                return (
                  <button
                    key={category}
                    type="button"
                    onClick={() => setActiveCategory(category)}
                    className={`rounded-full px-5 py-2.5 text-[13px] font-medium transition-colors ${
                      selected
                        ? 'bg-primary text-primary-foreground'
                        : 'bg-white text-foreground hover:bg-primary/10'
                    }`}
                  >
                    {category}
                  </button>
                );
              })}
            </div>
          </div>
        </section>

        {/* Projects Grid */}
        <section className="mx-auto max-w-[1240px] px-5 py-16 md:px-8 md:py-24 lg:px-0">
          <div className="grid gap-8 md:grid-cols-2 md:gap-10">
            {visibleProjects.map((project, idx) => {
              const relatedService = SERVICE_PAGES[project.relatedService];
              return (
                <Reveal key={project.id} delay={idx * 0.05}>
                  <article className="group flex h-full flex-col overflow-hidden rounded-[18px] bg-white transition-all duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] hover:-translate-y-1 hover:shadow-[0_28px_60px_-32px_rgba(11,85,117,0.45)]">
                    <div className="overflow-hidden bg-accent">
                      <SiteImage
                        src={project.image}
                        alt={project.alt}
                        className="aspect-[16/10] w-full"
                        imgClassName="transition-transform duration-[900ms] ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.04]"
                      />
                    </div>

                    <div className="flex flex-1 flex-col justify-between p-7 md:p-8">
                      <div>
                        <div className="flex flex-wrap items-center justify-between gap-2 text-[11px] font-semibold uppercase tracking-[0.14em] text-primary">
                          <span>
                            {project.typology} · {project.location}
                          </span>
                          <span className="text-muted-foreground">
                            {project.area}
                          </span>
                        </div>
                        <h2 className="mt-3 font-display text-[26px] font-semibold leading-tight text-foreground">
                          {project.title}
                        </h2>
                        <p className="mt-3 text-[14px] leading-[1.75] text-muted-foreground">
                          {project.summary}
                        </p>
                      </div>

                      <div className="mt-6 flex items-center justify-between border-t border-primary/15 pt-4">
                        <button
                          type="button"
                          onClick={() => onNavigate(project.relatedService)}
                          className="inline-flex items-center gap-1.5 text-[13px] font-medium text-primary transition-colors hover:text-deep"
                        >
                          <span>Explore {relatedService.shortLabel}</span>
                          <ArrowUpRight className="h-4 w-4" />
                        </button>

                        <button
                          type="button"
                          onClick={() => onNavigate('contact')}
                          className="text-[12.5px] font-medium text-muted-foreground transition-colors hover:text-foreground"
                        >
                          Enquire
                        </button>
                      </div>
                    </div>
                  </article>
                </Reveal>
              );
            })}
          </div>

          {/* Bottom CTA */}
          <Reveal delay={0.1}>
            <div className="mt-16 flex flex-col items-start justify-between gap-6 rounded-[20px] bg-white p-8 md:flex-row md:items-center md:p-12">
              <div>
                <p className="eyebrow text-primary/70">Start a scheme</p>
                <h2 className="mt-3 font-display text-[28px] font-semibold leading-tight text-foreground md:text-[36px]">
                  Planning a new home or residential development?
                </h2>
              </div>
              <div className="flex flex-wrap gap-3">
                <button
                  type="button"
                  onClick={() => onNavigate('services')}
                  className="inline-flex h-[50px] items-center justify-center rounded-full border border-primary/25 px-7 text-[13px] font-medium text-primary transition-colors hover:border-primary"
                >
                  View all services
                </button>
                <button
                  type="button"
                  onClick={() => onNavigate('contact')}
                  className="inline-flex h-[50px] items-center justify-center gap-2 rounded-full bg-primary px-8 text-[13px] font-medium text-primary-foreground transition-colors hover:bg-deep"
                >
                  <span>Book a consultation</span>
                  <ArrowRight className="h-4 w-4" />
                </button>
              </div>
            </div>
          </Reveal>
        </section>
      </main>
    </div>
  );
}
