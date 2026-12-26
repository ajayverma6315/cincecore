export type ServicePageId =
  | '1bhk'
  | '2bhk'
  | '3bhk'
  | '4bhk'
  | 'kitchen'
  | 'bathroom'
  | 'bedroom';

export type PageRoute =
  | 'home'
  | 'about'
  | 'services'
  | 'portfolio'
  | 'contact'
  | 'blog'
  | 'faq'
  | 'terms'
  | 'privacy'
  | 'disclaimer'
  | 'cookies'
  | 'thankyou'
  | 'notfound'
  | ServicePageId;

export const IMAGES = {
  homeHeroMain: '/images/homeHeroMain.webp',
  homeHeroDetail: '/images/homeHeroDetail.webp',
  homeKitchen: '/images/homeKitchen.webp',
  homeBathroom: '/images/homeBathroom.webp',
  homeBedroom: '/images/homeBedroom.webp',
  heroMain: '/images/heroMain.webp',
  heroDetail: '/images/heroDetail.webp',
  studio: '/images/studio.webp',
  casa: '/images/casa.webp',
  still: '/images/still.webp',
  architecture: '/images/architecture.webp',
  processWide: '/images/processWide.webp',
  processMaterial: '/images/processMaterial.webp',
  processDetail: '/images/processDetail.webp',
  serviceInterior: '/images/serviceInterior.webp',
  serviceArchitecture: '/images/serviceArchitecture.webp',
  serviceTurnkey: '/images/serviceTurnkey.webp',
  beforeRoom: '/images/beforeRoom.webp',
  afterRoom: '/images/afterRoom.webp',
  afterRoomJaipur: '/images/afterRoom-jaipur.webp',
  clientMayaTom: '/images/clientMayaTom.webp',
  clientKelly: '/images/clientKelly.webp',
  clientKerry: '/images/clientKerry.webp',
  contactBuilding: '/images/contactBuilding.webp',
  contactServicesRoom: '/images/contactServicesRoom.webp',
  bathroom: '/images/bathroom.webp',
  bathroom2: '/images/bathroom2.webp',
  bedroom: '/images/bedroom.webp',
} as const;

export const NAV_LINKS = [
  { label: 'Home', href: '/', page: 'home' as const },
  { label: 'About Us', href: '/about/', page: 'about' as const },
  { label: 'Services', href: '/services/', page: 'services' as const },
  { label: 'Portfolio', href: '/portfolio/', page: 'portfolio' as const },
  { label: 'Contact Us', href: '/contact/', page: 'contact' as const },
] as const;

export const FOOTER_SERVICE_LINKS: {
  label: string;
  href: string;
  page: ServicePageId;
}[] = [
  { label: '1 BHK Design', href: '/1-bhk-interior-design/', page: '1bhk' },
  { label: '2 BHK Design', href: '/2-bhk-interior-design/', page: '2bhk' },
  { label: '3 BHK Design', href: '/3-bhk-interior-design/', page: '3bhk' },
  { label: '4 BHK Design', href: '/4-bhk-interior-design/', page: '4bhk' },
  { label: 'Kitchen Design', href: '/kitchen-interior-design/', page: 'kitchen' },
  { label: 'Bathroom Design', href: '/bathroom-interior-design/', page: 'bathroom' },
  { label: 'Bedroom Design', href: '/bedroom-interior-design/', page: 'bedroom' },
];

export interface ServicePageContent {
  id: ServicePageId;
  category: 'home-type' | 'room';
  eyebrow: string;
  title: string;
  shortLabel: string;
  intro: string;
  mainImage: string;
  mainImageAlt: string;
  secondaryImage: string;
  secondaryImageAlt: string;
  highlights: {
    index: string;
    title: string;
    body: string;
    image?: string;
    imageAlt?: string;
  }[];
  specs: [string, string][];
  faqs?: { question: string; answer: string }[];
}

export const SERVICE_PAGES: Record<ServicePageId, ServicePageContent> = {
  '1bhk': {
    id: '1bhk',
    category: 'home-type',
    eyebrow: 'Residential Interiors',
    title: '1 BHK Interior Design',
    shortLabel: '1 BHK Homes',
    intro:
      'Smart, uncluttered layouts that make compact apartments feel airy, generous and effortless to live in every day.',
    mainImage: IMAGES.heroMain,
    mainImageAlt: 'Sunlit compact 1 BHK living room with linen curtains and sofa',
    secondaryImage: IMAGES.processDetail,
    secondaryImageAlt: 'Minimalist ceramic and surface styling detail',
    highlights: [
      {
        index: '01',
        title: 'Intelligent zoning',
        body: 'Clear separation between living, dining and work-from-home corners without closing off natural daylight.',
      },
      {
        index: '02',
        title: 'Built-in storage',
        body: 'Floor-to-ceiling wardrobes, concealed utility niches and dual-purpose joinery that keep floors clear.',
      },
      {
        index: '03',
        title: 'Light palette',
        body: 'Mineral wall tones, sheer textiles and warm timber accents chosen to expand the sense of depth.',
      },
    ],
    specs: [
      ['Typical floor area', '450 – 700 sq ft'],
      ['Design & handover timeline', '6 – 8 weeks'],
      ['Scope', 'Space planning, modular joinery, lighting, soft furnishings'],
    ],
  },
  '2bhk': {
    id: '2bhk',
    category: 'home-type',
    eyebrow: 'Residential Interiors',
    title: '2 BHK Interior Design',
    shortLabel: '2 BHK Homes',
    intro:
      'Balanced, liveable homes designed for young families, couples and show apartments — pairing everyday storage with calm materials.',
    mainImage: IMAGES.casa,
    mainImageAlt: 'Warm 2 BHK open living and dining apartment interior',
    secondaryImage: IMAGES.serviceInterior,
    secondaryImageAlt: 'Reading corner with armchair and side table',
    highlights: [
      {
        index: '01',
        title: 'Flowing living & dining',
        body: 'Coordinated seating, dining and TV console proportions that keep circulation smooth throughout the home.',
      },
      {
        index: '02',
        title: 'Two distinct bedrooms',
        body: 'A restful primary suite paired with a flexible guest bedroom or dedicated home study.',
      },
      {
        index: '03',
        title: 'Ready-to-live finish',
        body: 'Complete lighting layers, curtains, hardware and custom cabinetry delivered in one cohesive scheme.',
      },
    ],
    specs: [
      ['Typical floor area', '800 – 1,200 sq ft'],
      ['Design & handover timeline', '8 – 12 weeks'],
      ['Scope', 'Full home concept, kitchen & wardrobes, lighting, styling'],
    ],
  },
  '3bhk': {
    id: '3bhk',
    category: 'home-type',
    eyebrow: 'Residential Interiors',
    title: '3 BHK Interior Design',
    shortLabel: '3 BHK Homes',
    intro:
      'Considered family residences where shared entertaining zones and private bedroom suites carry one quiet architectural thread.',
    mainImage: IMAGES.processWide,
    mainImageAlt: 'Spacious 3 BHK open-plan living and dining interior',
    secondaryImage: IMAGES.heroDetail,
    secondaryImageAlt: 'Marble kitchen island and pale oak cabinetry',
    highlights: [
      {
        index: '01',
        title: 'Entertaining & quiet zones',
        body: 'Generous dining and lounge layouts balanced with acoustic separation for bedrooms and study spaces.',
      },
      {
        index: '02',
        title: 'Bespoke millwork',
        body: 'Custom wardrobes, dresser units, kitchen islands and hallway storage tailored to each room.',
      },
      {
        index: '03',
        title: 'Curated materiality',
        body: 'Natural stone countertops, brushed brass hardware and tactile upholstery built for long-term daily wear.',
      },
    ],
    specs: [
      ['Typical floor area', '1,300 – 1,900 sq ft'],
      ['Design & handover timeline', '10 – 14 weeks'],
      ['Scope', 'Architecture coordination, custom joinery, FF&E, handover'],
    ],
  },
  '4bhk': {
    id: '4bhk',
    category: 'home-type',
    eyebrow: 'Residential Interiors',
    title: '4 BHK Interior Design',
    shortLabel: '4 BHK & Penthouses',
    intro:
      'Expansive residences and penthouses shaped from architectural plan to final art placement — tailored for multi-generational living and hospitality.',
    mainImage: IMAGES.afterRoom,
    mainImageAlt: 'Luxury 4 BHK living room with timber paneling and open kitchen',
    secondaryImage: IMAGES.serviceArchitecture,
    secondaryImageAlt: 'Double-height residential staircase and entrance',
    highlights: [
      {
        index: '01',
        title: 'Architectural presence',
        body: 'Feature staircases, panelled foyers and long sightlines resolved alongside your structural and lighting plans.',
      },
      {
        index: '02',
        title: 'Private suites & lounges',
        body: 'Four individual bedroom suites, walk-in dressing rooms and secondary family lounges with distinct character.',
      },
      {
        index: '03',
        title: 'Turnkey execution',
        body: 'End-to-end site supervision, procurement, art curation and white-glove installation before move-in.',
      },
    ],
    specs: [
      ['Typical floor area', '2,200 – 3,800+ sq ft'],
      ['Design & handover timeline', '14 – 20 weeks'],
      ['Scope', 'Full interior architecture, bespoke furniture, turnkey delivery'],
    ],
  },
  kitchen: {
    id: 'kitchen',
    category: 'room',
    eyebrow: 'Specialist Spaces',
    title: 'Modular Kitchen Design in Jaipur: Layouts, Materials, Vastu & Cost Guide',
    shortLabel: 'Kitchen Design',
    intro:
      'Planning a modular kitchen involves far more than just picking cabinet colours and glossy finishes. Whether you live in a compact 2BHK apartment in Jagatpura or Mansarovar or an independent villa in Vaishali Nagar or C-Scheme, the right kitchen design depends on your floor dimensions, Indian cooking habits, storage needs and Jaipur’s climate.',
    mainImage: IMAGES.serviceTurnkey,
    mainImageAlt: 'Modern kitchen with marble island and warm timber joinery',
    secondaryImage: IMAGES.processMaterial,
    secondaryImageAlt: 'Kitchen bar seating and marble countertop detail',
    highlights: [
      {
        index: '01',
        title: 'L-Shaped Kitchen',
        body: 'An L-shaped kitchen uses two adjoining walls for cabinets and countertops. It is the most popular layout for 2BHK and 3BHK apartments in Jaipur, keeping the cooking zone organised while leaving the central floor area open for easy movement.',
        image: '/images/kitchen-l-shaped.webp',
        imageAlt: 'L-shaped modular kitchen in a Jaipur apartment with sage green and warm oak cabinets',
      },
      {
        index: '02',
        title: 'Parallel (Galley) Kitchen',
        body: 'A parallel kitchen features two opposite countertops facing each other. It works exceptionally well in narrow rectangular builder flats, allowing you to separate the wet zone (sink and dishwasher) from the dry cooking zone (hob and prep area).',
        image: '/images/kitchen-parallel.webp',
        imageAlt: 'Parallel galley modular kitchen with two opposite countertops separating wet and dry zones',
      },
      {
        index: '03',
        title: 'U-Shaped Kitchen',
        body: 'Using three connected walls, a U-shaped layout offers maximum countertop space and storage capacity. It is best suited for spacious kitchens (at least 9–10 feet wide) where two people can work comfortably without bumping into each other.',
        image: '/images/kitchen-u-shaped.webp',
        imageAlt: 'Spacious U-shaped modular kitchen with three connected walls of taupe and wood cabinets',
      },
      {
        index: '04',
        title: 'Island Kitchen',
        body: 'An island kitchen adds a freestanding counter in the centre for extra prep space, a breakfast counter, or additional storage. It requires generous floor clearance (at least 3.5 to 4 feet around all sides) and works best in large open-plan villas and penthouses.',
        image: '/images/kitchen-island.webp',
        imageAlt: 'Luxury island modular kitchen in an open-plan Jaipur villa with marble island and stools',
      },
      {
        index: '05',
        title: 'Straight (Single-Wall) Kitchen',
        body: 'All cabinets, the sink, and the hob are aligned along a single wall. This is a smart, space-saving choice for studio apartments, compact flats, and secondary pantries.',
        image: '/images/kitchen-straight.webp',
        imageAlt: 'Compact straight single-wall modular kitchen with glossy white and teak cabinets',
      },
    ],
    specs: [
      ['Layouts covered', 'L-shaped, parallel, U-shaped & island layouts'],
      ['Design timeline', 'Confirmed in your written proposal'],
      ['Included in design', 'Layout, cabinet elevations, storage, appliance placement & finish choices'],
    ],
    faqs: [
      {
        question: 'How much does modular kitchen design in Jaipur cost?',
        answer: 'The fee depends on the rooms and design work you need. We confirm the scope and fee in your written proposal before you decide.'
      },
      {
        question: 'Can you help plan kitchen storage?',
        answer: 'Yes. We plan drawers, corner units and cabinet storage around your cookware, groceries and available space.',
      },
      {
        question: 'Do you install the kitchen?',
        answer: 'We provide the interior design and drawings. Your contractor handles the building and installation work.',
      },
    ],
  },
  bathroom: {
    id: 'bathroom',
    category: 'room',
    eyebrow: 'Specialist Spaces',
    title: 'Bathroom Interior Design in Jaipur',
    shortLabel: 'Bathroom Design',
    intro:
      'We plan bathroom interiors in Jaipur around your room size and daily routine. The design can cover wet and dry areas, vanity storage, fittings, lighting and easy-care finishes. We prepare drawings for your contractor.',
    mainImage: IMAGES.bathroom2,
    mainImageAlt: 'Minimalist bathroom with freestanding tub and vessel basin',
    secondaryImage: IMAGES.bathroom,
    secondaryImageAlt: 'Walk-in glass shower and double vanity bathroom',
    highlights: [
      {
        index: '01',
        title: 'Separate wet & dry areas',
        body: 'We plan the shower and vanity areas to suit the room and help keep everyday use practical.',
      },
      {
        index: '02',
        title: 'Useful vanity storage',
        body: 'Plan a mirror cabinet, under-sink storage or wall niche for the items you use each day.',
      },
      {
        index: '03',
        title: 'Tiles, fittings & lighting',
        body: 'Choose easy-care finishes, suitable fittings and lighting that works for your bathroom.',
      },
    ],
    specs: [
      ['Spaces covered', 'Ensuite, family bathrooms & powder rooms'],
      ['Design timeline', 'Confirmed in your written proposal'],
      ['Included in design', 'Layout, vanity storage, fittings, lighting & finish choices'],
    ],
    faqs: [
      {
        question: 'How much does bathroom interior design in Jaipur cost?',
        answer: 'The fee depends on the room and design work you need. We confirm the scope and fee in your written proposal before you decide.'
      },
      {
        question: 'What does bathroom interior design include?',
        answer: 'The agreed design can include a layout, wet and dry areas, vanity storage, fittings, lighting and finish choices.',
      },
      {
        question: 'Do you handle bathroom construction?',
        answer: 'We provide interior design and drawings. Your contractor carries out the building work.',
      },
    ],
  },
  bedroom: {
    id: 'bedroom',
    category: 'room',
    eyebrow: 'Specialist Spaces',
    title: 'Bedroom Interior Design in Jaipur',
    shortLabel: 'Bedroom Design',
    intro:
      'We plan bedroom interiors in Jaipur around how you rest, dress and use the room. The design can include furniture placement, bedroom wardrobe design, bedside lighting and finish choices. You receive drawings to share with your contractor.',
    mainImage: IMAGES.bedroom,
    mainImageAlt:
      'Neutral luxury bedroom with upholstered bed, fluted panelling and warm sconce lighting',
    secondaryImage: IMAGES.still,
    secondaryImageAlt: 'Sunlit bedroom window nook with crisp white linen bedding',
    highlights: [
      {
        index: '01',
        title: 'Bedroom wardrobe design',
        body: 'We plan shelves, drawers and hanging space around your clothes, bedding and room size.',
      },
      {
        index: '02',
        title: 'Lighting for rest & reading',
        body: 'We plan bedside lights and other lighting to suit how you use the room in the evening.',
      },
      {
        index: '03',
        title: 'Colours & finishes',
        body: 'Choose colours, materials and fabrics that work with your furniture and how you want the room to feel.',
      },
    ],
    specs: [
      ['Spaces covered', 'Main bedrooms, guest rooms & children’s rooms'],
      ['Design timeline', 'Confirmed in your written proposal'],
      ['Included in design', 'Furniture layout, wardrobe elevations, lighting & finish choices'],
    ],
    faqs: [
      {
        question: 'How much does bedroom interior design in Jaipur cost?',
        answer: 'The fee depends on the rooms and drawings you need. We confirm the scope and fee in your written proposal before you decide.'
      },
      {
        question: 'What does bedroom interior design include?',
        answer: 'The agreed design can include furniture placement, wardrobes, bedside lighting, colours and finish choices.',
      },
      {
        question: 'Who carries out the work?',
        answer: 'We prepare the design and drawings. Your contractor completes the building and installation work.',
      },
    ],
  },
};

export const HERO_STATS = [
  { value: '1–4', label: 'BHK homes' },
  { value: '3', label: 'Specialist room types' },
  { value: 'Full', label: 'Developer schemes' },
] as const;

export const STUDIO_ROWS: [string, string][] = [
  ['Residential & mixed-use', 'Apartments, townhomes, build-to-rent'],
  ['Developer partnerships', 'Concept through to handover'],
  ['Every property type', 'New build, retrofit, show homes'],
];

export const SERVICES: {
  index: string;
  pageId: ServicePageId;
  title: string;
  body: string;
  image: string;
  imageAlt: string;
}[] = [
  {
    index: '01',
    pageId: 'kitchen',
    title: 'Kitchen Interior Design',
    body: 'We design modular kitchens with practical layouts, cabinets, storage and work areas. Every element is planned according to your kitchen size and daily cooking needs.',
    image: IMAGES.homeKitchen,
    imageAlt: 'Bright modern kitchen in an Indian home with white cabinets and wood flooring',
  },
  {
    index: '02',
    pageId: 'bathroom',
    title: 'Bathroom Interior Design',
    body: 'We plan bathroom layouts with suitable fittings, vanity units, storage and lighting. The aim is to make the space practical, comfortable and easy to maintain.',
    image: IMAGES.homeBathroom,
    imageAlt: 'Contemporary Jaipur bathroom with marble walls, a vanity and glass shower',
  },
  {
    index: '03',
    pageId: 'bedroom',
    title: 'Bedroom Interior Design',
    body: 'We plan bedroom interiors with beds, wardrobes, storage and lighting. Furniture placement and room layout are considered to make the best use of available space.',
    image: IMAGES.homeBedroom,
    imageAlt: 'Modern Jaipur bedroom with an upholstered bed and a large window',
  },
];

export const PROJECTS = [
  {
    title: 'Living Room Design',
    meta: 'Indian home inspiration',
    image: IMAGES.homeHeroMain,
  },
  {
    title: 'Family Home Interior',
    meta: 'Indian home inspiration',
    image: IMAGES.homeHeroDetail,
  },
] as const;

export interface PortfolioCaseStudy {
  id: string;
  title: string;
  location: string;
  category: 'Full Homes' | 'Kitchen & Dining' | 'Bathrooms & Suites';
  typology: string;
  relatedService: ServicePageId;
  area: string;
  summary: string;
  image: string;
  alt: string;
}

export const PORTFOLIO_CASE_STUDIES: PortfolioCaseStudy[] = [
  {
    id: 'casa-sol',
    title: 'Casa Sol Residences',
    location: 'Lisbon',
    category: 'Full Homes',
    typology: '3 BHK Apartments · 12 Units',
    relatedService: '3bhk',
    area: '1,550 sq ft avg',
    summary:
      'Warm riverfront apartments pairing tall natural light, linen-draped living spaces and timeless oak joinery across twelve layouts.',
    image: IMAGES.casa,
    alt: 'Casa Sol sunlit living room with tan leather sofa and oak table',
  },
  {
    id: 'still-house',
    title: 'Still House Townhomes',
    location: 'Copenhagen',
    category: 'Full Homes',
    typology: '4 BHK Courtyard Homes · 6 Units',
    relatedService: '4bhk',
    area: '2,650 sq ft avg',
    summary:
      'Architectural timber-clad townhomes connecting serene indoor entertaining rooms with private garden terraces.',
    image: IMAGES.architecture,
    alt: 'Still House modern timber and glass residential courtyard',
  },
  {
    id: 'harbour-view-2bhk',
    title: 'Harbour View Show Flat',
    location: 'Porto',
    category: 'Full Homes',
    typology: '2 BHK Show Apartment',
    relatedService: '2bhk',
    area: '1,080 sq ft',
    summary:
      'Complete turnkey show residence designed to boost off-plan sales — balanced open living, custom dining millwork and calm neutrals.',
    image: IMAGES.processWide,
    alt: 'Open-plan 2 BHK living room with neutral sectional sofa',
  },
  {
    id: 'marina-compact-1bhk',
    title: 'Marina Studio Residence',
    location: 'London',
    category: 'Full Homes',
    typology: '1 BHK City Apartment',
    relatedService: '1bhk',
    area: '620 sq ft',
    summary:
      'Smart compact apartment layout with concealed storage walls, bright daylight flow and tailored study corner.',
    image: IMAGES.heroMain,
    alt: 'Compact sunlit 1 BHK apartment interior',
  },
  {
    id: 'nordic-marble-kitchen',
    title: 'Alameda Residence Kitchen',
    location: 'Madrid',
    category: 'Kitchen & Dining',
    typology: 'Custom Island Kitchen',
    relatedService: 'kitchen',
    area: '240 sq ft',
    summary:
      'Honed veined stone island, matte lacquered tall units and minimalist pendant lighting planned for daily family cooking.',
    image: IMAGES.serviceTurnkey,
    alt: 'Modern marble kitchen island with dining chairs and pendant bar light',
  },
  {
    id: 'suite-sanctuary-bath',
    title: 'Avenida Suite & Bath',
    location: 'Lisbon',
    category: 'Bathrooms & Suites',
    typology: 'Primary Suite & Spa Bath',
    relatedService: 'bathroom',
    area: '360 sq ft combined',
    summary:
      'Freestanding soaking tub, crisp dry-wet shower zoning and fluted oak vanity cabinetry beside a peaceful master bedroom.',
    image: IMAGES.bathroom2,
    alt: 'Spa-like bathroom with freestanding soaking tub and floating vanity',
  },
];

export const PROCESS_STEPS = [
  {
    index: '01',
    title: 'Talk About Your Home',
    body: 'We talk with you about the kind of interior you want and what matters most to you.',
  },
  {
    index: '02',
    title: 'Plan Your Home',
    body: 'We use your needs and ideas to make a plan for your rooms.',
  },
  {
    index: '03',
    title: 'Review the Design Together',
    body: 'We show you the design and explain it. We make changes based on your feedback then finalize it after you approve.',
  },
] as const;

export const TESTIMONIALS = [
  {
    quote:
      'Our home finally feels like a reflection of us — calm, warm and completely ours. They listened to how we actually live.',
    name: 'Maya & Tom',
    role: 'Homeowners, Porto',
    image: IMAGES.clientMayaTom,
    imageAlt: 'Portrait of Maya and Tom at home',
  },
  {
    quote:
      'Every detail was considered. We walked into a finished apartment that felt effortless, and the sales team felt it too.',
    name: 'Kelly Garcia',
    role: 'Development Director, Madrid',
    image: IMAGES.clientKelly,
    imageAlt: 'Portrait of Kelly Garcia',
  },
  {
    quote:
      'They understood the brief faster than we did. Two schemes sold out before the show home had even opened.',
    name: 'Kerry Frank',
    role: 'Property Developer, London',
    image: IMAGES.clientKerry,
    imageAlt: 'Portrait of Kerry Frank',
  },
] as const;

export const HOME_FAQS = [
  {
    q: 'How much does it cost to hire an interior designer in Jaipur?',
    a: 'Fees depend on your home size, rooms and design work. Tell us what you need and we will share the fee before work starts.',
  },
  {
    q: 'What is included in your interior design fee?',
    a: 'We provide complete interior and exterior design services based on your needs. We listen to your requirements and work with you to create a design that suits your space.',
  },
  {
    q: 'How do you charge for a home interior project?',
    a: 'Our fee depends on the rooms and the design work involved. We explain what is included and share the fee with you before the project starts.',
  },
  {
    q: 'Can I hire you to design just one room?',
    a: 'Yes. You can ask us about one room or a complete home. We will discuss what you need and confirm the design work before we begin.',
  },
  {
    q: 'How long does home interior design take?',
    a: 'The time depends on the size of your home, the number of rooms, and the design work involved. Once we understand your needs, we can discuss a suitable timeline.',
  },
  {
    q: 'Do you handle construction as well as design?',
    a: 'We provide the interior design and drawings. Construction is carried out separately by your contractor.',
  },
  {
    q: 'Can you plan my home around my Vastu needs?',
    a: 'Yes, we can plan your interiors with your Vastu needs in mind. We will review your floor plan and suggest options that work with your home’s existing layout.',
  },
] as const;

export const FAQS = [
  {
    q: 'How do I start a project?',
    a: 'Send us a note with the site, unit count and project stage. We can then arrange a conversation about your brief and the support you need.',
  },
  {
    q: 'Can I enquire about full home design?',
    a: 'Yes. We take on whole-home interiors as well as developer portfolios — from a single apartment to a full scheme of twelve residences.',
  },
  {
    q: 'When will I hear back from the studio?',
    a: 'Timing depends on the project scope and information available. Share any important launch or handover dates when you get in touch so we can discuss a suitable approach.',
  },
  {
    q: 'How do you charge for a project?',
    a: 'A fixed design fee for the concept and drawing stages, then a percentage of the furniture and joinery budget for procurement. You get the full breakdown in writing before anything starts — no hidden extras.',
  },
  {
    q: 'How long does a scheme take?',
    a: 'A show home usually takes twelve to sixteen weeks from brief to installation. A full multi-unit scheme runs longer, and we plan the phases around your launch or sales dates.',
  },
  {
    q: 'Do you work with our architect?',
    a: 'Often. We join the design team early so layouts, lighting and finishes are resolved together, or we work from an existing drawing set if the architecture is already fixed.',
  },
  {
    q: 'Can you furnish and style the space too?',
    a: 'Yes. We source, procure and install furniture, lighting, textiles and styling — including photography-ready dressing for show homes and marketing suites.',
  },
] as const;

export const INTEREST_OPTIONS = [
  '1 BHK / 2 BHK Interior Design',
  '3 BHK / 4 BHK Interior Design',
  'Kitchen & Bathroom Design',
  'Bedroom Suite Design',
  'Multi-unit developer scheme',
  'Something else',
] as const;

