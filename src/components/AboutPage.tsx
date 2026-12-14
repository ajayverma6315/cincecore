import {
  ArrowUpRight,
  Compass,
  HeartHandshake,
  KeyRound,
  Layers,
  Palette,
  Ruler,
  Sparkles,
} from 'lucide-react';
import { HERO_STATS, IMAGES, type PageRoute } from '../data/atelierData';
import { Reveal } from './Reveal';
import { SiteImage } from './SiteImage';

interface AboutPageProps {
  onNavigate: (page: PageRoute, sectionId?: string) => void;
}

const GUIDE_PILLARS = [
  {
    index: '01',
    title: 'Timeless by nature',
    body: 'Oak, lime plaster and natural stone that age with quiet grace.',
    image: IMAGES.processMaterial,
    alt: 'Natural stone and oak kitchen finishes',
    Icon: Sparkles,
  },
  {
    index: '02',
    title: 'Thoughtfully functional',
    body: 'Storage, lighting and room flow tailored to everyday living.',
    image: IMAGES.heroDetail,
    alt: 'Functional pale oak cabinetry and countertop',
    Icon: Layers,
  },
  {
    index: '03',
    title: 'Personal by design',
    body: 'Calm palettes shaped around how you actually live and rest.',
    image: IMAGES.processDetail,
    alt: 'Handpicked ceramics and woven natural linen styling',
    Icon: HeartHandshake,
  },
] as const;

const APPROACH_STEPS = [
  {
    index: '01',
    title: 'Discover',
    body: 'Site walk, daylight check & brief alignment.',
    image: IMAGES.heroMain,
    alt: 'Sunlit apartment discovery and spatial review',
    Icon: Compass,
  },
  {
    index: '02',
    title: 'Concept',
    body: 'Stone, timber & textile mood boards.',
    image: IMAGES.processMaterial,
    alt: 'Material boards and surface samples',
    Icon: Palette,
  },
  {
    index: '03',
    title: 'Refine',
    body: 'Joinery drawings & lighting schedules.',
    image: IMAGES.serviceArchitecture,
    alt: 'Architectural staircase and spatial detailing',
    Icon: Ruler,
  },
  {
    index: '04',
    title: 'Deliver',
    body: 'Procurement, installation & final styling.',
    image: IMAGES.afterRoom,
    alt: 'Finished turnkey living room ready for handover',
    Icon: KeyRound,
  },
] as const;

const DIFFERENCE_POINTS = [
  { label: 'Site visits, sunlight checks and hands-on supervision', highlight: false },
  { label: 'Honest materials chosen to age with grace', highlight: true },
  { label: 'Clear budgets with full drawing packs from day one', highlight: false },
  { label: 'One dedicated team from first sketch to handover', highlight: false },
] as const;

const ABOUT_PROJECTS = [
  {
    caption: 'CASA SOL · 12 RESIDENCES, LISBON',
    note: 'Sunlit open living rooms pairing warm oak furniture, soft rugs and crisp architectural light.',
    image: IMAGES.casa,
    alt: 'Casa Sol sunlit residential living space',
  },
  {
    caption: 'STILL HOUSE · 6 TOWNHOMES, COPENHAGEN',
    note: 'Contemporary courtyard homes combining timber panelling, open kitchens and seamless indoor-outdoor flow.',
    image: IMAGES.afterRoom,
    alt: 'Still House modern living and dining residential project',
  },
] as const;

export function AboutPage({ onNavigate }: AboutPageProps) {
  return (
    <div className="bg-[#E0F2F7]">
      <main>
        {/* 1. About Us Hero (single clean interior image) */}
        <section className="bg-[#E0F2F7]">
          <div className="mx-auto max-w-[1240px] px-5 pb-16 pt-12 md:px-8 md:pb-24 md:pt-16 lg:px-0">
            <div className="grid items-center gap-10 lg:grid-cols-[1.02fr_1fr] lg:gap-14">
              <div>
                <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-primary">
                  About our studio
                </p>
                <h1 className="mt-4 max-w-[560px] font-display text-[42px] font-semibold leading-[1.05] tracking-[-0.025em] text-foreground sm:text-[54px] lg:text-[64px]">
                  Designing spaces
                  <br />
                  that feel like you.
                </h1>
                <p className="mt-5 max-w-[490px] text-[15px] leading-[1.75] text-muted-foreground">
                  Atelier Verde is an interior design studio creating warm,
                  considered homes for private clients and residential
                  developers.
                </p>

                <dl className="mt-7 flex flex-wrap gap-x-8 gap-y-4 border-t border-primary/15 pt-5">
                  {HERO_STATS.map((stat) => (
                    <div key={stat.label}>
                      <dt className="font-display text-[24px] font-normal leading-none text-primary">
                        {stat.value}
                      </dt>
                      <dd className="mt-1.5 text-[11.5px] text-muted-foreground">
                        {stat.label}
                      </dd>
                    </div>
                  ))}
                </dl>

                <button
                  type="button"
                  onClick={() => document.getElementById('story-behind-studio')?.scrollIntoView({ behavior: 'smooth' })}
                  className="mt-8 hidden items-center gap-1.5 text-[11px] font-semibold uppercase tracking-[0.16em] text-primary transition-colors hover:text-deep lg:inline-flex"
                >
                  <span>Discover our story</span>
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </button>
              </div>

              <div>
                <div className="group overflow-hidden rounded-[12px] bg-accent">
                  <SiteImage
                    src={IMAGES.heroMain}
                    alt="Sunlit living room interior with linen sofa and oak accents"
                    eager
                    className="aspect-[16/11] w-full"
                    imgClassName="transition-transform duration-[1100ms] ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.03]"
                  />
                </div>

                <button
                  type="button"
                  onClick={() => document.getElementById('story-behind-studio')?.scrollIntoView({ behavior: 'smooth' })}
                  className="mt-5 inline-flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-[0.16em] text-primary transition-colors hover:text-deep lg:hidden"
                >
                  <span>Discover our story</span>
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </button>
              </div>
            </div>
          </div>
        </section>

        {/* 2. Who We Are / The Story Behind The Studio (#E0F2F7 + Person Portrait) */}
        <section
          id="story-behind-studio"
          className="border-t border-primary/10 bg-[#E0F2F7]"
        >
          <div className="mx-auto max-w-[1240px] px-5 py-16 md:px-8 md:py-24 lg:px-0">
            <Reveal>
              <div className="grid items-center gap-10 lg:grid-cols-[0.88fr_1fr] lg:gap-16">
                <div className="overflow-hidden rounded-[12px] bg-accent">
                  <SiteImage
                    src={IMAGES.studio}
                    alt="Interior design studio detail with natural materials and warm finishes"
                    imgClassName="object-top"
                    className="aspect-[4/4.2] w-full"
                  />
                </div>

                <div>
                  <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-primary">
                    Our approach
                  </p>
                  <h2 className="mt-4 max-w-[500px] font-display text-[32px] font-semibold leading-[1.12] tracking-[-0.02em] text-foreground md:text-[42px]">
                    A studio built around considered living.
                  </h2>
                  <p className="mt-5 max-w-[540px] text-[15px] leading-[1.75] text-primary">
                    We believe a home should feel as considered as it looks.
                    That idea shapes every decision, from the first layout to
                    the final material choice.
                  </p>
                  <p className="mt-4 max-w-[540px] text-[14.5px] leading-[1.75] text-muted-foreground">
                    Too many newly built apartments looked sharp in glossy
                    renders yet felt hollow the morning someone actually woke up
                    inside them. Our motive was simple: bridge architectural
                    precision with warm materials, thoughtful storage and natural
                    daylight.
                  </p>
                </div>
              </div>
            </Reveal>
          </div>
        </section>

        {/* 3. What Guides Our Work (Visual-first cards + single-line "not about more.") */}
        <section className="bg-background">
          <div className="mx-auto max-w-[1240px] px-5 py-16 md:px-8 md:py-24 lg:px-0">
            <Reveal>
              <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-primary">
                What guides our work · Our motive
              </p>
              <h2 className="mt-4 font-display text-[25px] font-semibold leading-[1.16] tracking-[-0.02em] text-foreground sm:text-[36px] md:text-[42px]">
                <span className="md:whitespace-nowrap">
                  Good design is not about more.
                </span>
                <br />
                <span>It is about what matters.</span>
              </h2>

              <div className="mt-10 grid gap-5 md:grid-cols-3 md:gap-6">
                {GUIDE_PILLARS.map((item) => {
                  const Icon = item.Icon;
                  return (
                    <div
                      key={item.index}
                      className="group overflow-hidden rounded-[12px] bg-white shadow-[0_14px_40px_-28px_rgba(11,85,117,0.22)] transition-transform duration-300 hover:-translate-y-1"
                    >
                      <div className="relative overflow-hidden bg-accent">
                        <SiteImage
                          src={item.image}
                          alt={item.alt}
                          className="aspect-[16/10] w-full"
                          imgClassName="transition-transform duration-700 group-hover:scale-[1.04]"
                        />
                        <span className="absolute left-3.5 top-3.5 inline-flex h-9 w-9 items-center justify-center rounded-full bg-white/95 text-primary shadow-sm">
                          <Icon className="h-4 w-4" />
                        </span>
                      </div>
                      <div className="p-5 md:p-6">
                        <div className="flex items-center gap-2">
                          <span className="font-display text-[13px] font-semibold text-primary">
                            {item.index}
                          </span>
                          <h3 className="font-display text-[19px] font-semibold leading-snug text-foreground">
                            {item.title}
                          </h3>
                        </div>
                        <p className="mt-2 text-[13.5px] leading-[1.6] text-muted-foreground">
                          {item.body}
                        </p>
                      </div>
                    </div>
                  );
                })}
              </div>
            </Reveal>
          </div>
        </section>

        {/* 4. Our Process (Visual cards with images + icons) */}
        <section className="bg-[#E0F2F7]">
          <div className="mx-auto max-w-[1240px] px-5 py-16 md:px-8 md:py-24 lg:px-0">
            <Reveal>
              <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-primary">
                How we work · Our process
              </p>
              <h2 className="mt-4 max-w-[580px] font-display text-[32px] font-semibold leading-[1.12] tracking-[-0.02em] text-foreground md:text-[42px]">
                From first conversation to the final detail.
              </h2>

              <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
                {APPROACH_STEPS.map((step) => {
                  const Icon = step.Icon;
                  return (
                    <div
                      key={step.index}
                      className="group overflow-hidden rounded-[12px] bg-white shadow-[0_14px_40px_-28px_rgba(11,85,117,0.2)] transition-transform duration-300 hover:-translate-y-1"
                    >
                      <div className="relative overflow-hidden bg-accent">
                        <SiteImage
                          src={step.image}
                          alt={step.alt}
                          className="aspect-[16/10] w-full"
                          imgClassName="transition-transform duration-700 group-hover:scale-[1.04]"
                        />
                        <span className="absolute right-3 top-3 inline-flex h-8 w-8 items-center justify-center rounded-full bg-primary text-primary-foreground shadow-sm">
                          <Icon className="h-4 w-4" />
                        </span>
                      </div>
                      <div className="p-5">
                        <p className="font-display text-[12px] font-semibold tracking-[0.14em] text-primary">
                          {step.index}
                        </p>
                        <h3 className="mt-1.5 font-display text-[20px] font-semibold leading-snug text-foreground">
                          {step.title}
                        </h3>
                        <p className="mt-1.5 text-[13px] leading-[1.6] text-muted-foreground">
                          {step.body}
                        </p>
                      </div>
                    </div>
                  );
                })}
              </div>
            </Reveal>
          </div>
        </section>

        {/* 5. The Atelier Verde Approach */}
        <section className="bg-background">
          <div className="mx-auto max-w-[1240px] px-5 py-16 md:px-8 md:py-24 lg:px-0">
            <Reveal>
              <div className="grid items-center gap-10 lg:grid-cols-[0.95fr_1fr] lg:gap-16">
                <div className="overflow-hidden rounded-[12px] bg-accent">
                  <SiteImage
                    src={IMAGES.processWide}
                    alt="Bright residential room with layered natural materials"
                    className="aspect-[4/3.2] w-full"
                  />
                </div>

                <div>
                  <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-primary">
                    The Atelier Verde approach
                  </p>
                  <h2 className="mt-4 max-w-[460px] font-display text-[32px] font-semibold leading-[1.12] tracking-[-0.02em] text-foreground md:text-[42px]">
                    The details make
                    <br />
                    the difference.
                  </h2>
                  <p className="mt-4 max-w-[500px] text-[14.5px] leading-[1.75] text-muted-foreground">
                    Before choosing a single finish, we walk the unfinished site
                    to watch how morning and afternoon light moves across the
                    room — then sit directly with architects and joiners to
                    build every millimetre faithfully.
                  </p>

                  <ul className="mt-6 space-y-3">
                    {DIFFERENCE_POINTS.map((item) => (
                      <li
                        key={item.label}
                        className={`flex items-center gap-2.5 text-[13.5px] ${
                          item.highlight
                            ? 'font-medium text-primary'
                            : 'text-foreground'
                        }`}
                      >
                        <ArrowUpRight className="h-3.5 w-3.5 shrink-0 text-primary" />
                        <span>{item.label}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </Reveal>
          </div>
        </section>

        {/* 6. Who Started It — Meet Our Founder (Menu & Footer bg-primary palette) */}
        <section className="bg-primary text-primary-foreground">
          <div className="mx-auto max-w-[1240px] px-5 py-16 md:px-8 md:py-24 lg:px-0">
            <Reveal>
              <div className="grid items-center gap-10 lg:grid-cols-[0.82fr_1fr] lg:gap-16">
                <div className="overflow-hidden rounded-[12px] bg-deep lg:ml-auto lg:w-[82%]">
                  <SiteImage
                    src={IMAGES.studio}
                    alt="Warm, light-filled interior design studio"
                    imgClassName="object-top"
                    className="aspect-[4/4.4] w-full"
                  />
                </div>

                <div>
                  <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-primary-foreground/70">
                    Our studio · What matters to us
                  </p>
                  <h2 className="mt-4 max-w-[480px] font-display text-[32px] font-semibold leading-[1.12] tracking-[-0.02em] text-white md:text-[42px]">
                    A personal point of view.
                  </h2>
                  <p className="mt-4 max-w-[500px] text-[14.5px] leading-[1.75] text-primary-foreground/80">
                    We bring architectural clarity and everyday comfort
                    together. Each scheme is shaped around the people who will
                    use it, with thoughtful layouts, durable materials and
                    details that make a space feel like home.
                  </p>
                  <blockquote className="mt-5 max-w-[490px] border-l-2 border-primary-foreground/35 pl-4 font-display text-[17px] italic leading-[1.55] text-white/95">
                    “A home shouldn’t perform for a camera. It should hold your
                    quietest mornings and your loudest family dinners with equal
                    grace.”
                  </blockquote>
                  <p className="mt-6 text-[11px] font-semibold uppercase tracking-[0.18em] text-secondary">
                    Considered design · From first plan to final detail
                  </p>
                </div>
              </div>
            </Reveal>
          </div>
        </section>

        {/* 7. Selected Projects (#E0F2F7 + Matching Residential Project Photos) */}
        <section className="bg-[#E0F2F7]">
          <div className="mx-auto max-w-[1240px] px-5 py-16 md:px-8 md:py-24 lg:px-0">
            <Reveal>
              <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-primary">
                Selected projects
              </p>
              <h2 className="mt-4 max-w-[540px] font-display text-[32px] font-semibold leading-[1.12] tracking-[-0.02em] text-foreground md:text-[42px]">
                Thoughtful spaces,
                <br />
                individual stories.
              </h2>

              <div className="mt-10 grid gap-8 md:grid-cols-2 md:gap-8">
                {ABOUT_PROJECTS.map((project) => (
                  <article key={project.caption} className="group">
                    <div className="overflow-hidden rounded-[12px] bg-accent">
                      <SiteImage
                        src={project.image}
                        alt={project.alt}
                        className="aspect-[16/10] w-full"
                        imgClassName="transition-transform duration-[900ms] ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.03]"
                      />
                    </div>
                    <p className="mt-3.5 text-[10.5px] font-semibold uppercase tracking-[0.16em] text-primary">
                      {project.caption}
                    </p>
                    <p className="mt-1.5 text-[13.5px] leading-[1.6] text-muted-foreground">
                      {project.note}
                    </p>
                  </article>
                ))}
              </div>
            </Reveal>
          </div>
        </section>

        {/* 8. Simple Theme-Matched Closing CTA */}
        <section className="bg-background">
          <div className="mx-auto max-w-[1240px] px-5 py-16 md:px-8 md:py-20 lg:px-0">
            <Reveal>
              <div className="rounded-[20px] bg-white px-7 py-14 text-center shadow-[0_20px_50px_-34px_rgba(11,85,117,0.2)] md:px-14 md:py-16">
                <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-primary">
                  Your space, your story
                </p>
                <h2 className="mt-4 font-display text-[32px] font-semibold leading-[1.12] tracking-[-0.02em] text-foreground md:text-[44px]">
                  Let’s create a space
                  <br />
                  that inspires you.
                </h2>
                <p className="mx-auto mt-4 max-w-[480px] text-[14.5px] leading-[1.7] text-muted-foreground">
                  Share your home brief or residential development plans — we
                  include the site, project stage and the kind of design support you need.
                </p>
                <div className="mt-8">
                  <button
                    type="button"
                    onClick={() => onNavigate('contact')}
                    className="inline-flex items-center gap-2 rounded-full bg-primary px-8 py-4 text-[11.5px] font-semibold uppercase tracking-[0.16em] text-primary-foreground transition-colors hover:bg-deep"
                  >
                    <span>Start your project</span>
                    <ArrowUpRight className="h-4 w-4" />
                  </button>
                </div>
              </div>
            </Reveal>
          </div>
        </section>
      </main>
    </div>
  );
}
