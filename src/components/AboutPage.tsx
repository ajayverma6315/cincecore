import {
  ArrowRight,
  ArrowUpRight,
  Check,
  ClipboardList,
  Compass,
  HeartHandshake,
  LayoutDashboard,
  Layers,
  MapPin,
  MessageCircleMore,
  Palette,
  Phone,
  Plus,
  Ruler,
  Sparkles,
} from 'lucide-react';
import { ABOUT_FAQS } from '../data/aboutFaqs';
import { IMAGES, type PageRoute } from '../data/atelierData';
import { Reveal } from './Reveal';
import { SiteImage } from './SiteImage';

interface AboutPageProps {
  onNavigate: (page: PageRoute, sectionId?: string) => void;
}

const APPROACH_PILLARS = [
  {
    index: '01',
    title: '1. Timeless Design',
    body: 'We focus on balanced colours, quality-looking finishes and thoughtful details that create interiors with lasting visual appeal.',
    image: IMAGES.processMaterial,
    alt: 'Balanced colours and interior material finishes',
    Icon: Sparkles,
  },
  {
    index: '02',
    title: '2. Functional Spaces',
    body: 'We plan layouts, furniture and storage solutions to make the best use of available space without compromising comfort.',
    image: IMAGES.homeHeroDetail,
    alt: 'Functional residential living room layout with comfortable seating',
    Icon: Layers,
  },
  {
    index: '03',
    title: '3. Personalised Interiors',
    body: 'Every home has different needs. We consider your lifestyle, preferences and requirements while developing interior concepts.',
    image: IMAGES.homeBedroom,
    alt: 'Personalised bedroom interior with calm colours and practical storage',
    Icon: HeartHandshake,
  },
] as const;

const HOME_SOLUTIONS: {
  title: string;
  body: string;
  href: string;
  pageId: PageRoute;
  image: string;
  alt: string;
}[] = [
  {
    title: '1 BHK Interior Design',
    body: 'Smart layouts, space-saving furniture and practical storage solutions for compact homes.',
    href: '/1-bhk-interior-design/',
    pageId: '1bhk',
    image: IMAGES.homeHeroDetail,
    alt: 'Compact 1 BHK residential living room interior layout',
  },
  {
    title: '2 BHK Interior Design',
    body: 'Balanced interiors with comfortable bedrooms, functional living areas and efficient storage.',
    href: '/2-bhk-interior-design/',
    pageId: '2bhk',
    image: IMAGES.homeHeroMain,
    alt: 'Balanced 2 BHK living room interior with warm wood accents',
  },
  {
    title: '3 BHK Interior Design',
    body: 'Coordinated residential interiors designed for comfort, functionality and family living.',
    href: '/3-bhk-interior-design/',
    pageId: '3bhk',
    image: IMAGES.afterRoomJaipur,
    alt: 'Coordinated 3 BHK family living room interior design',
  },
  {
    title: '4 BHK Interior Design',
    body: 'Thoughtfully coordinated spaces with individual room planning and cohesive design elements.',
    href: '/4-bhk-interior-design/',
    pageId: '4bhk',
    image: IMAGES.processWide,
    alt: 'Spacious 4 BHK residential interior with cohesive styling',
  },
  {
    title: 'Kitchen Interior Design',
    body: 'Practical kitchen layouts, modular storage planning and contemporary finishes.',
    href: '/kitchen-interior-design/',
    pageId: 'kitchen',
    image: IMAGES.homeKitchen,
    alt: 'Modular kitchen interior design with practical storage',
  },
  {
    title: 'Bedroom Interior Design',
    body: 'Comfortable bedroom concepts with thoughtful lighting, furniture and storage.',
    href: '/bedroom-interior-design/',
    pageId: 'bedroom',
    image: IMAGES.homeBedroom,
    alt: 'Comfortable bedroom interior with lighting and wardrobe storage',
  },
  {
    title: 'Bathroom Interior Design',
    body: 'Well-planned bathroom spaces combining practical layouts and contemporary aesthetics.',
    href: '/bathroom-interior-design/',
    pageId: 'bathroom',
    image: IMAGES.homeBathroom,
    alt: 'Contemporary bathroom interior with practical layout',
  },
];

const PROCESS_STEPS = [
  {
    number: '01',
    title: '01. Understanding Your Requirements',
    body: 'We discuss your lifestyle, preferences, budget considerations and the requirements of your home.',
    Icon: MessageCircleMore,
  },
  {
    number: '02',
    title: '02. Space Planning',
    body: 'We review the available layout and plan furniture placement, movement, storage and room functionality.',
    Icon: LayoutDashboard,
  },
  {
    number: '03',
    title: '03. Design Concept',
    body: 'We develop design ideas using suitable colours, materials, finishes and interior styles.',
    Icon: Palette,
  },
  {
    number: '04',
    title: '04. Design Development',
    body: 'We refine the design with drawings and visual references to communicate the proposed interior.',
    Icon: Compass,
  },
  {
    number: '05',
    title: '05. Detailed Drawings',
    body: 'We prepare relevant design details and drawings to help communicate the planned work.',
    Icon: Ruler,
  },
  {
    number: '06',
    title: '06. Design Handover',
    body: "The design and drawings are shared for execution. Construction and installation are handled separately by the client's contractor.",
    Icon: ClipboardList,
  },
] as const;

const NEEDS_HIGHLIGHTS = [
  {
    label: 'Personalised Design Approach:',
    body: 'Concepts developed around your lifestyle and preferences.',
  },
  {
    label: 'Functional Space Planning:',
    body: 'Better utilisation of available space and practical layouts.',
  },
  {
    label: 'Residential Design Focus:',
    body: 'Solutions for apartments and individual homes.',
  },
  {
    label: 'Thoughtful Material Selection:',
    body: 'Finishes and materials considered for the overall design.',
  },
  {
    label: 'Clear Design Communication:',
    body: 'Relevant drawings and design details to guide execution.',
  },
  {
    label: 'Vastu Considerations:',
    body: 'Interior planning can take your Vastu preferences into account.',
  },
] as const;

const WORK_PREVIEW_ITEMS = [
  {
    title: 'Living Rooms',
    image: IMAGES.homeHeroMain,
    alt: 'Thoughtfully designed Jaipur living room interior',
  },
  {
    title: 'Modular Kitchens',
    image: IMAGES.homeKitchen,
    alt: 'Modular kitchen with clean cabinets and practical layout',
  },
  {
    title: 'Comfortable Bedrooms',
    image: IMAGES.homeBedroom,
    alt: 'Comfortable residential bedroom with warm lighting',
  },
  {
    title: 'Contemporary Bathrooms',
    image: IMAGES.homeBathroom,
    alt: 'Contemporary residential bathroom design',
  },
] as const;

export function AboutPage({ onNavigate }: AboutPageProps) {
  return (
    <div className="bg-secondary">
      <main>
        {/* 1. Hero Section */}
        <section className="bg-secondary">
          <div className="mx-auto max-w-[1240px] px-5 pb-16 pt-12 md:px-8 md:pb-24 md:pt-16 xl:px-0">
            <div className="grid items-center gap-10 lg:grid-cols-[1.05fr_1fr] lg:gap-14">
              <div>
                <p className="eyebrow text-primary">About Us</p>
                <h1 className="mt-4 font-display text-[clamp(2rem,4.6vw,3.15rem)] font-semibold leading-[1.08] tracking-[-0.025em] text-foreground">
                  About Cinecore Interior Design in Jaipur
                </h1>
                <p className="mt-5 max-w-[560px] text-[15px] leading-[1.8] text-muted-foreground">
                  CINECORE Interior Design is an interior design studio based in
                  Jaipur, offering cost-effective design solutions for homes,
                  apartments, villas and offices.
                </p>
                <p className="mt-4 max-w-[560px] text-[15px] leading-[1.8] text-muted-foreground">
                  Since 2018, we have delivered 150+ projects across Jaipur and
                  earned a 4.9-star client rating. Our services include Full
                  Home Interior Design, Modular Kitchens, Bedroom and Living
                  Room Design, False Ceiling and Lighting Design, and Office
                  Interiors.
                </p>
                <p className="mt-4 max-w-[560px] text-[15px] leading-[1.8] text-muted-foreground">
                  We manage projects from space planning to final execution,
                  giving you one dedicated team instead of coordinating with
                  multiple contractors. Whether you are renovating a single room
                  or designing an entire home, CINECORE creates spaces tailored
                  to your lifestyle and budget.
                </p>
                <p className="mt-4 max-w-[560px] text-[15px] font-semibold leading-[1.8] text-foreground">
                  Book your free consultation for your home in Jaipur today.
                </p>

                <div className="mt-8 flex flex-wrap items-center gap-4">
                  <a
                    href="/services/"
                    onClick={(event) => {
                      event.preventDefault();
                      onNavigate('services');
                    }}
                    className="inline-flex h-12 items-center justify-center gap-2 rounded-full bg-primary px-7 text-[13px] font-medium text-primary-foreground transition-colors hover:bg-deep"
                  >
                    <span>Explore Our Services</span>
                    <ArrowRight className="h-4 w-4" />
                  </a>
                  <a
                    href="/contact/"
                    onClick={(event) => {
                      event.preventDefault();
                      onNavigate('contact');
                    }}
                    className="inline-flex h-12 items-center justify-center gap-2 rounded-full border border-white/25 px-7 text-[13px] font-medium text-foreground transition-colors hover:border-white/50 hover:bg-white/10"
                  >
                    <span>Contact Us</span>
                    <ArrowUpRight className="h-4 w-4" />
                  </a>
                </div>
              </div>

              <div className="group overflow-hidden rounded-[18px] bg-accent">
                <SiteImage
                  src={IMAGES.homeHeroMain}
                  alt="Warm residential living room designed by Cinecore Interior Design in Jaipur"
                  eager
                  priority="high"
                  sizes="(max-width: 1023px) 92vw, 560px"
                  className="aspect-[447/383] w-full"
                  imgClassName="transition-transform duration-[1100ms] ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.03]"
                />
              </div>
            </div>
          </div>
        </section>

        {/* 2. Creating Homes That Feel Personal */}
        <section className="border-t border-white/10 bg-secondary">
          <div className="section-space mx-auto max-w-[1240px] px-5 md:px-8 xl:px-0">
            <Reveal>
              <div className="grid items-center gap-10 lg:grid-cols-[0.88fr_1fr] lg:gap-16">
                <div className="overflow-hidden rounded-[18px] bg-accent">
                  <SiteImage
                    src={IMAGES.studio}
                    alt="Residential interior planning studio detail"
                    className="aspect-[449/469] w-full"
                  />
                </div>

                <div>
                  <p className="eyebrow text-primary">Our Studio</p>
                  <h2 className="mt-4 max-w-[560px] font-display text-[30px] font-semibold leading-[1.14] tracking-[-0.02em] text-foreground md:text-[42px]">
                    Creating Homes That Feel Personal
                  </h2>
                  <p className="mt-5 max-w-[560px] text-[15px] leading-[1.8] text-muted-foreground">
                    A well-designed home is more than just beautiful furniture
                    and attractive colours. It is about creating spaces that
                    make everyday activities easier, more comfortable and
                    enjoyable.
                  </p>
                  <p className="mt-4 max-w-[560px] text-[15px] leading-[1.8] text-muted-foreground">
                    At Cinecore Interior Design, we focus on understanding how
                    people use their spaces before developing a design. Every
                    home has different requirements, whether it is maximising
                    space in a compact apartment, planning an efficient kitchen
                    or creating a relaxing bedroom.
                  </p>
                  <p className="mt-4 max-w-[560px] text-[15px] leading-[1.8] text-muted-foreground">
                    Founded by Ajay Verma, Cinecore Interior Design aims to
                    bring practical thinking and thoughtful design together. Our
                    goal is to help homeowners turn their ideas into
                    well-planned interior spaces that suit their lifestyle and
                    preferences.
                  </p>
                </div>
              </div>
            </Reveal>
          </div>
        </section>

        {/* 3. Our Approach to Thoughtful Interior Design */}
        <section className="border-t border-white/10 bg-secondary">
          <div className="section-space mx-auto max-w-[1240px] px-5 md:px-8 xl:px-0">
            <Reveal>
              <p className="eyebrow text-primary">Our Approach</p>
              <h2 className="mt-4 max-w-[680px] font-display text-[30px] font-semibold leading-[1.14] tracking-[-0.02em] text-foreground md:text-[42px]">
                Our Approach to Thoughtful Interior Design
              </h2>
              <p className="mt-4 max-w-[640px] text-[15px] leading-[1.8] text-muted-foreground">
                We believe good interior design should balance appearance,
                comfort and functionality. Every design decision should have a
                purpose and contribute to a better living experience.
              </p>

              <div className="mt-10 grid gap-5 md:grid-cols-3 md:gap-6">
                {APPROACH_PILLARS.map(({ index, title, body, image, alt, Icon }) => (
                  <article
                    key={index}
                    className="group overflow-hidden rounded-[18px] border border-white/10 bg-white/5"
                  >
                    <div className="relative overflow-hidden bg-accent">
                      <SiteImage
                        src={image}
                        alt={alt}
                        className="aspect-[16/10] w-full"
                        imgClassName="transition-transform duration-700 group-hover:scale-[1.04]"
                      />
                      <span className="absolute left-4 top-4 inline-flex h-9 w-9 items-center justify-center rounded-full bg-deep/85 text-primary shadow-sm">
                        <Icon className="h-4 w-4" aria-hidden="true" />
                      </span>
                    </div>
                    <div className="p-6">
                      <h3 className="font-display text-[19px] font-semibold leading-snug text-foreground">
                        {title}
                      </h3>
                      <p className="mt-3 text-[14px] leading-[1.75] text-muted-foreground">
                        {body}
                      </p>
                    </div>
                  </article>
                ))}
              </div>
            </Reveal>
          </div>
        </section>

        {/* 4. Interior Design Solutions for Every Home */}
        <section className="border-t border-white/10 bg-[#172f52]">
          <div className="section-space mx-auto max-w-[1240px] px-5 md:px-8 xl:px-0">
            <Reveal>
              <p className="eyebrow text-primary">Our Services</p>
              <h2 className="mt-4 max-w-[680px] font-display text-[30px] font-semibold leading-[1.14] tracking-[-0.02em] text-foreground md:text-[42px]">
                Interior Design Solutions for Every Home
              </h2>
              <p className="mt-4 max-w-[640px] text-[15px] leading-[1.8] text-muted-foreground">
                Whether you own a compact apartment or a spacious family home,
                Cinecore Interior Design offers residential interior design
                solutions based on your space and requirements.
              </p>

              <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
                {HOME_SOLUTIONS.map((service) => (
                  <a
                    key={service.pageId}
                    href={service.href}
                    onClick={(event) => {
                      event.preventDefault();
                      onNavigate(service.pageId);
                    }}
                    className="group flex h-full flex-col overflow-hidden rounded-[18px] border border-white/10 bg-white/5 transition-colors hover:border-white/25"
                  >
                    <div className="overflow-hidden bg-accent">
                      <SiteImage
                        src={service.image}
                        alt={service.alt}
                        className="aspect-[16/10] w-full"
                        imgClassName="transition-transform duration-700 group-hover:scale-[1.04]"
                      />
                    </div>
                    <div className="flex flex-1 flex-col p-6">
                      <div className="flex items-start justify-between gap-3">
                        <h3 className="font-display text-[19px] font-semibold leading-snug text-foreground">
                          {service.title}
                        </h3>
                        <ArrowUpRight className="mt-0.5 h-4 w-4 shrink-0 text-primary transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                      </div>
                      <p className="mt-3 text-[14px] leading-[1.75] text-muted-foreground">
                        {service.body}
                      </p>
                    </div>
                  </a>
                ))}
              </div>
            </Reveal>
          </div>
        </section>

        {/* 5. How We Turn Ideas Into Thoughtful Spaces */}
        <section className="border-t border-white/10 bg-secondary">
          <div className="section-space mx-auto max-w-[1240px] px-5 md:px-8 xl:px-0">
            <Reveal>
              <div className="max-w-[700px]">
                <p className="eyebrow text-primary">Our Process</p>
                <h2 className="mt-4 font-display text-[30px] font-semibold leading-[1.14] tracking-[-0.02em] text-foreground md:text-[42px]">
                  How We Turn Ideas Into Thoughtful Spaces
                </h2>
                <p className="mt-4 text-[15px] leading-[1.8] text-muted-foreground">
                  Every successful interior design project begins with
                  understanding the space and the people who will use it. Our
                  process focuses on clear planning and thoughtful design
                  decisions.
                </p>
              </div>

              <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
                {PROCESS_STEPS.map(({ number, title, body, Icon }) => (
                  <article
                    key={number}
                    className="flex h-full flex-col rounded-[18px] border border-white/10 bg-white/5 p-6 md:p-7"
                  >
                    <div className="flex items-start justify-between gap-4">
                      <span className="font-display text-[28px] font-medium leading-none text-primary/60">
                        {number}
                      </span>
                      <span className="grid h-12 w-12 shrink-0 place-items-center rounded-full bg-white/10 text-primary">
                        <Icon className="h-5 w-5" aria-hidden="true" />
                      </span>
                    </div>
                    <h3 className="mt-6 font-display text-[19px] font-semibold leading-snug text-foreground">
                      {title}
                    </h3>
                    <p className="mt-3 text-[14px] leading-[1.75] text-muted-foreground">
                      {body}
                    </p>
                  </article>
                ))}
              </div>
            </Reveal>
          </div>
        </section>

        {/* 6. Interior Design That Starts With Your Needs */}
        <section className="border-t border-white/10 bg-secondary">
          <div className="section-space mx-auto max-w-[1240px] px-5 md:px-8 xl:px-0">
            <Reveal>
              <div className="grid items-center gap-10 lg:grid-cols-[0.95fr_1fr] lg:gap-16">
                <div className="overflow-hidden rounded-[18px] bg-accent">
                  <SiteImage
                    src={IMAGES.processWide}
                    alt="Bright residential room with functional layout and natural materials"
                    className="aspect-[4/3.2] w-full"
                  />
                </div>

                <div>
                  <p className="eyebrow text-primary">Why Cinecore</p>
                  <h2 className="mt-4 font-display text-[30px] font-semibold leading-[1.14] tracking-[-0.02em] text-foreground md:text-[42px]">
                    Interior Design That Starts With Your Needs
                  </h2>
                  <p className="mt-4 text-[15px] leading-[1.8] text-muted-foreground">
                    Choosing an interior designer is an important step in
                    planning your home. At Cinecore Interior Design, we focus on
                    understanding your requirements and developing design
                    solutions around your available space.
                  </p>

                  <ul className="mt-7 space-y-3.5">
                    {NEEDS_HIGHLIGHTS.map((item) => (
                      <li
                        key={item.label}
                        className="flex items-start gap-3 text-[14.5px] leading-[1.65]"
                      >
                        <span className="mt-1 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-primary/20 text-primary">
                          <Check className="h-3.5 w-3.5" aria-hidden="true" />
                        </span>
                        <span className="text-muted-foreground">
                          <strong className="font-semibold text-foreground">
                            {item.label}
                          </strong>{' '}
                          {item.body}
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </Reveal>
          </div>
        </section>

        {/* 7. Meet Ajay Verma, Founder */}
        <section className="border-y border-white/10 bg-[#172f52]">
          <div className="section-space mx-auto max-w-[1240px] px-5 md:px-8 xl:px-0">
            <Reveal>
              <div className="grid items-center gap-10 lg:grid-cols-[auto_1fr] lg:gap-14">
                <div className="flex flex-col items-center rounded-[18px] border border-white/10 bg-white/5 px-10 py-10 text-center lg:w-[290px]">
                  <div
                    aria-hidden="true"
                    className="flex h-24 w-24 items-center justify-center rounded-full bg-primary font-display text-[28px] font-semibold text-white"
                  >
                    AV
                  </div>
                  <p className="mt-5 font-display text-[20px] font-semibold text-foreground">
                    Ajay Verma
                  </p>
                  <p className="mt-1 text-[12px] uppercase tracking-[0.16em] text-primary">
                    Founder
                  </p>
                  <div className="mt-5 space-y-2 border-t border-white/10 pt-5 text-[13.5px] text-muted-foreground">
                    <p className="flex items-center justify-center gap-2">
                      <MapPin className="h-4 w-4 text-primary" aria-hidden="true" />
                      <span>Jaipur, Rajasthan, India</span>
                    </p>
                    <p className="flex items-center justify-center gap-2">
                      <Phone className="h-4 w-4 text-primary" aria-hidden="true" />
                      <a
                        href="tel:9660389898"
                        className="transition-colors hover:text-foreground"
                      >
                        9660389898
                      </a>
                    </p>
                  </div>
                </div>

                <div>
                  <p className="eyebrow text-primary">Founder</p>
                  <h2 className="mt-4 max-w-[660px] font-display text-[30px] font-semibold leading-[1.14] tracking-[-0.02em] text-foreground md:text-[42px]">
                    Meet Ajay Verma, Founder of Cinecore Interior Design
                  </h2>
                  <p className="mt-5 max-w-[660px] text-[15px] leading-[1.8] text-muted-foreground">
                    Cinecore Interior Design was founded by Ajay Verma with a
                    vision to make residential spaces more functional,
                    comfortable and visually appealing.
                  </p>
                  <p className="mt-4 max-w-[660px] text-[15px] leading-[1.8] text-muted-foreground">
                    With a focus on thoughtful space planning and personalised
                    design solutions, Ajay believes that every home should be
                    designed around the people who live in it.
                  </p>
                  <p className="mt-4 max-w-[660px] text-[15px] leading-[1.8] text-muted-foreground">
                    His approach emphasises understanding client requirements,
                    making practical design choices and creating spaces that
                    balance everyday functionality with modern aesthetics.
                  </p>
                </div>
              </div>
            </Reveal>
          </div>
        </section>

        {/* 8. Explore Our Residential Interior Design Work */}
        <section className="bg-secondary">
          <div className="section-space mx-auto max-w-[1240px] px-5 md:px-8 xl:px-0">
            <Reveal>
              <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
                <div className="max-w-[680px]">
                  <p className="eyebrow text-primary">Our Work</p>
                  <h2 className="mt-4 font-display text-[30px] font-semibold leading-[1.14] tracking-[-0.02em] text-foreground md:text-[42px]">
                    Explore Our Residential Interior Design Work
                  </h2>
                  <p className="mt-4 text-[15px] leading-[1.8] text-muted-foreground">
                    Every home has its own character, requirements and design
                    possibilities. Explore our residential interior design
                    projects to discover different approaches to space planning,
                    furniture, lighting and finishes.
                  </p>
                  <p className="mt-3 text-[15px] leading-[1.8] text-muted-foreground">
                    Discover thoughtfully designed living rooms, modular
                    kitchens, comfortable bedrooms and contemporary bathrooms.
                  </p>
                </div>
                <a
                  href="/portfolio/"
                  onClick={(event) => {
                    event.preventDefault();
                    onNavigate('portfolio');
                  }}
                  className="inline-flex h-12 shrink-0 items-center justify-center gap-2 self-start rounded-full bg-primary px-7 text-[13px] font-medium text-primary-foreground transition-colors hover:bg-deep md:self-auto"
                >
                  <span>Explore Our Projects</span>
                  <ArrowRight className="h-4 w-4" />
                </a>
              </div>

              <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
                {WORK_PREVIEW_ITEMS.map((item) => (
                  <a
                    key={item.title}
                    href="/portfolio/"
                    onClick={(event) => {
                      event.preventDefault();
                      onNavigate('portfolio');
                    }}
                    className="group overflow-hidden rounded-[18px] border border-white/10 bg-white/5"
                  >
                    <div className="overflow-hidden bg-accent">
                      <SiteImage
                        src={item.image}
                        alt={item.alt}
                        className="aspect-[16/10] w-full"
                        imgClassName="transition-transform duration-700 group-hover:scale-[1.04]"
                      />
                    </div>
                    <p className="px-5 py-4 font-display text-[15px] font-medium text-foreground">
                      {item.title}
                    </p>
                  </a>
                ))}
              </div>
            </Reveal>
          </div>
        </section>

        {/* 9. Frequently Asked Questions */}
        <section className="border-t border-white/10 bg-secondary">
          <div className="section-space mx-auto max-w-[1040px] px-5 md:px-8 xl:px-0">
            <Reveal>
              <p className="eyebrow text-primary">FAQ</p>
              <h2 className="mt-4 max-w-[700px] font-display text-[30px] font-semibold leading-[1.14] tracking-[-0.02em] text-foreground md:text-[40px]">
                Frequently Asked Questions About Cinecore Interior Design
              </h2>
              <div className="mt-10">
                {ABOUT_FAQS.map((item) => (
                  <details
                    key={item.question}
                    className="group border-b border-white/15"
                  >
                    <summary className="flex cursor-pointer list-none items-center justify-between gap-6 py-6 text-left font-body text-[18px] font-normal text-foreground md:text-[20px]">
                      <h3>{item.question}</h3>
                      <Plus className="h-4 w-4 shrink-0 text-primary transition-transform duration-300 group-open:rotate-45" />
                    </summary>
                    <div className="max-w-[760px] pb-6 text-[14.5px] leading-[1.8] text-muted-foreground">
                      {item.answer.includes('9660389898') ? (
                        <>
                          You can contact Cinecore Interior Design at{' '}
                          <a
                            href="tel:9660389898"
                            className="font-medium text-primary underline underline-offset-4 hover:text-foreground"
                          >
                            9660389898
                          </a>{' '}
                          to discuss your residential interior design
                          requirements.
                        </>
                      ) : (
                        item.answer
                      )}
                    </div>
                  </details>
                ))}
              </div>
            </Reveal>
          </div>
        </section>

        {/* 10. Closing CTA */}
        <section className="border-t border-white/10 bg-secondary">
          <div className="section-space mx-auto max-w-[1240px] px-5 md:px-8 xl:px-0">
            <Reveal>
              <div className="rounded-[24px] border border-white/10 bg-white/5 px-6 py-14 text-center md:px-14 md:py-16">
                <p className="eyebrow text-primary">Get Started</p>
                <h2 className="mx-auto mt-4 max-w-[680px] font-display text-[30px] font-semibold leading-[1.14] tracking-[-0.02em] text-foreground md:text-[42px]">
                  Let&apos;s Plan a Home That Reflects Your Lifestyle
                </h2>
                <p className="mx-auto mt-4 max-w-[600px] text-[15px] leading-[1.8] text-muted-foreground">
                  Planning a new home or thinking about renovating your existing
                  space? Cinecore Interior Design is here to help you explore
                  thoughtful interior design solutions.
                </p>
                <p className="mx-auto mt-3 max-w-[600px] text-[15px] leading-[1.8] text-muted-foreground">
                  Tell us about your home, your requirements and the kind of
                  space you want to create. Let&apos;s start planning interiors
                  that bring functionality and aesthetics together.
                </p>
                <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
                  <a
                    href="/contact/"
                    onClick={(event) => {
                      event.preventDefault();
                      onNavigate('contact');
                    }}
                    className="inline-flex h-12 items-center justify-center gap-2 rounded-full bg-primary px-8 text-[13px] font-medium text-primary-foreground transition-colors hover:bg-deep"
                  >
                    <span>Discuss Your Project</span>
                    <ArrowRight className="h-4 w-4" />
                  </a>
                  <a
                    href="/contact/"
                    onClick={(event) => {
                      event.preventDefault();
                      onNavigate('contact');
                    }}
                    className="inline-flex h-12 items-center justify-center gap-2 rounded-full border border-white/25 px-8 text-[13px] font-medium text-foreground transition-colors hover:border-white/50 hover:bg-white/10"
                  >
                    <span>Contact Us</span>
                    <ArrowUpRight className="h-4 w-4" />
                  </a>
                </div>
              </div>
            </Reveal>
          </div>
        </section>
      </main>
    </div>
  );
}
