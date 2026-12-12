import { ArrowLeft, ArrowRight } from 'lucide-react';
import {
  FOOTER_SERVICE_LINKS,
  type PageRoute,
  SERVICE_PAGES,
  type ServicePageId,
} from '../data/atelierData';
import { Reveal } from './Reveal';
import { SiteImage } from './SiteImage';

interface ServiceDetailPageProps {
  serviceId: ServicePageId;
  onNavigate: (page: PageRoute, sectionId?: string) => void;
}

export function ServiceDetailPage({
  serviceId,
  onNavigate,
}: ServiceDetailPageProps) {
  const page = SERVICE_PAGES[serviceId];

  return (
    <div className="bg-secondary">
      <main className="mx-auto max-w-[1240px] px-5 pb-24 pt-10 md:px-8 md:pt-16 lg:px-0">
        <div className="flex flex-wrap items-center gap-6">
          <button
            type="button"
            onClick={() => onNavigate('services')}
            className="inline-flex items-center gap-2 text-[13px] font-medium text-primary transition-colors hover:text-deep"
          >
            <ArrowLeft className="h-4 w-4" />
            <span>All services</span>
          </button>
          <button
            type="button"
            onClick={() => onNavigate('home', '#top')}
            className="text-[13px] text-muted-foreground transition-colors hover:text-foreground"
          >
            Home
          </button>
        </div>

        {/* Top Intro & Gallery Split */}
        <div className="mt-8 grid items-center gap-12 lg:grid-cols-[1fr_1.05fr] lg:gap-16">
          <Reveal>
            <p className="eyebrow text-primary/70">{page.eyebrow}</p>
            <h1 className="mt-4 font-display text-[38px] font-semibold leading-[1.08] tracking-[-0.02em] text-foreground md:text-[52px]">
              {page.title}
            </h1>
            <p className="mt-5 max-w-[480px] text-[15px] leading-[1.8] text-muted-foreground">
              {page.intro}
            </p>
            <div className="mt-8 flex flex-wrap items-center gap-4">
              <button
                type="button"
                onClick={() => onNavigate('contact')}
                className="inline-flex h-[52px] items-center justify-center gap-2 rounded-full bg-primary px-8 text-[13px] font-medium text-primary-foreground transition-colors hover:bg-deep"
              >
                <span>Book a consultation</span>
                <ArrowRight className="h-4 w-4" />
              </button>
            </div>
          </Reveal>

          <Reveal delay={0.1}>
            <div className="grid gap-4 sm:grid-cols-[1.35fr_1fr]">
              <div className="overflow-hidden rounded-[18px] bg-accent">
                <SiteImage
                  src={page.mainImage}
                  alt={page.mainImageAlt}
                  eager
                  className="aspect-[4/3] h-full w-full"
                />
              </div>
              <div className="overflow-hidden rounded-[18px] bg-accent">
                <SiteImage
                  src={page.secondaryImage}
                  alt={page.secondaryImageAlt}
                  eager
                  className="aspect-[4/3] h-full w-full sm:aspect-auto"
                />
              </div>
            </div>
          </Reveal>
        </div>

        {/* Highlights Card */}
        <Reveal delay={0.08} className="mt-14">
          <div className="rounded-[20px] bg-white p-7 md:p-11">
            <p className="eyebrow text-primary/70">What’s included</p>
            <div className="mt-8 grid gap-8 md:grid-cols-3">
              {page.highlights.map((item) => (
                <div
                  key={item.index}
                  className="border-t border-primary/15 pt-5"
                >
                  <p className="font-display text-[13px] tracking-[0.12em] text-primary/55">
                    {item.index}
                  </p>
                  <h2 className="mt-3 font-display text-[22px] font-semibold text-foreground">
                    {item.title}
                  </h2>
                  <p className="mt-2.5 text-[13.5px] leading-[1.75] text-muted-foreground">
                    {item.body}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </Reveal>

        {/* Specifications List */}
        <Reveal delay={0.1} className="mt-12">
          <dl className="rounded-[18px] bg-white px-7 py-2 md:px-11">
            {page.specs.map(([label, value]) => (
              <div
                key={label}
                className="flex flex-col gap-1 border-b border-primary/15 py-5 last:border-b-0 sm:flex-row sm:items-baseline sm:justify-between sm:gap-8"
              >
                <dt className="text-[14px] font-medium text-foreground">
                  {label}
                </dt>
                <dd className="text-[13.5px] text-muted-foreground sm:text-right">
                  {value}
                </dd>
              </div>
            ))}
          </dl>
        </Reveal>

        {page.faqs?.length ? (
          <Reveal delay={0.1} className="mt-14">
            <section className="rounded-[20px] bg-white p-7 md:p-11" aria-labelledby="service-faq-heading">
              <p className="eyebrow text-primary/70">Helpful details</p>
              <h2 id="service-faq-heading" className="mt-3 font-display text-[28px] font-semibold text-foreground md:text-[34px]">
                Common questions about {page.shortLabel.toLowerCase()}
              </h2>
              <div className="mt-5 divide-y divide-primary/15">
                {page.faqs.map((faq) => (
                  <div key={faq.question} className="py-5 first:pt-0 last:pb-0">
                    <h3 className="font-display text-[18px] font-medium text-foreground">
                      {faq.question}
                    </h3>
                    <p className="mt-2 text-[14px] leading-[1.75] text-muted-foreground">
                      {faq.answer}
                    </p>
                  </div>
                ))}
              </div>
            </section>
          </Reveal>
        ) : null}

        {/* Other Services Switcher */}
        <Reveal delay={0.12} className="mt-14 border-t border-primary/15 pt-10">
          <p className="eyebrow text-primary/70">Other spaces we design</p>
          <div className="mt-5 flex flex-wrap gap-3">
            {FOOTER_SERVICE_LINKS.map((link) => {
              const active = link.page === serviceId;
              return (
                <button
                  key={link.page}
                  type="button"
                  onClick={() => onNavigate(link.page)}
                  className={`rounded-full px-5 py-2.5 text-[13px] font-medium transition-colors ${
                    active
                      ? 'bg-primary text-primary-foreground'
                      : 'bg-white text-foreground hover:bg-primary hover:text-primary-foreground'
                  }`}
                >
                  {link.label}
                </button>
              );
            })}
          </div>
        </Reveal>
      </main>
    </div>
  );
}
