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

const PRE_PLANNING_ITEMS = [
  {
    number: '01',
    title: 'Carpet Area and Room Dimensions',
    body: 'Measure the usable space inside each room—including doors, windows, beams, columns and electrical boards—before choosing furniture sizes or storage depth.',
  },
  {
    number: '02',
    title: 'Who Will Use Each Room',
    body: 'Clarify whether the second bedroom will serve children, parents, guests, a home office or a combination so the layout fits daily routines.',
  },
  {
    number: '03',
    title: 'Storage Needs Across the Flat',
    body: 'List what needs to be stored—clothing, suitcases, pantry items, appliances, books and footwear—so storage is built into the right walls without crowding rooms.',
  },
  {
    number: '04',
    title: 'Existing Services and Structural Limits',
    body: 'Check plumbing lines, kitchen exhaust points, AC locations, balconies and load-bearing walls early so the proposed design stays practical to execute.',
  },
  {
    number: '05',
    title: 'Overall Budget and Design Priorities',
    body: 'Separate essential work such as kitchen, wardrobes and lighting from decorative elements so your spending stays aligned with what matters most.',
  },
] as const;

const ROOM_SECTIONS: {
  id: string;
  number: string;
  title: string;
  intro: string;
  bulletsLead?: string;
  bullets?: readonly { lead?: string; text: string }[];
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
    title: '1. Living Room',
    intro:
      'The living room sets the tone for your 2 BHK flat and handles both everyday family time and hosting guests. Its layout should balance seating comfort with clear movement paths.',
    bulletsLead: 'Key planning details for a 2 BHK living room:',
    bullets: [
      {
        lead: 'Seating layout:',
        text: 'Select a sofa size that fits the wall length without blocking doors, balconies or walkways.',
      },
      {
        lead: 'TV and media wall:',
        text: 'Plan hidden cable management, closed base storage and balanced wall panelling rather than oversized clutter.',
      },
      {
        lead: 'Feature wall and finishes:',
        text: 'Use subtle textures, paint tones or vertical trims that complement natural daylight and furniture.',
      },
      {
        lead: 'Curtains and window treatment:',
        text: 'Pair daytime sheer curtains with heavier drapes where glare or privacy needs to be managed.',
      },
      {
        lead: 'Circulation flow:',
        text: 'Keep clean walking space between the main entrance, seating zone, dining area and bedroom doors.',
      },
    ],
    closing:
      'In compact flats, choosing well-proportioned furniture creates a far more open feel than adding extra decorative layers.',
    image: IMAGES.homeHeroMain,
    imageAlt: 'Illustrative living room interior showing sofa layout, warm lighting and open circulation',
  },
  {
    id: 'master-bedroom',
    number: '02',
    title: '2. Master Bedroom',
    intro:
      'The master bedroom should feel calm while comfortably holding daily storage. Planning the bed, wardrobe and walking clearance together keeps the room easy to use.',
    bulletsLead: 'Important elements to plan:',
    bullets: [
      { text: 'Bed position, headboard proportion and bedside table space.' },
      { text: 'Full-height wardrobe placement with swing or sliding doors based on room width.' },
      { text: 'Dressing mirror or compact vanity positioned away from crowded walkways.' },
      { text: 'Layered lighting for reading, wardrobe access and relaxed evening use.' },
      { text: 'Coordinated upholstery, wall colours and curtains for a restful palette.' },
    ],
    closing:
      'Good bedroom design maximises usable storage without making the room feel boxed in.',
    image: IMAGES.homeBedroom,
    imageAlt: 'Illustrative master bedroom interior design with headboard wall, wardrobe and bedside lighting',
    linkPage: 'bedroom',
    linkHref: '/bedroom-interior-design/',
    linkLabel: 'Explore Bedroom Interior Design',
  },
  {
    id: 'second-bedroom',
    number: '03',
    title: '3. Second Bedroom',
    intro:
      'In most 2 BHK homes, the second bedroom needs to work harder—serving as a kids’ room, guest bedroom, study room or multipurpose family space.',
    bulletsLead: 'Practical options to consider:',
    bullets: [
      { text: 'Appropriately scaled bed, sofa-cum-bed or bunk layout depending on daily use.' },
      { text: 'Dedicated study desk or work-from-home corner with task lighting and plug points.' },
      { text: 'Compact wardrobe and overhead loft storage for seasonal items.' },
      { text: 'Flexible floor area so children or guests can move comfortably.' },
      { text: 'Adaptable colours that stay useful as family needs change.' },
    ],
    closing:
      'Deciding the primary function first prevents buying oversized furniture that limits how the room can be used later.',
    image: IMAGES.serviceInterior,
    imageAlt: 'Illustrative second bedroom setup combining compact sleeping and practical wall storage',
  },
  {
    id: 'modular-kitchen',
    number: '04',
    title: '4. 2 BHK Modular Kitchen Design',
    intro:
      'Whether your 2 BHK kitchen is L-shaped, parallel, straight or U-shaped, its efficiency depends on smart zoning, durable materials and organised cabinet storage.',
    bulletsLead: 'A functional modular kitchen plan covers:',
    bullets: [
      { text: 'Clear separation of cooking, preparation, washing and refrigerator zones.' },
      { text: 'Deep drawers, tall pantry units and corner accessories tailored to Indian cooking.' },
      { text: 'Dedicated placement for chimney, hob, microwave, RO and small appliances.' },
      { text: 'Easy-to-clean countertop and backsplash finishes suited to daily use.' },
      { text: 'Under-cabinet task lighting and proper ventilation planning.' },
    ],
    closing:
      'Cabinet layouts and hardware are planned from exact wall measurements so nothing collides with doors or windows.',
    image: IMAGES.homeKitchen,
    imageAlt: 'Illustrative 2 BHK modular kitchen layout with upper cabinets, drawers and task lighting',
    linkPage: 'kitchen',
    linkHref: '/kitchen-interior-design/',
    linkLabel: 'Explore Modular Kitchen Design',
  },
  {
    id: 'dining-entrance',
    number: '05',
    title: '5. Dining Area and Entrance Design',
    intro:
      'In many 2 BHK apartments, the foyer and dining corner connect directly to the living room and kitchen. Treating these zones as part of the main layout creates visual harmony.',
    bulletsLead: 'Thoughtful touches include:',
    bullets: [
      { text: 'A slim shoe cabinet or console unit near the main door with concealed storage.' },
      { text: 'A four-seater or compact extendable dining table sized to maintain clear passage.' },
      { text: 'A crockery unit or sideboard placed along an unused wall instead of projecting into walkways.' },
      { text: 'Defined pendant or warm accent lighting to frame the dining space naturally.' },
    ],
    closing:
      'Even a modest entrance and dining wall can feel purposeful when kept uncluttered and aligned with surrounding finishes.',
    image: IMAGES.afterRoomJaipur,
    imageAlt: 'Illustrative connected living and dining interior with clean sightlines and furniture spacing',
  },
  {
    id: 'false-ceiling-lighting',
    number: '06',
    title: '6. False Ceiling and Lighting Design',
    intro:
      'Lighting shapes how spacious, calm and functional a 2 BHK flat feels after sunset. A restrained false ceiling plan keeps room height comfortable while organizing wiring and fixtures.',
    bulletsLead: 'Key lighting considerations:',
    bullets: [
      { text: 'Simple peripheral or recessed gypsum ceiling details that preserve ceiling height.' },
      { text: 'Balanced mix of ambient ceiling lights, focused task lights and soft warm accents.' },
      { text: 'Separate switching zones for TV viewing, dining, kitchen prep and bedtime reading.' },
      { text: 'Coordinated ceiling fan clearance, AC vents and curtain pelmet recesses.' },
    ],
    closing:
      'Good lighting planning avoids harsh glare and eliminates unnecessary dark corners without overloading the ceiling.',
    image: IMAGES.bedroom,
    imageAlt: 'Illustrative residential ceiling and warm layered lighting layout inside a bedroom',
  },
];

const SMALL_FLAT_IDEAS = [
  {
    number: '01',
    title: 'Plan Furniture Before Buying It',
    body: 'Check exact dimensions on paper first. Choosing a correctly scaled sofa, dining table and bed prevents rooms from feeling cramped.',
  },
  {
    number: '02',
    title: 'Use the Walls More Effectively',
    body: 'Full-height cabinets, wall-mounted TV units, floating shelves and study ledges shift storage vertically and free up valuable floor area.',
  },
  {
    number: '03',
    title: 'Consider Sliding Wardrobes',
    body: 'Sliding doors save the front clearance required by hinged shutters—especially helpful in tight bedrooms beside beds or dressing tables.',
  },
  {
    number: '04',
    title: 'Choose Multi-Purpose Furniture Where Needed',
    body: 'Hydraulic storage beds, extendable dining tables or sofa-cum-beds add daily practicality without crowding compact rooms.',
  },
  {
    number: '05',
    title: 'Avoid Unnecessary Partitions',
    body: 'Solid walls and heavy dividers block daylight and airflow. Open layouts or light slatted screens define zones while keeping the flat airy.',
  },
  {
    number: '06',
    title: 'Maintain Visual Consistency',
    body: 'Repeating coordinated wall shades, laminates and metal finishes across connected rooms makes a 2 BHK apartment look larger and calmer.',
  },
  {
    number: '07',
    title: 'Plan Every Storage Unit in Advance',
    body: 'Mapping closets, lofts, utility storage and crockery units early avoids mismatched freestanding cabinets being added later.',
  },
] as const;

const BUDGET_TIERS = [
  {
    tier: 'Basic',
    range: '₹3–5 lakh',
    scope: 'Essential kitchen cabinets, basic wardrobes, simple finishes, minimal ceiling and standard lighting.',
    note: 'General market reference',
  },
  {
    tier: 'Mid-range',
    range: '₹5–9 lakh',
    scope: 'Modular kitchen with better hardware, full-height wardrobes, TV and foyer units, false ceiling and balanced finishes.',
    note: 'General market reference',
  },
  {
    tier: 'Premium',
    range: '₹10 lakh and above',
    scope: 'Custom joinery, veneers or acrylic/PU finishes, layered lighting, bespoke furniture and extensive room detailing.',
    note: 'General market reference',
  },
] as const;

const BUDGET_FACTORS = [
  'Total carpet area and how many rooms are included in the scope.',
  'Material choices such as laminate, acrylic, membrane, veneer or PU finishes.',
  'Kitchen layout size, drawer mechanisms and internal hardware brands.',
  'Extent of false ceiling, electrical modification and decorative lighting work.',
  'Custom carpentry versus ready-made furniture pieces.',
  'Civil, painting, plumbing, flooring and soft-furnishing inclusions.',
] as const;

const QUOTATION_CHECKS = [
  'Exact room-by-room scope so nothing essential is missing.',
  'Core board material specified (e.g., plywood grade, HDHMR, MDF or particle board).',
  'Finish specifications including laminate thickness or surface type.',
  'Hardware and hinge brands mentioned clearly rather than vaguely.',
  'Dimensions and quantities listed for wardrobes, kitchen and storage units.',
  'Inclusions and exclusions for electrical, plumbing, civil work and appliances.',
  'Payment milestones, delivery timeline and warranty terms in writing.',
  'Separate clarity on design fees versus contractor execution costs.',
] as const;

const JAIPUR_CONSIDERATIONS = [
  'Managing harsh afternoon sunlight and heat gain with thoughtful curtain layering and window shading.',
  'Dust-friendly, easy-to-clean laminates, tiles and cabinet profiles suited to Jaipur weather.',
  'Maximising cross-ventilation and daylight flow across living, kitchen and bedroom zones.',
  'Durable material selection around balconies, utility areas and wet kitchen corners.',
  'Balancing cooler evening lighting tones with warm ambient lamps for comfortable interiors.',
  'Coordinating layout changes practically within typical Jaipur apartment columns and builder services.',
] as const;

const WHY_CINECORE = [
  {
    title: 'Layout-first planning:',
    body: 'We begin with how you move through the flat, where daylight falls and how much storage you actually need—before selecting decorative finishes.',
  },
  {
    title: 'Clear design scope:',
    body: 'Deliverables, rooms covered and the professional design fee are discussed and confirmed upfront before work starts.',
  },
  {
    title: 'Cohesive room-to-room thinking:',
    body: 'Your living room, dining corner, bedrooms and kitchen are planned together so colours, proportions and lighting feel connected.',
  },
  {
    title: 'Practical, easy-to-maintain choices:',
    body: 'We focus on realistic furniture dimensions, durable everyday finishes and clear working details suited to Jaipur homes.',
  },
  {
    title: 'Contractor-ready drawings:',
    body: 'Our final plans and drawings give your execution team clear guidance so you can compare quotations more accurately and reduce guesswork on site.',
  },
] as const;

const PROCESS_STEPS = [
  {
    number: '01',
    title: 'Step 1: Consultation and Requirements',
    body: 'Share your 2 BHK floor plan, room priorities, lifestyle needs, reference ideas and expected budget so we understand your project clearly.',
    Icon: MessageCircleMore,
  },
  {
    number: '02',
    title: 'Step 2: Site Review and Space Planning',
    body: 'We evaluate dimensions, doors, windows, columns and movement paths to develop practical room layouts and storage zoning.',
    Icon: Compass,
  },
  {
    number: '03',
    title: 'Step 3: Design Direction and Materials',
    body: 'We align colours, finishes, kitchen layout, wardrobe ideas, false ceiling concepts and lighting across the home.',
    Icon: LayoutDashboard,
  },
  {
    number: '04',
    title: 'Step 4: Review and Refinements',
    body: 'You review the proposed plans and share feedback. We adjust the agreed details before locking the final design.',
    Icon: FileCheck2,
  },
  {
    number: '05',
    title: 'Step 5: Final Drawings Handover',
    body: 'Once approved, you receive the final interior design drawings ready to share with your contractor for separate execution.',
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
                <p className="mt-5 max-w-[580px] text-[15px] leading-[1.8] text-muted-foreground">
                  A well-designed 2 BHK home is not just about attractive
                  furniture, colours or decorative walls. It is about making
                  every room comfortable, functional and suited to the way you
                  live.
                </p>
                <p className="mt-4 max-w-[580px] text-[15px] leading-[1.8] text-muted-foreground">
                  Whether you are moving into a new apartment or renovating your
                  existing flat, the right interior planning can help you use
                  available space more effectively.
                </p>
                <p className="mt-4 max-w-[580px] text-[15px] leading-[1.8] text-muted-foreground">
                  At{' '}
                  <strong className="font-semibold text-foreground">
                    Cinecore Interior Design
                  </strong>
                  , we plan 2 BHK home interiors around your floor plan,
                  lifestyle, storage requirements, design preferences and
                  budget. From living room layouts and{' '}
                  <a
                    href="/kitchen-interior-design/"
                    onClick={(event) => {
                      event.preventDefault();
                      onNavigate('kitchen');
                    }}
                    className="font-medium text-primary underline decoration-primary/40 underline-offset-4 transition-colors hover:text-foreground"
                  >
                    modular kitchen design
                  </a>{' '}
                  to bedroom furniture, wardrobes, lighting and finishes, every
                  space is considered as part of the same home.
                </p>
                <p className="mt-4 max-w-[580px] text-[15px] leading-[1.8] text-muted-foreground">
                  Our focus is on interior design and drawings that help you
                  understand how your home can look and function before
                  execution begins.
                </p>
                <p className="mt-5 max-w-[580px] text-[15px] font-semibold leading-[1.7] text-foreground">
                  Planning a 2 BHK home in Jaipur?
                </p>
                <p className="mt-1 max-w-[580px] text-[15px] leading-[1.75] text-muted-foreground">
                  Share your floor plan and requirements with Cinecore to
                  discuss your interior design project.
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
                        .getElementById('budget-guide')
                        ?.scrollIntoView({ behavior: 'smooth' })
                    }
                    className="inline-flex h-12 items-center justify-center rounded-full border border-white/25 px-6 text-[13.5px] font-medium text-foreground transition-colors hover:border-white/50 hover:bg-white/10"
                  >
                    Budget &amp; Planning Guide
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
                      alt="Illustrative 2 BHK living room interior showing sofa seating, lighting and layout planning"
                      eager
                      priority="high"
                      sizes="(max-width: 767px) 58vw, 400px"
                      className="aspect-[4/4.5] w-full"
                    />
                  </div>
                  <div className="overflow-hidden rounded-[18px] bg-accent">
                    <SiteImage
                      src={IMAGES.homeHeroDetail}
                      alt="Illustrative compact apartment seating area with daylight and neutral finishes"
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
                    Interior design &amp; drawings by Cinecore · Execution handled separately by your contractor
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* 2. What Should You Plan Before Designing a 2 BHK Flat? */}
        <section className="border-t border-white/10 bg-[#172f52]">
          <div className="section-space mx-auto max-w-[1240px] px-5 md:px-8 xl:px-0">
            <Reveal>
              <div className="grid items-start gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:gap-16">
                <div className="lg:sticky lg:top-24">
                  <div className="overflow-hidden rounded-[18px] bg-accent">
                    <SiteImage
                      src={IMAGES.studio}
                      alt="Illustrative interior space planning concept showing layout coordination and material samples"
                      className="aspect-[449/469] w-full"
                    />
                  </div>
                  <p className="mt-5 text-[14.5px] leading-[1.75] text-muted-foreground">
                    Exploring other home sizes? Compare our{' '}
                    <a
                      href="/1-bhk-interior-design/"
                      onClick={(event) => {
                        event.preventDefault();
                        onNavigate('1bhk');
                      }}
                      className="font-medium text-primary underline decoration-primary/40 underline-offset-4 transition-colors hover:text-foreground"
                    >
                      1 BHK interior design in Jaipur
                    </a>
                    ,{' '}
                    <a
                      href="/3-bhk-interior-design/"
                      onClick={(event) => {
                        event.preventDefault();
                        onNavigate('3bhk');
                      }}
                      className="font-medium text-primary underline decoration-primary/40 underline-offset-4 transition-colors hover:text-foreground"
                    >
                      3 BHK interior design in Jaipur
                    </a>{' '}
                    or all{' '}
                    <a
                      href="/services/"
                      onClick={(event) => {
                        event.preventDefault();
                        onNavigate('services');
                      }}
                      className="font-medium text-primary underline decoration-primary/40 underline-offset-4 transition-colors hover:text-foreground"
                    >
                      interior design services
                    </a>
                    .
                  </p>
                </div>

                <div>
                  <p className="eyebrow text-primary">Before You Start</p>
                  <h2 className="mt-4 font-display text-[30px] font-semibold leading-[1.14] tracking-[-0.02em] text-foreground md:text-[40px]">
                    What Should You Plan Before Designing a 2 BHK Flat?
                  </h2>
                  <p className="mt-5 text-[15px] leading-[1.8] text-muted-foreground">
                    Before choosing furniture, colours or materials, understand
                    how each part of your home will be used. A 2 BHK flat
                    generally includes a living and dining area, two bedrooms, a
                    kitchen and supporting spaces—but carpet area, columns,
                    doors and natural light shape what works best.
                  </p>

                  <ol className="mt-8 space-y-4">
                    {PRE_PLANNING_ITEMS.map((item) => (
                      <li
                        key={item.number}
                        className="flex gap-4 rounded-[16px] border border-white/10 bg-white/5 p-5"
                      >
                        <span className="font-display text-[14px] font-semibold tracking-[0.1em] text-primary">
                          {item.number}
                        </span>
                        <div>
                          <h3 className="font-display text-[17px] font-semibold leading-snug text-foreground">
                            {item.title}
                          </h3>
                          <p className="mt-1.5 text-[14px] leading-[1.7] text-muted-foreground">
                            {item.body}
                          </p>
                        </div>
                      </li>
                    ))}
                  </ol>
                </div>
              </div>
            </Reveal>
          </div>
        </section>

        {/* 3. Room-by-Room 2 BHK Interior Design */}
        <section id="room-by-room" className="border-t border-white/10 bg-secondary">
          <div className="section-space mx-auto max-w-[1240px] px-5 md:px-8 xl:px-0">
            <Reveal>
              <div className="max-w-[720px]">
                <p className="eyebrow text-primary">Room-by-Room Planning</p>
                <h2 className="mt-4 font-display text-[30px] font-semibold leading-[1.14] tracking-[-0.02em] text-foreground md:text-[42px]">
                  Room-by-Room 2 BHK Interior Design
                </h2>
                <p className="mt-4 text-[15px] leading-[1.8] text-muted-foreground">
                  Planning each zone alongside the rest of the flat creates
                  consistent finishes, balanced lighting and easier everyday
                  movement.
                </p>
              </div>
            </Reveal>

            <div className="mt-10 space-y-6 md:space-y-8">
              {ROOM_SECTIONS.map((room, index) => (
                <Reveal key={room.id} delay={index * 0.03}>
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
                                key={item.text}
                                className="flex items-start gap-2.5 text-[14px] leading-[1.65] text-muted-foreground"
                              >
                                <span className="mt-1 flex h-4 w-4 shrink-0 items-center justify-center rounded-full bg-primary/20 text-primary">
                                  <Check className="h-3 w-3" aria-hidden="true" />
                                </span>
                                <span>
                                  {item.lead ? (
                                    <strong className="font-semibold text-foreground">
                                      {item.lead}{' '}
                                    </strong>
                                  ) : null}
                                  {item.text}
                                </span>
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

        {/* 4. Small 2 BHK Interior Design Ideas That Actually Save Space */}
        <section className="border-t border-white/10 bg-[#172f52]">
          <div className="section-space mx-auto max-w-[1240px] px-5 md:px-8 xl:px-0">
            <Reveal>
              <div className="max-w-[760px]">
                <p className="eyebrow text-primary">Space-Saving Ideas</p>
                <h2 className="mt-4 font-display text-[30px] font-semibold leading-[1.14] tracking-[-0.02em] text-foreground md:text-[42px]">
                  Small 2 BHK Interior Design Ideas That Actually Save Space
                </h2>
                <p className="mt-4 text-[15px] leading-[1.8] text-muted-foreground">
                  Compact apartments benefit most from smart layout choices
                  rather than squeezing in extra furniture. These seven
                  practical decisions help make everyday living smoother:
                </p>
              </div>

              <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
                {SMALL_FLAT_IDEAS.map((idea, index) => (
                  <article
                    key={idea.number}
                    className={`flex h-full flex-col rounded-[18px] border border-white/10 bg-white/5 p-6 md:p-7 ${
                      index === SMALL_FLAT_IDEAS.length - 1
                        ? 'sm:col-span-2 lg:col-span-3 lg:flex-row lg:items-center lg:gap-8'
                        : ''
                    }`}
                  >
                    <span className="font-display text-[13px] font-semibold tracking-[0.14em] text-primary">
                      {idea.number}
                    </span>
                    <div className={index === SMALL_FLAT_IDEAS.length - 1 ? 'mt-3 lg:mt-0' : 'mt-3'}>
                      <h3 className="font-display text-[19px] font-semibold leading-snug text-foreground">
                        {idea.title}
                      </h3>
                      <p className="mt-2.5 max-w-[780px] text-[14px] leading-[1.75] text-muted-foreground">
                        {idea.body}
                      </p>
                    </div>
                  </article>
                ))}
              </div>
            </Reveal>
          </div>
        </section>

        {/* 5. 2 BHK Interior Design Cost in Jaipur */}
        <section id="budget-guide" className="border-t border-white/10 bg-secondary">
          <div className="section-space mx-auto max-w-[1140px] px-5 md:px-8 xl:px-0">
            <Reveal>
              <div className="max-w-[780px]">
                <p className="eyebrow text-primary">Budget &amp; Planning</p>
                <h2 className="mt-4 font-display text-[30px] font-semibold leading-[1.14] tracking-[-0.02em] text-foreground md:text-[42px]">
                  2 BHK Interior Design Cost in Jaipur
                </h2>
                <p className="mt-4 text-[15px] leading-[1.8] text-muted-foreground">
                  The overall spend on a 2 BHK flat depends on how much work is
                  executed on site, the materials chosen and the level of finish
                  required. The table below outlines general market planning
                  ranges for execution in Jaipur so you can benchmark early
                  discussions.
                </p>
              </div>

              <div className="mt-8 overflow-hidden rounded-[20px] border border-white/15 bg-white/5">
                <div className="overflow-x-auto">
                  <table className="w-full min-w-[580px] border-collapse text-left">
                    <thead>
                      <tr className="border-b border-white/15 bg-deep/70">
                        <th className="px-6 py-4 font-display text-[13px] font-semibold uppercase tracking-[0.08em] text-primary">
                          Category
                        </th>
                        <th className="px-6 py-4 font-display text-[13px] font-semibold uppercase tracking-[0.08em] text-primary">
                          Indicative Budget Range
                        </th>
                        <th className="px-6 py-4 font-display text-[13px] font-semibold uppercase tracking-[0.08em] text-primary">
                          Typical Scope Reference
                        </th>
                      </tr>
                    </thead>
                    <tbody>
                      {BUDGET_TIERS.map((row) => (
                        <tr
                          key={row.tier}
                          className="border-b border-white/10 last:border-b-0"
                        >
                          <td className="px-6 py-5 align-top font-display text-[17px] font-semibold text-foreground">
                            {row.tier}
                          </td>
                          <td className="px-6 py-5 align-top font-display text-[17px] font-semibold text-primary">
                            {row.range}
                          </td>
                          <td className="px-6 py-5 align-top text-[14px] leading-[1.7] text-muted-foreground">
                            {row.scope}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
                <div className="border-t border-white/10 bg-primary/10 px-6 py-4">
                  <p className="text-[13px] leading-[1.65] text-foreground/95">
                    <strong className="font-semibold">Important note:</strong>{' '}
                    These ranges are general market planning references for
                    contractor execution,{' '}
                    <strong className="font-semibold">
                      not Cinecore quotations
                    </strong>
                    . Actual execution costs vary by site condition, brand
                    selection, dimensions and contractor rates.
                  </p>
                </div>
              </div>

              <div className="mt-10 grid gap-6 lg:grid-cols-2">
                <div className="rounded-[20px] border border-white/10 bg-white/5 p-6 md:p-8">
                  <h3 className="font-display text-[22px] font-semibold leading-snug text-foreground">
                    What Affects Your 2 BHK Interior Budget?
                  </h3>
                  <ul className="mt-5 space-y-3">
                    {BUDGET_FACTORS.map((factor) => (
                      <li
                        key={factor}
                        className="flex items-start gap-2.5 text-[14px] leading-[1.7] text-muted-foreground"
                      >
                        <span className="mt-1 flex h-4 w-4 shrink-0 items-center justify-center rounded-full bg-primary/20 text-primary">
                          <Check className="h-3 w-3" aria-hidden="true" />
                        </span>
                        <span>{factor}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="rounded-[20px] border border-white/10 bg-white/5 p-6 md:p-8">
                  <h3 className="font-display text-[22px] font-semibold leading-snug text-foreground">
                    How to Compare Two Interior Quotations
                  </h3>
                  <p className="mt-3 text-[14px] leading-[1.7] text-muted-foreground">
                    Two quotes with different totals often assume very different
                    materials or scope. Check these eight points side by side:
                  </p>
                  <ul className="mt-4 space-y-2.5">
                    {QUOTATION_CHECKS.map((check) => (
                      <li
                        key={check}
                        className="flex items-start gap-2.5 text-[14px] leading-[1.65] text-muted-foreground"
                      >
                        <span className="mt-1 flex h-4 w-4 shrink-0 items-center justify-center rounded-full bg-primary/20 text-primary">
                          <Check className="h-3 w-3" aria-hidden="true" />
                        </span>
                        <span>{check}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              <div className="mt-8 rounded-[20px] border border-primary/35 bg-white/5 p-7 md:p-9">
                <div className="flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
                  <div className="max-w-[700px]">
                    <h3 className="font-display text-[22px] font-semibold leading-snug text-foreground">
                      How Does Cinecore Charge for 2 BHK Interior Design?
                    </h3>
                    <p className="mt-3 text-[14.5px] leading-[1.8] text-muted-foreground">
                      Cinecore charges a professional design fee based on your
                      2 BHK property size, number of rooms, drawing detail and
                      agreed scope of work. The exact fee is discussed and
                      confirmed before work starts. Material purchases,
                      carpentry, furniture and on-site execution are handled
                      separately with your contractor.
                    </p>
                  </div>
                  <a
                    href="/contact/"
                    onClick={(event) => {
                      event.preventDefault();
                      onNavigate('contact');
                    }}
                    className="inline-flex h-12 shrink-0 items-center justify-center gap-2 rounded-full bg-primary px-7 text-[13.5px] font-medium text-primary-foreground transition-colors hover:bg-deep"
                  >
                    <span>Discuss Your 2 BHK Design Requirements</span>
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </a>
                </div>
              </div>
            </Reveal>
          </div>
        </section>

        {/* 6. Interior Design for 2 BHK Homes in Jaipur */}
        <section className="border-t border-white/10 bg-[#172f52]">
          <div className="section-space mx-auto max-w-[1240px] px-5 md:px-8 xl:px-0">
            <Reveal>
              <div className="grid items-center gap-10 lg:grid-cols-[1fr_0.95fr] lg:gap-16">
                <div>
                  <p className="eyebrow text-primary">Local Context</p>
                  <h2 className="mt-4 font-display text-[30px] font-semibold leading-[1.14] tracking-[-0.02em] text-foreground md:text-[42px]">
                    Interior Design for 2 BHK Homes in Jaipur
                  </h2>
                  <p className="mt-5 text-[15px] leading-[1.8] text-muted-foreground">
                    Designing a 2 BHK flat in Jaipur means planning for real
                    climate conditions, natural light intensity and how Indian
                    households use each room day to day.
                  </p>
                  <ul className="mt-6 space-y-3">
                    {JAIPUR_CONSIDERATIONS.map((point) => (
                      <li
                        key={point}
                        className="flex items-start gap-3 text-[14.5px] leading-[1.7] text-foreground"
                      >
                        <span className="mt-1 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-primary/20 text-primary">
                          <Check className="h-3.5 w-3.5" aria-hidden="true" />
                        </span>
                        <span>{point}</span>
                      </li>
                    ))}
                  </ul>
                  <p className="mt-6 text-[15px] font-medium leading-[1.8] text-foreground">
                    Rather than forcing a generic template onto your flat, every
                    plan starts with your site conditions and family routine.
                  </p>
                </div>

                <div className="overflow-hidden rounded-[18px] bg-accent">
                  <SiteImage
                    src={IMAGES.processWide}
                    alt="Illustrative sunlit apartment interior designed around natural ventilation and practical finishes"
                    className="aspect-[4/3.2] w-full"
                  />
                </div>
              </div>
            </Reveal>
          </div>
        </section>

        {/* 7. Why Plan Your 2 BHK Interiors with Cinecore? */}
        <section className="border-t border-white/10 bg-secondary">
          <div className="section-space mx-auto max-w-[1240px] px-5 md:px-8 xl:px-0">
            <Reveal>
              <div className="max-w-[740px]">
                <p className="eyebrow text-primary">Why Cinecore</p>
                <h2 className="mt-4 font-display text-[30px] font-semibold leading-[1.14] tracking-[-0.02em] text-foreground md:text-[42px]">
                  Why Plan Your 2 BHK Interiors with Cinecore?
                </h2>
              </div>

              <div className="mt-10 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
                {WHY_CINECORE.map((item, idx) => (
                  <article
                    key={item.title}
                    className={`rounded-[18px] border border-white/10 bg-white/5 p-6 md:p-7 ${
                      idx === WHY_CINECORE.length - 1 ? 'md:col-span-2 lg:col-span-2' : ''
                    }`}
                  >
                    <div className="flex items-start gap-3.5">
                      <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-primary/20 text-primary">
                        <Check className="h-3.5 w-3.5" aria-hidden="true" />
                      </span>
                      <p className="text-[14.5px] leading-[1.75] text-muted-foreground">
                        <strong className="font-semibold text-foreground">
                          {item.title}{' '}
                        </strong>
                        {item.body}
                      </p>
                    </div>
                  </article>
                ))}
              </div>
            </Reveal>
          </div>
        </section>

        {/* 8. Our 2 BHK Interior Design Process */}
        <section className="border-t border-white/10 bg-[#172f52]">
          <div className="section-space mx-auto max-w-[1240px] px-5 md:px-8 xl:px-0">
            <Reveal>
              <div className="max-w-[700px]">
                <p className="eyebrow text-primary">How It Works</p>
                <h2 className="mt-4 font-display text-[30px] font-semibold leading-[1.14] tracking-[-0.02em] text-foreground md:text-[42px]">
                  Our 2 BHK Interior Design Process
                </h2>
                <p className="mt-4 text-[15px] leading-[1.8] text-muted-foreground">
                  A structured five-step process keeps planning clear from your
                  first floor-plan discussion to final drawing handover.
                </p>
              </div>

              <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
                {PROCESS_STEPS.map(({ number, title, body, Icon }, idx) => (
                  <article
                    key={number}
                    className={`flex h-full flex-col rounded-[18px] border border-white/10 bg-white/5 p-6 md:p-7 ${
                      idx === PROCESS_STEPS.length - 1 ? 'sm:col-span-2 lg:col-span-2' : ''
                    }`}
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

        {/* 9. Plan Your 2 BHK Interior with Cinecore */}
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
                    Thoughtful 2 BHK interior design starts with your real floor
                    plan, storage needs and budget priorities. Whether you are
                    setting up a new flat or updating an existing apartment in
                    Jaipur, Cinecore can help turn your ideas into practical
                    plans and contractor-ready drawings.
                  </p>
                  <p className="mt-3 max-w-[600px] text-[15px] leading-[1.8] text-muted-foreground">
                    Visit our{' '}
                    <a
                      href="/contact/"
                      onClick={(event) => {
                        event.preventDefault();
                        onNavigate('contact');
                      }}
                      className="font-medium text-primary underline decoration-primary/40 underline-offset-4 transition-colors hover:text-foreground"
                    >
                      Contact Cinecore Interior Design
                    </a>{' '}
                    page to share your brief and discuss your project scope.
                  </p>
                  <a
                    href="/contact/"
                    onClick={(event) => {
                      event.preventDefault();
                      onNavigate('contact');
                    }}
                    className="mt-8 inline-flex h-12 items-center justify-center gap-2 rounded-full bg-primary px-7 text-[13.5px] font-medium text-primary-foreground transition-colors hover:bg-deep"
                  >
                    <span>Get in Touch for 2 BHK Interior Design</span>
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </a>
                </div>

                <div className="rounded-[18px] border border-white/10 bg-deep/70 p-6 md:p-8">
                  <p className="font-display text-[19px] font-semibold text-foreground">
                    Cinecore Interior Design
                  </p>
                  <div className="mt-4 space-y-2.5 text-[14.5px] text-muted-foreground">
                    <p className="flex items-center gap-2.5">
                      <MapPin className="h-4 w-4 shrink-0 text-primary" aria-hidden="true" />
                      <span>Location: Jaipur, Rajasthan</span>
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
                    Share your floor plan, discuss room priorities and confirm
                    the design scope before starting your 2 BHK interior
                    project.
                  </p>
                </div>
              </div>
            </Reveal>
          </div>
        </section>

        {/* 10. Frequently Asked Questions */}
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

            {/* Other Configurations & Rooms Switcher */}
            <div className="mt-14 border-t border-white/10 pt-10">
              <div className="flex flex-wrap items-center justify-between gap-4">
                <p className="eyebrow text-primary">
                  Compare other configurations &amp; rooms
                </p>
                <a
                  href="/services/"
                  onClick={(event) => {
                    event.preventDefault();
                    onNavigate('services');
                  }}
                  className="text-[13px] font-medium text-primary transition-colors hover:text-foreground"
                >
                  View all interior design services →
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
