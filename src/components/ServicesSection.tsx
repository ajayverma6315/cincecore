import { ArrowRight, ArrowUpRight } from 'lucide-react';
import { type PageRoute, SERVICES } from '../data/atelierData';
import { Reveal } from './Reveal';
import { SiteImage } from './SiteImage';

interface ServicesSectionProps {
  onNavigate?: (page: PageRoute, sectionId?: string) => void;
}

export function ServicesSection({ onNavigate }: ServicesSectionProps) {
  return (
    <section id="services" className="cv-auto bg-secondary">
      <div className="section-space mx-auto max-w-[1240px] px-5 md:px-8 xl:px-0">
        <Reveal>
          <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
            <div>
              <p className="eyebrow text-primary/70">What we do</p>
              <h2 className="mt-4 max-w-[560px] font-display text-[34px] font-semibold leading-[1.12] tracking-[-0.02em] text-foreground md:text-[46px]">
                We design your home to look modern and feel good.
              </h2>
            </div>
            <div className="max-w-[340px]">
              <p className="text-[14px] leading-[1.75] text-muted-foreground">
                From complete 1–4 BHK home interiors to kitchens, bathrooms and
                bedrooms we turn your ideas into beautiful, comfortable spaces
                that suit your lifestyle and make everyday living better.
              </p>
              {onNavigate && (
                <button
                  type="button"
                  onClick={() => onNavigate('services')}
                  className="mt-3 inline-flex items-center gap-1.5 text-[13px] font-medium text-primary transition-colors hover:text-deep"
                >
                  <span>View all services (1–4 BHK &amp; rooms)</span>
                  <ArrowRight className="h-3.5 w-3.5" />
                </button>
              )}
            </div>
          </div>
        </Reveal>

        <div className="mt-8 grid gap-4 md:mt-10 md:grid-cols-2 md:gap-5 lg:grid-cols-3">
          {SERVICES.map((service, idx) => (
            <Reveal key={service.title} delay={idx * 0.08} className={idx === SERVICES.length - 1 ? 'md:col-span-2 lg:col-span-1' : ''}>
              <a
                href={`/${service.pageId}-interior-design/`}
                onClick={(event) => {
                  if (onNavigate) {
                    event.preventDefault();
                    onNavigate(service.pageId);
                  }
                }}
                className="group flex h-full flex-col overflow-hidden rounded-[18px] bg-white transition-all duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] hover:-translate-y-1.5 hover:shadow-[0_28px_60px_-32px_rgba(11,85,117,0.45)]"
              >
                <div className="overflow-hidden bg-accent">
                  <SiteImage
                    src={service.image}
                    alt={service.imageAlt}
                    className="aspect-[16/10] w-full transition-transform duration-[900ms] ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.04]"
                  />
                </div>
                <div className="flex flex-1 flex-col p-6 md:p-7">
                  <div className="flex items-start justify-between">
                    <span className="font-display text-[13px] tracking-[0.1em] text-primary/50">
                      {service.index}
                    </span>
                    <span className="flex h-9 w-9 items-center justify-center rounded-full border border-primary/20 text-primary transition-all duration-500 group-hover:border-primary group-hover:bg-primary group-hover:text-primary-foreground">
                      <ArrowUpRight className="h-4 w-4 transition-transform duration-500 group-hover:rotate-45" />
                    </span>
                  </div>
                  <h3 className="mt-6 font-display text-[24px] font-light leading-tight text-foreground">
                    {service.title}
                  </h3>
                  <p className="mt-3 text-[13.5px] leading-[1.75] text-muted-foreground">
                    {service.body}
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
