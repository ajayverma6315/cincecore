import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  Check,
  ChevronRight,
  ClipboardList,
  Compass,
  FileCheck2,
  LayoutDashboard,
  MapPin,
  MessageCircleMore,
  Palette,
  Phone,
  Plus,
  ShieldCheck,
} from 'lucide-react';
import {
  FOOTER_SERVICE_LINKS,
  IMAGES,
  type PageRoute,
} from '../data/atelierData';
import { BHK_IDS, BHK_PAGES } from '../data/bhkPagesData';
import { TWO_BHK_FAQS } from '../data/twoBhkFaqs';
import { Reveal } from './Reveal';
import { SiteImage } from './SiteImage';

interface TwoBhkPageProps {
  onNavigate: (page: PageRoute, sectionId?: string) => void;
}

const CONTACT_PHONE = '+919660389898';

const PLANNING_POINTS = [
  'Room layouts and furniture placement.',
  'Living room seating and TV unit planning.',
  'Bedroom furniture and wardrobe placement.',
  'Modular kitchen layout and storage.',
  'Colour combinations, materials and finishes.',
  'Lighting and other interior design details.',
  'Design drawings for the agreed scope of work.',
] as const;

const ROOM_IDEAS: {
  id: string;
  number: string;
  title: string;
  intro: string;
  bulletsLead?: string;
  bullets?: readonly string[];
  closing: string;
  image: string;
  imageAlt: string;
  linkPage?: PageRoute;
  linkLabel?: string;
  linkHref?: string;
}[] = [
  {
    id: 'living-room',
    number: '01',
    title: '1. Living Room Interior Design',
    intro:
      'The living room is where your family spends time together and welcomes guests. Its layout should make movement easy without making the space feel crowded.',
    bulletsLead: 'A well-planned 2 BHK living room can include:',
    bullets: [
      'A comfortable sofa layout suited to the available floor area.',
      'A TV unit with practical storage.',
      'A feature wall or simple decorative backdrop.',
      'Suitable lighting for everyday use and relaxation.',
      'Curtains and colours that complement the furniture.',
      'Clear movement between the entrance, seating and other rooms.',
    ],
    closing:
      'For smaller living rooms, furniture size and placement matter more than adding too many decorative elements.',
    image: IMAGES.homeHeroMain,
    imageAlt: 'Warm 2 BHK living room interior with sofa layout and balanced lighting',
  },
  {
    id: 'master-bedroom',
    number: '02',
    title: '2. Master Bedroom Interior Design',
    intro:
      'The master bedroom should provide comfort, privacy and sufficient storage. Its design can be planned around the bed position, wardrobe space, natural light and available circulation.',
    bulletsLead: 'Important elements include:',
    bullets: [
      'Bed and bedside table placement.',
      'Wardrobe layout according to available wall space.',
      'Dressing area or mirror placement.',
      'Headboard design and wall finishes.',
      'Practical lighting near the bed and wardrobe.',
      'Coordinated colours, curtains and furniture finishes.',
    ],
    closing:
      'The design should provide enough storage without making the bedroom difficult to move around in.',
    image: IMAGES.homeBedroom,
    imageAlt: 'Calm 2 BHK master bedroom interior with wardrobe and bedside lighting',
    linkPage: 'bedroom',
    linkHref: '/bedroom-interior-design/',
    linkLabel: 'Explore Bedroom Interior Design',
  },
  {
    id: 'second-bedroom',
    number: '03',
    title: '3. Second Bedroom Interior Design',
    intro:
      "The second bedroom can serve different purposes depending on your household's needs. It may be a children's bedroom, guest bedroom, study room or a combination of these. The layout should be decided before selecting furniture.",
    bulletsLead: 'Possible design elements include:',
    bullets: [
      'A bed or flexible sleeping arrangement.',
      'Wardrobe and additional storage.',
      'Study table or work area, where required.',
      'Space for everyday movement.',
      'Suitable lighting and colour combinations.',
    ],
    closing:
      'For compact rooms, multi-purpose furniture and carefully planned storage can help make better use of the available floor area.',
    image: IMAGES.serviceInterior,
    imageAlt: 'Flexible 2 BHK second bedroom designed for guest, kids or study use',
  },
  {
    id: 'modular-kitchen',
    number: '04',
    title: '4. Modular Kitchen Design',
    intro:
      'The kitchen should be planned around your cooking habits, available space and storage requirements.',
    bulletsLead: 'A practical 2 BHK modular kitchen design considers:',
    bullets: [
      'Work areas for cooking, washing and food preparation.',
      'Cabinet layouts and drawer storage.',
      'Appliance placement.',
      'Countertop space.',
      'Easy access to frequently used items.',
      'Lighting and ventilation.',
    ],
    closing:
      'The cabinet arrangement and finishes should be selected according to the actual kitchen measurements and requirements.',
    image: IMAGES.homeKitchen,
    imageAlt: 'Practical 2 BHK modular kitchen design with cabinets and lighting',
    linkPage: 'kitchen',
    linkHref: '/kitchen-interior-design/',
    linkLabel: 'Explore Kitchen Interior Design',
  },
  {
    id: 'dining-area',
    number: '05',
    title: '5. Dining Area and Other Spaces',
    intro:
      'In many 2 BHK flats, the dining area is connected to the living room or kitchen. Planning these spaces together helps maintain a consistent interior design.',
    closing:
      'Depending on the layout, the design can include a compact dining table, suitable lighting, storage or a simple feature wall. Passages and entrance areas should also be considered so that furniture does not obstruct movement.',
    image: IMAGES.afterRoomJaipur,
    imageAlt: 'Connected 2 BHK living and dining area with clean movement space',
  },
];

const SMALL_FLAT_IDEAS = [
  {
    number: '01',
    title: 'Use Furniture That Fits the Room',
    body: 'Select furniture according to the available measurements. Oversized sofas, beds and dining tables can reduce usable space.',
  },
  {
    number: '02',
    title: 'Plan Wardrobes Carefully',
    body: 'Use available wall space effectively and plan wardrobe doors, internal storage and access before finalising the design.',
  },
  {
    number: '03',
    title: 'Keep the Colour Scheme Consistent',
    body: 'Using a coordinated colour palette across connected spaces can create a more organised appearance.',
  },
  {
    number: '04',
    title: 'Make Use of Vertical Storage',
    body: 'Wall-mounted storage, overhead cabinets and well-planned shelves can help keep frequently used floor space clear.',
  },
  {
    number: '05',
    title: 'Plan Lighting with the Layout',
    body: 'Use lighting according to the purpose of each space. A living room, bedroom and kitchen do not need identical lighting arrangements.',
  },
  {
    number: '06',
    title: 'Avoid Unnecessary Partitions',
    body: 'Before adding a partition, consider how it may affect natural light, ventilation and movement through the home.',
  },
] as const;

const COST_CHECKLIST = [
  'Which rooms are included in the design scope.',
  'What design drawings and details will be provided.',
  'What revisions are included in the agreed scope.',
  'What work will be handled by your contractor.',
  'The professional design fee and payment terms.',
] as const;

const PROCESS_STEPS = [
  {
    number: '01',
    title: '1. Share Your Requirements',
    body: 'Tell us about your 2 BHK home, the rooms you want to design, your preferences and your expected budget.',
    Icon: MessageCircleMore,
  },
  {
    number: '02',
    title: '2. Review the Floor Plan',
    body: 'We review the available floor plan and room measurements to understand the space and its possibilities.',
    Icon: Compass,
  },
  {
    number: '03',
    title: '3. Plan the Room Layouts',
    body: 'We work on furniture placement, room arrangements and the overall design direction according to your needs.',
    Icon: LayoutDashboard,
  },
  {
    number: '04',
    title: '4. Select Design Details',
    body: 'We discuss colours, materials, furniture finishes, lighting and other details that form the interior design.',
    Icon: Palette,
  },
  {
    number: '05',
    title: '5. Review and Finalise',
    body: 'You review the proposed designs and share your feedback. We make the agreed changes before finalising the design.',
    Icon: FileCheck2,
  },
  {
    number: '06',
    title: '6. Receive the Final Drawings',
    body: 'Once the design is approved, we provide the final drawings for you to share with your contractor.',
    Icon: ClipboardList,
  },
] as const;

export function TwoBhkPage({ onNavigate }: TwoBhkPageProps) {
  return (
    <div className="bg-secondary pb-20 md:pb-0">
      <main>
        {/* Top Breadcrumb + Direct 1–4 BHK Switcher */}
        <div className="border-b border-white/10 bg-secondary">
          <div className="mx-auto flex max-w-[1240px] flex-wrap items-center justify-between gap-4 px-5 py-4 md:px-8 xl:px-0">
            <div className="flex items-center gap-3 text-[13px]">
              <button
                type="button"
                onClick={() => onNavigate('services')}
                className="inline-flex items-center gap-1.5 font-medium text-primary transition-colors hover:text-foreground"
              >
                <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
                <span>All Services</span>
              </button>
              <ChevronRight className="h-3.5 w-3.5 text-muted-foreground" aria-hidden="true" />
              <span className="font-medium text-foreground">2 BHK Interiors</span>
            </div>

            <nav
              aria-label="Home size configurations"
              className="flex flex-wrap items-center gap-1.5"
            >
              {BHK_IDS.map((id) => {
                const isCurrent = id === '2bhk';
                return (
                  <button
                    key={id}
                    type="button"
                    onClick={() => onNavigate(id)}
                    className={`rounded-full px-3.5 py-1.5 text-[12px] font-medium transition-colors ${
                      isCurrent
                        ? 'bg-primary text-primary-foreground'
                        : 'bg-white/10 text-foreground hover:bg-white/20'
                    }`}
                  >
                    {BHK_PAGES[id].shortName}
                  </button>
                );
              })}
            </nav>
          </div>
        </div>

        {/* 1. Hero Section */}
        <section className="bg-secondary">
          <div className="mx-auto max-w-[1240px] px-5 pb-16 pt-10 md:px-8 md:pb-24 md:pt-14 xl:px-0">
            <div className="grid items-center gap-10 lg:grid-cols-[1.05fr_1fr] lg:gap-14">
              <div>
                <p className="eyebrow text-primary">2 BHK Home Interior Design</p>
                <h1 className="mt-4 font-display text-[clamp(2rem,4.6vw,3.15rem)] font-semibold leading-[1.08] tracking-[-0.025em] text-foreground">
                  2 BHK Interior Design in Jaipur
                </h1>
                <p className="mt-5 max-w-[560px] text-[15px] leading-[1.8] text-muted-foreground">
                  A 2 BHK home should feel comfortable, organised and easy to
                  live in. Whether you have a compact apartment or a spacious
                  two-bedroom flat, thoughtful interior planning can help you
                  make better use of every room.
                </p>
                <p className="mt-4 max-w-[560px] text-[15px] leading-[1.8] text-muted-foreground">
                  At{' '}
                  <strong className="font-semibold text-foreground">
                    Cinecore Interior Design
                  </strong>
                  , we plan 2 BHK home interiors around your floor plan,
                  lifestyle, budget and design preferences. From living room
                  layouts and modular kitchen planning to bedroom furniture and
                  storage, we help bring all the elements of your home together.
                </p>
                <p className="mt-4 max-w-[560px] text-[15px] leading-[1.8] text-muted-foreground">
                  We work with you to plan the design, review the details and
                  prepare drawings that can be shared with your contractor.
                </p>
                <p className="mt-4 max-w-[560px] text-[15px] font-medium leading-[1.8] text-foreground">
                  Planning a 2 BHK home in Jaipur? Tell us about your space and
                  the kind of interiors you have in mind.
                </p>

                <div className="mt-8 flex flex-wrap items-center gap-3.5">
                  <a
                    href="/contact/"
                    onClick={(event) => {
                      event.preventDefault();
                      onNavigate('contact');
                    }}
                    className="inline-flex h-12 items-center justify-center gap-2 rounded-full bg-primary px-7 text-[13.5px] font-medium text-primary-foreground transition-colors hover:bg-deep"
                  >
                    <span>Discuss Your 2 BHK Interior Design</span>
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </a>
                  <button
                    type="button"
                    onClick={() =>
                      document
                        .getElementById('room-by-room')
                        ?.scrollIntoView({ behavior: 'smooth' })
                    }
                    className="inline-flex h-12 items-center justify-center rounded-full border border-white/25 px-6 text-[13.5px] font-medium text-foreground transition-colors hover:border-white/50 hover:bg-white/10"
                  >
                    Explore Room Ideas
                  </button>
                </div>

                <dl className="mt-10 grid grid-cols-3 gap-4 border-t border-white/15 pt-6 sm:gap-6">
                  <div>
                    <dt className="text-[11px] uppercase tracking-[0.12em] text-muted-foreground">
                      Home Type
                    </dt>
                    <dd className="mt-1.5 font-display text-[16px] font-semibold leading-snug text-foreground sm:text-[19px]">
                      2 BHK Flats
                    </dd>
                  </div>
                  <div>
                    <dt className="text-[11px] uppercase tracking-[0.12em] text-muted-foreground">
                      Design Scope
                    </dt>
                    <dd className="mt-1.5 font-display text-[16px] font-semibold leading-snug text-foreground sm:text-[19px]">
                      Full or Rooms
                    </dd>
                  </div>
                  <div>
                    <dt className="text-[11px] uppercase tracking-[0.12em] text-muted-foreground">
                      Deliverable
                    </dt>
                    <dd className="mt-1.5 font-display text-[16px] font-semibold leading-snug text-foreground sm:text-[19px]">
                      Plans &amp; Drawings
                    </dd>
                  </div>
                </dl>
              </div>

              <div>
                <div className="grid grid-cols-[1.2fr_0.85fr] items-end gap-3.5 sm:gap-4">
                  <div className="overflow-hidden rounded-[18px] bg-accent">
                    <SiteImage
                      src={IMAGES.homeHeroMain}
                      alt="2 BHK living room interior in Jaipur with balanced seating and warm lighting"
                      eager
                      priority="high"
                      sizes="(max-width: 767px) 58vw, 400px"
                      className="aspect-[4/4.5] w-full"
                    />
                  </div>
                  <div className="overflow-hidden rounded-[18px] bg-accent">
                    <SiteImage
                      src={IMAGES.homeHeroDetail}
                      alt="Compact 2 BHK seating area with natural daylight"
                      eager
                      priority="auto"
                      sizes="(max-width: 767px) 36vw, 260px"
                      className="aspect-[4/5.1] w-full"
                    />
                  </div>
                </div>

                <div className="mt-4 flex items-center gap-3 rounded-[14px] border border-white/10 bg-deep px-5 py-3.5 text-primary-foreground">
                  <ShieldCheck className="h-4 w-4 shrink-0 text-primary" aria-hidden="true" />
                  <p className="text-[12.5px] font-medium leading-snug text-primary-foreground/95">
                    Interior design &amp; drawings by Cinecore · Construction handled separately by your contractor
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* 2. Plan Your 2 BHK Home Around Your Lifestyle */}
        <section className="border-t border-white/10 bg-[#172f52]">
          <div className="section-space mx-auto max-w-[1240px] px-5 md:px-8 xl:px-0">
            <Reveal>
              <div className="grid items-center gap-10 lg:grid-cols-[0.95fr_1fr] lg:gap-16">
                <div className="overflow-hidden rounded-[18px] bg-accent">
                  <SiteImage
                    src={IMAGES.studio}
                    alt="Residential interior design planning around floor plan and lifestyle"
                    className="aspect-[449/469] w-full"
                  />
                </div>

                <div>
                  <p className="eyebrow text-primary">Holistic Planning</p>
                  <h2 className="mt-4 font-display text-[30px] font-semibold leading-[1.14] tracking-[-0.02em] text-foreground md:text-[40px]">
                    Plan Your 2 BHK Home Around Your Lifestyle
                  </h2>
                  <p className="mt-5 text-[15px] leading-[1.8] text-muted-foreground">
                    Every 2 BHK home has a different layout. The placement of
                    windows, doors, columns, kitchen areas and existing walls
                    affects what can be designed.
                  </p>
                  <p className="mt-4 text-[15px] leading-[1.8] text-muted-foreground">
                    Instead of selecting furniture and colours separately, it is
                    better to plan the complete space together. This helps
                    create a consistent look while making sure each room serves
                    its purpose.
                  </p>

                  <p className="mt-6 text-[13px] font-semibold uppercase tracking-[0.14em] text-primary">
                    Our interior design planning considers:
                  </p>
                  <ul className="mt-4 space-y-3">
                    {PLANNING_POINTS.map((point) => (
                      <li
                        key={point}
                        className="flex items-start gap-3 text-[14.5px] leading-[1.65] text-foreground"
                      >
                        <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-primary/20 text-primary">
                          <Check className="h-3.5 w-3.5" aria-hidden="true" />
                        </span>
                        <span>{point}</span>
                      </li>
                    ))}
                  </ul>
                  <p className="mt-6 text-[15px] leading-[1.8] text-muted-foreground">
                    The aim is to create a home that looks cohesive and works
                    well for everyday use.
                  </p>
                </div>
              </div>
            </Reveal>
          </div>
        </section>

        {/* 3. Room-by-Room 2 BHK Interior Design Ideas */}
        <section id="room-by-room" className="border-t border-white/10 bg-secondary">
          <div className="section-space mx-auto max-w-[1240px] px-5 md:px-8 xl:px-0">
            <Reveal>
              <div className="max-w-[700px]">
                <p className="eyebrow text-primary">Room-by-Room Ideas</p>
                <h2 className="mt-4 font-display text-[30px] font-semibold leading-[1.14] tracking-[-0.02em] text-foreground md:text-[42px]">
                  Room-by-Room 2 BHK Interior Design Ideas
                </h2>
              </div>
            </Reveal>

            <div className="mt-10 space-y-6 md:space-y-8">
              {ROOM_IDEAS.map((room, index) => (
                <Reveal key={room.id} delay={index * 0.04}>
                  <article className="grid overflow-hidden rounded-[20px] border border-white/10 bg-white/5 lg:grid-cols-[0.95fr_1.05fr]">
                    <div
                      className={`overflow-hidden bg-accent ${
                        index % 2 === 1 ? 'lg:order-2' : ''
                      }`}
                    >
                      <SiteImage
                        src={room.image}
                        alt={room.imageAlt}
                        sizes="(max-width: 1023px) 92vw, 560px"
                        className="aspect-[16/10] h-full w-full lg:aspect-auto lg:min-h-[360px]"
                      />
                    </div>

                    <div className="flex flex-col justify-center p-6 md:p-9 lg:p-10">
                      <span className="font-display text-[12px] font-semibold tracking-[0.16em] text-primary">
                        ROOM {room.number}
                      </span>
                      <h3 className="mt-2 font-display text-[22px] font-semibold leading-[1.2] text-foreground md:text-[26px]">
                        {room.title}
                      </h3>
                      <p className="mt-4 text-[14.5px] leading-[1.75] text-muted-foreground">
                        {room.intro}
                      </p>

                      {room.bulletsLead && room.bullets && (
                        <>
                          <p className="mt-5 text-[14px] font-medium text-foreground">
                            {room.bulletsLead}
                          </p>
                          <ul className="mt-3 space-y-2.5">
                            {room.bullets.map((item) => (
                              <li
                                key={item}
                                className="flex items-start gap-2.5 text-[14px] leading-[1.65] text-muted-foreground"
                              >
                                <span className="mt-1 flex h-4 w-4 shrink-0 items-center justify-center rounded-full bg-primary/20 text-primary">
                                  <Check className="h-3 w-3" aria-hidden="true" />
                                </span>
                                <span>{item}</span>
                              </li>
                            ))}
                          </ul>
                        </>
                      )}

                      <p className="mt-5 text-[14.5px] leading-[1.75] text-foreground/90">
                        {room.closing}
                      </p>

                      {room.linkPage && room.linkHref && room.linkLabel && (
                        <a
                          href={room.linkHref}
                          onClick={(event) => {
                            event.preventDefault();
                            onNavigate(room.linkPage!);
                          }}
                          className="mt-6 inline-flex items-center gap-1.5 self-start text-[13.5px] font-medium text-primary transition-colors hover:text-foreground"
                        >
                          <span>{room.linkLabel}</span>
                          <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                        </a>
                      )}
                    </div>
                  </article>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        {/* 4. Small 2 BHK Interior Design Ideas */}
        <section className="border-t border-white/10 bg-[#172f52]">
          <div className="section-space mx-auto max-w-[1240px] px-5 md:px-8 xl:px-0">
            <Reveal>
              <div className="max-w-[740px]">
                <p className="eyebrow text-primary">Compact Flats</p>
                <h2 className="mt-4 font-display text-[30px] font-semibold leading-[1.14] tracking-[-0.02em] text-foreground md:text-[42px]">
                  Small 2 BHK Interior Design Ideas for Better Space Utilisation
                </h2>
                <p className="mt-4 text-[15px] leading-[1.8] text-muted-foreground">
                  A compact 2 BHK flat needs careful planning. Adding more
                  furniture does not necessarily make a home more functional. A
                  few practical approaches can make a difference:
                </p>
              </div>

              <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
                {SMALL_FLAT_IDEAS.map((idea) => (
                  <article
                    key={idea.number}
                    className="flex h-full flex-col rounded-[18px] border border-white/10 bg-white/5 p-6 md:p-7"
                  >
                    <span className="font-display text-[13px] font-semibold tracking-[0.14em] text-primary">
                      {idea.number}
                    </span>
                    <h3 className="mt-3 font-display text-[19px] font-semibold leading-snug text-foreground">
                      {idea.title}
                    </h3>
                    <p className="mt-3 text-[14px] leading-[1.75] text-muted-foreground">
                      {idea.body}
                    </p>
                  </article>
                ))}
              </div>

              <p className="mt-8 max-w-[720px] text-[15px] leading-[1.8] text-muted-foreground">
                The right solution depends on the actual floor plan, room
                dimensions and your daily requirements.
              </p>
            </Reveal>
          </div>
        </section>

        {/* 5. 2 BHK Interior Design for Jaipur Homes */}
        <section className="border-t border-white/10 bg-secondary">
          <div className="section-space mx-auto max-w-[1240px] px-5 md:px-8 xl:px-0">
            <Reveal>
              <div className="grid items-center gap-10 lg:grid-cols-[1fr_0.95fr] lg:gap-16">
                <div>
                  <p className="eyebrow text-primary">Local Context</p>
                  <h2 className="mt-4 font-display text-[30px] font-semibold leading-[1.14] tracking-[-0.02em] text-foreground md:text-[42px]">
                    2 BHK Interior Design for Jaipur Homes
                  </h2>
                  <p className="mt-5 text-[15px] leading-[1.8] text-muted-foreground">
                    When planning a home in Jaipur, interior choices should suit
                    the actual site conditions and the way you use each room.
                  </p>
                  <p className="mt-4 text-[15px] leading-[1.8] text-muted-foreground">
                    Natural light, ventilation, window direction and room size
                    all influence the design.
                  </p>
                  <p className="mt-4 text-[15px] leading-[1.8] text-muted-foreground">
                    For example, rooms receiving strong afternoon sunlight may
                    need appropriate curtain and window-shading choices.
                    Material finishes should also be selected with maintenance
                    and everyday use in mind.
                  </p>
                  <p className="mt-4 text-[15px] leading-[1.8] text-muted-foreground">
                    At Cinecore, we consider your floor plan, preferences and
                    budget before suggesting layouts, colours, furniture
                    placement and design details.
                  </p>
                  <p className="mt-4 text-[15px] font-medium leading-[1.8] text-foreground">
                    The goal is not to follow a fixed design trend. It is to
                    create a plan that makes sense for your home.
                  </p>
                </div>

                <div className="overflow-hidden rounded-[18px] bg-accent">
                  <SiteImage
                    src={IMAGES.processWide}
                    alt="Sunlit Jaipur home interior designed with ventilation and practical finishes"
                    className="aspect-[4/3.2] w-full"
                  />
                </div>
              </div>
            </Reveal>
          </div>
        </section>

        {/* 6. What Is the Cost of 2 BHK Interior Design in Jaipur? */}
        <section className="border-t border-white/10 bg-[#172f52]">
          <div className="section-space mx-auto max-w-[1040px] px-5 md:px-8 xl:px-0">
            <Reveal>
              <div className="rounded-[24px] border border-white/10 bg-white/5 p-7 md:p-11">
                <p className="eyebrow text-primary">Design Fee &amp; Scope</p>
                <h2 className="mt-4 font-display text-[30px] font-semibold leading-[1.14] tracking-[-0.02em] text-foreground md:text-[40px]">
                  What Is the Cost of 2 BHK Interior Design in Jaipur?
                </h2>
                <p className="mt-5 text-[15px] leading-[1.8] text-muted-foreground">
                  The cost of interior design for a 2 BHK home depends on the
                  size of the property, number of rooms, design requirements and
                  the level of detail involved.
                </p>
                <p className="mt-4 text-[15px] leading-[1.8] text-muted-foreground">
                  A home requiring only basic room planning will have a
                  different design scope from one that needs detailed kitchen,
                  bedroom, furniture and lighting plans. At Cinecore, the design
                  fee is discussed according to your requirements and shared
                  before the work begins.
                </p>
                <p className="mt-4 text-[15px] leading-[1.8] text-muted-foreground">
                  It is also important to understand the difference between
                  interior design fees and construction costs.
                </p>

                <div className="mt-6 rounded-[14px] border border-primary/35 bg-primary/10 p-5">
                  <p className="text-[14.5px] leading-[1.75] text-foreground">
                    <strong className="font-semibold">
                      Cinecore provides interior design and drawings.
                      Construction is handled separately by your contractor.
                    </strong>{' '}
                    Materials, furniture, labour and execution expenses should
                    therefore be discussed and estimated separately with the
                    contractor.
                  </p>
                </div>

                <p className="mt-7 text-[13.5px] font-semibold uppercase tracking-[0.12em] text-primary">
                  Before starting, make sure you understand:
                </p>
                <ul className="mt-4 grid gap-3 sm:grid-cols-2">
                  {COST_CHECKLIST.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-2.5 text-[14px] leading-[1.65] text-foreground"
                    >
                      <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-primary/20 text-primary">
                        <Check className="h-3.5 w-3.5" aria-hidden="true" />
                      </span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>

                <p className="mt-6 text-[14.5px] leading-[1.8] text-muted-foreground">
                  This makes the scope clearer before the project moves forward.
                </p>
              </div>
            </Reveal>
          </div>
        </section>

        {/* 7. Our 2 BHK Interior Design Process */}
        <section className="border-t border-white/10 bg-secondary">
          <div className="section-space mx-auto max-w-[1240px] px-5 md:px-8 xl:px-0">
            <Reveal>
              <div className="max-w-[700px]">
                <p className="eyebrow text-primary">Step-by-Step Process</p>
                <h2 className="mt-4 font-display text-[30px] font-semibold leading-[1.14] tracking-[-0.02em] text-foreground md:text-[42px]">
                  Our 2 BHK Interior Design Process
                </h2>
                <p className="mt-4 text-[15px] leading-[1.8] text-muted-foreground">
                  A clear design process helps you understand what is being
                  planned and what happens at each stage.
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

              <p className="mt-8 rounded-[14px] border border-white/10 bg-white/5 px-6 py-4 text-[14px] leading-[1.75] text-muted-foreground">
                <strong className="font-semibold text-foreground">
                  Please note:
                </strong>{' '}
                Interior design and drawings are provided by Cinecore.
                Construction and on-site execution are handled separately by
                your contractor.
              </p>
            </Reveal>
          </div>
        </section>

        {/* 8. Frequently Asked Questions */}
        <section className="border-t border-white/10 bg-[#172f52]">
          <div className="section-space mx-auto max-w-[1040px] px-5 md:px-8 xl:px-0">
            <Reveal>
              <p className="eyebrow text-primary">2 BHK FAQs</p>
              <h2 className="mt-4 font-display text-[30px] font-semibold leading-[1.14] tracking-[-0.02em] text-foreground md:text-[40px]">
                Frequently Asked Questions
              </h2>
              <div className="mt-10">
                {TWO_BHK_FAQS.map((item) => (
                  <details
                    key={item.question}
                    className="group border-b border-white/15"
                  >
                    <summary className="flex cursor-pointer list-none items-center justify-between gap-6 py-6 text-left font-body text-[18px] font-normal text-foreground md:text-[20px]">
                      <h3>{item.question}</h3>
                      <Plus className="h-4 w-4 shrink-0 text-primary transition-transform duration-300 group-open:rotate-45" />
                    </summary>
                    <div className="max-w-[760px] pb-6 text-[14.5px] leading-[1.8] text-muted-foreground">
                      {item.answer}
                    </div>
                  </details>
                ))}
              </div>
            </Reveal>
          </div>
        </section>

        {/* 9. Plan Your 2 BHK Interior CTA + Contact Block */}
        <section className="border-t border-white/10 bg-secondary">
          <div className="section-space mx-auto max-w-[1240px] px-5 md:px-8 xl:px-0">
            <Reveal>
              <div className="grid gap-8 rounded-[24px] border border-white/10 bg-white/5 p-7 md:p-12 lg:grid-cols-[1.25fr_0.75fr] lg:items-center lg:gap-12">
                <div>
                  <p className="eyebrow text-primary">Start Planning</p>
                  <h2 className="mt-4 font-display text-[30px] font-semibold leading-[1.14] tracking-[-0.02em] text-foreground md:text-[42px]">
                    Plan Your 2 BHK Interior with Cinecore
                  </h2>
                  <p className="mt-4 max-w-[600px] text-[15px] leading-[1.8] text-muted-foreground">
                    A well-planned 2 BHK home starts with understanding the
                    available space and your requirements.
                  </p>
                  <p className="mt-3 max-w-[600px] text-[15px] leading-[1.8] text-muted-foreground">
                    Whether you are planning a new apartment or updating an
                    existing home, Cinecore Interior Design can help you plan
                    the layouts, furniture placement, colours and design
                    details. Share your floor plan and tell us what you want to
                    change. We can discuss your requirements and the design
                    scope before getting started.
                  </p>
                  <a
                    href="/contact/"
                    onClick={(event) => {
                      event.preventDefault();
                      onNavigate('contact');
                    }}
                    className="mt-8 inline-flex h-12 items-center justify-center gap-2 rounded-full bg-primary px-7 text-[13.5px] font-medium text-primary-foreground transition-colors hover:bg-deep"
                  >
                    <span>Contact Cinecore for 2 BHK Interior Design in Jaipur</span>
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </a>
                </div>

                <div className="rounded-[18px] border border-white/10 bg-deep/70 p-6 md:p-8">
                  <p className="font-display text-[19px] font-semibold text-foreground">
                    Contact Cinecore Interior Design
                  </p>
                  <div className="mt-4 space-y-2.5 text-[14.5px] text-muted-foreground">
                    <p className="flex items-center gap-2.5">
                      <MapPin className="h-4 w-4 shrink-0 text-primary" aria-hidden="true" />
                      <span>Jaipur, Rajasthan</span>
                    </p>
                    <p className="flex items-center gap-2.5">
                      <Phone className="h-4 w-4 shrink-0 text-primary" aria-hidden="true" />
                      <a
                        href={`tel:${CONTACT_PHONE}`}
                        className="font-medium text-foreground transition-colors hover:text-primary"
                      >
                        Phone: 9660389898
                      </a>
                    </p>
                  </div>
                  <p className="mt-5 border-t border-white/10 pt-5 text-[13.5px] leading-[1.7] text-muted-foreground">
                    Discuss your home, share your requirements and understand
                    the design scope before starting your 2 BHK interior
                    project.
                  </p>
                </div>
              </div>
            </Reveal>

            {/* Other Configurations & Rooms Switcher */}
            <div className="mt-12 border-t border-white/10 pt-10">
              <div className="flex flex-wrap items-center justify-between gap-4">
                <p className="eyebrow text-primary">
                  Compare other configurations &amp; rooms
                </p>
                <a
                  href="/portfolio/"
                  onClick={(event) => {
                    event.preventDefault();
                    onNavigate('portfolio');
                  }}
                  className="text-[13px] font-medium text-primary transition-colors hover:text-foreground"
                >
                  View completed portfolio →
                </a>
              </div>
              <div className="mt-5 flex flex-wrap gap-2.5">
                {FOOTER_SERVICE_LINKS.map((link) => {
                  const active = link.page === '2bhk';
                  return (
                    <a
                      key={link.page}
                      href={link.href}
                      onClick={(event) => {
                        event.preventDefault();
                        onNavigate(link.page);
                      }}
                      className={`rounded-full px-5 py-2.5 text-[13px] font-medium transition-colors ${
                        active
                          ? 'bg-primary text-primary-foreground'
                          : 'bg-white/10 text-foreground hover:bg-primary hover:text-primary-foreground'
                      }`}
                    >
                      {link.label}
                    </a>
                  );
                })}
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* Mobile Sticky Bottom Bar */}
      <div className="fixed inset-x-0 bottom-0 z-40 flex items-center justify-between border-t border-white/15 bg-deep/95 px-4 py-3 backdrop-blur-md md:hidden">
        <div>
          <p className="text-[12px] font-semibold text-foreground">
            2 BHK Interiors
          </p>
          <p className="text-[11px] text-muted-foreground">Jaipur, Rajasthan</p>
        </div>
        <a
          href="/contact/"
          onClick={(event) => {
            event.preventDefault();
            onNavigate('contact');
          }}
          className="inline-flex h-[40px] items-center gap-1.5 rounded-full bg-primary px-5 text-[12.5px] font-medium text-primary-foreground"
        >
          <span>Discuss Design</span>
          <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
        </a>
      </div>
    </div>
  );
}
