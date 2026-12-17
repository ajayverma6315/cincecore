import { ArrowRight, ArrowUpRight, CheckCircle2 } from 'lucide-react';
import {
  FOOTER_SERVICE_LINKS,
  IMAGES,
  type PageRoute,
  PROCESS_STEPS,
  SERVICE_PAGES,
  type ServicePageId,
} from '../data/atelierData';
import { Reveal } from './Reveal';
import { SiteImage } from './SiteImage';

interface ServicesPageProps {
  onNavigate: (page: PageRoute, sectionId?: string) => void;
}

const HOME_TYPES: ServicePageId[] = ['1bhk', '2bhk', '3bhk', '4bhk'];
const ROOM_SERVICES: ServicePageId[] = ['kitchen', 'bathroom', 'bedroom'];

export function ServicesPage({ onNavigate }: ServicesPageProps) {
  return (
    <div className="bg-secondary">
      <main>
        {/* 1. Services Hero */}
        <section className="bg-[#E0F2F7]">
          <div className="mx-auto max-w-[1240px] px-5 pb-16 pt-12 md:px-8 md:pb-20 md:pt-16 lg:px-0">
            <div className="grid items-center gap-10 lg:grid-cols-[1.08fr_0.92fr] lg:gap-16">
              <div>
                <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-primary">
                  Our Services
                </p>
                <h1 className="mt-4 max-w-[580px] font-display text-[40px] font-semibold leading-[1.06] tracking-[-0.025em] text-foreground sm:text-[52px] lg:text-[62px]">
                  Interior design services for homes in Jaipur.
                </h1>
                <p className="mt-5 max-w-[500px] text-[15px] leading-[1.75] text-muted-foreground">
                  From 1–4 BHK homes to kitchens, bathrooms and bedrooms, we
                  plan layouts and help you choose furniture, colours and
                  finishes. You’ll receive design plans and drawings to share
                  with your contractor. Construction is handled separately.
                </p>

                <div className="mt-8 flex flex-wrap items-center gap-4">
                  <button
                    type="button"
                    onClick={() => onNavigate('contact')}
                    className="inline-flex h-[50px] items-center justify-center gap-2 rounded-full bg-primary px-8 text-[13px] font-medium text-primary-foreground transition-colors hover:bg-deep"
                  >
                    <span>Book a consultation</span>
                    <ArrowRight className="h-4 w-4" />
                  </button>
                  <button
                    type="button"
                    onClick={() => document.getElementById('home-configurations')?.scrollIntoView({ behavior: 'smooth' })}
                    className="inline-flex h-[50px] items-center justify-center rounded-full border border-primary/25 px-7 text-[13px] font-medium text-primary transition-colors hover:border-primary hover:bg-white"
                  >
                    Explore 1–4 BHK
                  </button>
                </div>
              </div>

              <div className="mx-auto w-full max-w-[440px] overflow-hidden rounded-[14px] bg-accent lg:ml-auto lg:mr-0">
                <SiteImage
                  src={IMAGES.contactServicesRoom}
                  alt="Bright residential lounge and dining interior designed by Atelier Verde"
                  eager
                  sizes="(max-width: 1023px) 92vw, 440px"
                  className="aspect-[4/4.4] w-full"
                />
              </div>
            </div>
          </div>
        </section>

        {/* 2. Quick Directory Strip */}
        <section className="border-y border-primary/10 bg-background">
          <div className="mx-auto flex max-w-[1240px] flex-wrap items-center gap-2.5 px-5 py-5 md:px-8 lg:px-0">
            <span className="mr-2 text-[11px] font-semibold uppercase tracking-[0.16em] text-primary/70">
              Explore a service:
            </span>
            {FOOTER_SERVICE_LINKS.map((link) => (
              <button
                key={link.page}
                type="button"
                onClick={() => onNavigate(link.page)}
                className="rounded-full bg-white px-4 py-2 text-[12.5px] font-medium text-foreground shadow-[0_1px_2px_rgba(11,85,117,0.06)] transition-colors hover:bg-primary hover:text-primary-foreground"
              >
                {link.label}
              </button>
            ))}
          </div>
        </section>

        {/* 3. Full Home Configurations: 1 BHK to 4 BHK */}
        <section id="home-configurations" className="bg-secondary">
          <div className="mx-auto max-w-[1240px] px-5 py-16 md:px-8 md:py-24 lg:px-0">
            <Reveal>
              <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
                <div>
                  <p className="eyebrow text-primary/70">
                    Home Interiors
                  </p>
                  <h2 className="mt-4 max-w-[560px] font-display text-[32px] font-semibold leading-[1.12] tracking-[-0.02em] text-foreground md:text-[44px]">
                    Home interiors from 1 BHK to 4 BHK.
                  </h2>
                </div>
                <p className="max-w-[360px] text-[14px] leading-[1.7] text-muted-foreground">
                  Choose your home size to see the rooms, design work and
                  typical timelines covered.
                </p>
              </div>
            </Reveal>

            <div className="mt-12 grid gap-6 md:grid-cols-2">
              {HOME_TYPES.map((id, idx) => {
                const service = SERVICE_PAGES[id];
                const areaSpec = service.specs[0]?.[1] ?? '';
                const timeSpec = service.specs[1]?.[1] ?? '';
                return (
                  <Reveal key={service.id} delay={idx * 0.06}>
                    <button
                      type="button"
                      onClick={() => onNavigate(service.id)}
                      className="group flex h-full w-full flex-col overflow-hidden rounded-[18px] bg-white text-left transition-all duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] hover:-translate-y-1 hover:shadow-[0_28px_60px_-32px_rgba(11,85,117,0.45)]"
                    >
                      <div className="relative overflow-hidden bg-accent">
                        <SiteImage
                          src={service.mainImage}
                          alt={service.mainImageAlt}
                          className="aspect-[16/9] w-full"
                          imgClassName="transition-transform duration-[900ms] ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.04]"
                        />
                        <span className="absolute left-4 top-4 rounded-full bg-white/95 px-3.5 py-1.5 text-[11px] font-semibold uppercase tracking-[0.14em] text-primary">
                          {service.shortLabel}
                        </span>
                      </div>

                      <div className="flex flex-1 flex-col justify-between p-7 md:p-8">
                        <div>
                          <div className="flex items-start justify-between gap-4">
                            <h3 className="font-display text-[26px] font-semibold leading-tight text-foreground">
                              {service.title}
                            </h3>
                            <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-primary/20 text-primary transition-all duration-500 group-hover:border-primary group-hover:bg-primary group-hover:text-primary-foreground">
                              <ArrowUpRight className="h-4 w-4 transition-transform duration-500 group-hover:rotate-45" />
                            </span>
                          </div>
                          <p className="mt-3 text-[14px] leading-[1.75] text-muted-foreground">
                            {service.intro}
                          </p>
                        </div>

                        <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-primary/15 pt-4 text-[12.5px]">
                          <span className="font-medium text-foreground">
                            {areaSpec} · {timeSpec}
                          </span>
                          <span className="inline-flex items-center gap-1 font-medium text-primary">
                            View {service.id.toUpperCase()} details
                            <ArrowRight className="h-3.5 w-3.5" />
                          </span>
                        </div>
                      </div>
                    </button>
                  </Reveal>
                );
              })}
            </div>
          </div>
        </section>

        {/* 4. Specialist Room Design: Kitchen, Bathroom & Bedroom */}
        <section id="room-services" className="bg-background">
          <div className="mx-auto max-w-[1240px] px-5 py-16 md:px-8 md:py-24 lg:px-0">
            <Reveal>
              <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
                <div>
                  <p className="eyebrow text-primary/70">Room Design</p>
                  <h2 className="mt-4 max-w-[560px] font-display text-[32px] font-semibold leading-[1.12] tracking-[-0.02em] text-foreground md:text-[44px]">
                    Kitchen, bathroom and bedroom design.
                  </h2>
                </div>
                <p className="max-w-[360px] text-[14px] leading-[1.7] text-muted-foreground">
                  Need help with one room? See the layouts, materials and details
                  we can plan for kitchens, bathrooms and bedrooms.
                </p>
              </div>
            </Reveal>

            <div className="mt-12 grid gap-6 md:grid-cols-3">
              {ROOM_SERVICES.map((id, idx) => {
                const service = SERVICE_PAGES[id];
                return (
                  <Reveal key={service.id} delay={idx * 0.08}>
                    <button
                      type="button"
                      onClick={() => onNavigate(service.id)}
                      className="group flex h-full w-full flex-col overflow-hidden rounded-[18px] bg-white text-left transition-all duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] hover:-translate-y-1.5 hover:shadow-[0_28px_60px_-32px_rgba(11,85,117,0.45)]"
                    >
                      <div className="overflow-hidden bg-accent">
                        <SiteImage
                          src={service.mainImage}
                          alt={service.mainImageAlt}
                          className="aspect-[16/10] w-full"
                          imgClassName="transition-transform duration-[900ms] ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.04]"
                        />
                      </div>

                      <div className="flex flex-1 flex-col justify-between p-7">
                        <div>
                          <div className="flex items-center justify-between">
                            <span className="font-display text-[13px] tracking-[0.1em] text-primary/60">
                              0{idx + 1}
                            </span>
                            <span className="flex h-9 w-9 items-center justify-center rounded-full border border-primary/20 text-primary transition-all duration-500 group-hover:border-primary group-hover:bg-primary group-hover:text-primary-foreground">
                              <ArrowUpRight className="h-4 w-4 transition-transform duration-500 group-hover:rotate-45" />
                            </span>
                          </div>
                          <h3 className="mt-6 font-display text-[24px] font-semibold leading-tight text-foreground">
                            {service.title}
                          </h3>
                          <p className="mt-3 text-[13.5px] leading-[1.75] text-muted-foreground">
                            {service.intro}
                          </p>
                        </div>

                        <ul className="mt-6 space-y-2 border-t border-primary/15 pt-4">
                          {service.highlights.map((h) => (
                            <li
                              key={h.index}
                              className="flex items-center gap-2 text-[12.5px] text-foreground/85"
                            >
                              <CheckCircle2 className="h-3.5 w-3.5 shrink-0 text-primary" />
                              <span>{h.title}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    </button>
                  </Reveal>
                );
              })}
            </div>
          </div>
        </section>

        {/* 5. How Every Service Is Delivered */}
        <section className="bg-primary text-primary-foreground">
          <div className="mx-auto max-w-[1240px] px-5 py-16 md:px-8 md:py-20 lg:px-0">
            <Reveal>
              <div className="grid gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:items-center lg:gap-16">
                <div>
                  <p className="eyebrow text-primary-foreground/65">
                    How We Work
                  </p>
                  <h2 className="mt-4 font-display text-[30px] font-semibold leading-[1.14] tracking-[-0.02em] text-white md:text-[40px]">
                    From first conversation to approved drawings.
                  </h2>
                  <p className="mt-4 max-w-[420px] text-[14.5px] leading-[1.75] text-primary-foreground/75">
                    We discuss how you use your home, make a plan around your
                    needs and revise it with you. After you approve the design,
                    we share the final drawings for your contractor. Construction
                    is handled separately.
                  </p>
                  <button
                    type="button"
                    onClick={() => onNavigate('contact')}
                    className="mt-7 inline-flex h-[48px] items-center justify-center gap-2 rounded-full bg-white px-7 text-[13px] font-medium text-primary transition-colors hover:bg-secondary"
                  >
                    <span>Talk about your project</span>
                    <ArrowRight className="h-4 w-4" />
                  </button>
                </div>

                <div className="grid gap-4 sm:grid-cols-3">
                  {PROCESS_STEPS.map((step) => (
                    <div
                      key={step.index}
                      className="rounded-[14px] border border-primary-foreground/15 bg-deep/45 p-5"
                    >
                      <p className="font-display text-[13px] font-medium tracking-[0.14em] text-primary-foreground/65">
                        {step.index}
                      </p>
                      <h3 className="mt-2.5 font-display text-[19px] font-semibold leading-snug text-white">
                        {step.title}
                      </h3>
                      <p className="mt-2 text-[13px] leading-[1.7] text-primary-foreground/75">
                        {step.body}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            </Reveal>
          </div>
        </section>
      </main>
    </div>
  );
}
