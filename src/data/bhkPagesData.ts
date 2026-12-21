import { IMAGES } from './atelierData';

export type BhkId = '1bhk' | '2bhk' | '3bhk' | '4bhk';

export interface BhkRoomSpec {
  id: string;
  label: string;
  title: string;
  image: string;
  imageAlt: string;
  areaFocus: string;
  summary: string;
  deliverables: string[];
  materials: { name: string; hex: string }[];
}

export interface BhkPackage {
  id: string;
  name: string;
  tagline: string;
  timeline: string;
  idealFor: string;
  recommended?: boolean;
  inclusions: string[];
}

export interface BhkPageConfig {
  id: BhkId;
  badge: string;
  shortName: string;
  heroTitle: string;
  heroSubtitle: string;
  primaryCta: string;
  heroImage: string;
  heroImageAlt: string;
  detailImage: string;
  detailImageAlt: string;
  metrics: { label: string; value: string }[];
  trustCaption: string;
  painPoints: { title?: string; mistake: string; solution: string; detail?: string }[];
  rooms: BhkRoomSpec[];
  packages: BhkPackage[];
  phases: { step: string; weeks: string; title: string; detail: string }[];
  proofQuote?: {
    quote: string;
    author: string;
    role: string;
    result: string;
    image: string;
    imageAlt: string;
  };
  faqs: { q: string; a: string }[];
}

export const BHK_IDS: BhkId[] = ['1bhk', '2bhk', '3bhk', '4bhk'];

export const BHK_PAGES: Record<BhkId, BhkPageConfig> = {
  '1bhk': {
    id: '1bhk',
    badge: '1 BHK Compact Residence',
    shortName: '1 BHK',
    heroTitle: '1 BHK Interior Design in Jaipur — Smart, Modern & Ready to Move In',
    heroSubtitle:
      'Turn your 350–700 sq ft flat into a spacious, clutter-free home built around how you actually live. We plan your layout, modular kitchen, and custom storage with fixed pricing and an itemised BOQ before work begins.',
    primaryCta: 'Book Free 1 BHK Consultation',
    heroImage: IMAGES.heroMain,
    heroImageAlt: 'Sunlit compact 1 BHK living room with linen curtains and pale sofa',
    detailImage: IMAGES.processDetail,
    detailImageAlt: 'Minimalist joinery and warm ceramic styling detail',
    metrics: [
      { label: 'Footprint', value: '350–700 sq ft' },
      { label: 'Turnkey delivery', value: '7–9 Weeks' },
      { label: 'Transparency', value: 'Itemised BOQ' },
    ],
    trustCaption: 'Fixed-Price BOQ · Clutter-Free Layouts · Quality-Checked Handover',
    painPoints: [
      {
        title: '01. Furniture & Walking Space',
        mistake: 'Oversized sofas and bulky cupboards block movement and make compact flats feel cramped.',
        solution: 'Right-sized furniture with built-in storage.',
        detail: 'We size every piece to your actual room layout and use smart wall-mounted and built-in units to keep walkways open.',
      },
      {
        title: '02. Work-From-Home & Luggage Storage',
        mistake: 'No dedicated corner for a desk, suitcases, or seasonal bedding.',
        solution: 'Fold-away desks & full-height storage.',
        detail: 'We add compact study corners, hydraulic beds, and overhead wardrobe lofts that maximise vertical space without eating up the floor.',
      },
      {
        title: '03. Lighting & Room Depth',
        mistake: 'A single harsh ceiling light creates shadows and makes small rooms look flat and narrow.',
        solution: 'Layered warm lighting that opens up space.',
        detail: 'We mix recessed ceiling, task, and soft cove lights with light matte finishes to make every room feel brighter and wider.',
      },
    ],
    rooms: [
      {
        id: 'living',
        label: 'Living Room & Workspace',
        title: 'A Bright 1 BHK Living Room with a Study Corner That Fits Right In',
        image: IMAGES.heroMain,
        imageAlt: '1 BHK sunlit living area with proportioned sofa and shear curtains',
        areaFocus: '180 – 240 sq ft',
        summary:
          'Make the most of your small 1 BHK flat with a living room that feels open, bright and comfortable. A compact sofa, clever storage and a tucked-away study corner come together to create a space where you can relax, work and unwind without feeling crowded.',
        deliverables: [
          'Comfortable Seating: A compact 2.5-seater sofa with nesting side tables.',
          'Smart TV Storage: A wall-mounted TV unit with concealed cable and router storage.',
          'Space-Saving Workspace: A fold-down study desk that fits neatly into the living area.',
          'Natural Light: Sheer and blackout curtains for flexible lighting and privacy.',
        ],
        materials: [
          { name: 'Chalk Limewash', hex: '#F3EFEA' },
          { name: 'Bleached Oak', hex: '#CBB292' },
          { name: 'Brushed Nickel', hex: '#A5AAAE' },
        ],
      },
      {
        id: 'bedroom',
        label: 'Bedroom & Wardrobe',
        title: 'Calm 1 BHK Bedroom with Full-Height Storage & Clear Floor Space',
        image: IMAGES.bedroom,
        imageAlt: 'Calm bedroom suite with upholstered bed and warm wall sconces',
        areaFocus: '120 – 150 sq ft',
        summary:
          'In a 1 BHK flat, the bedroom has to store almost everything without feeling boxed in. We design around your exact bed size and ceiling height so you get deep storage for luggage and winter bedding while still keeping comfortable walking space on both sides.',
        deliverables: [
          'Hydraulic Lift-Up Bed: Easy-lift gas-spring storage underneath holds heavy blankets, suitcases, and extra bedding without needing side drawer clearance.',
          'Floor-to-Ceiling Sliding Wardrobe: Full-height sliding doors save swing space, while overhead lofts, internal lockable drawers, and dedicated shoe/hanging sections keep clothes organised.',
          'Wall-Mounted Bedside Lighting: Warm wall sconces and hidden switches keep compact bedside tables free for your phone, glasses, and daily essentials.',
        ],
        materials: [
          { name: 'Oatmeal Linen', hex: '#E3DCCF' },
          { name: 'Matte Putty Laminate', hex: '#D4CDC3' },
          { name: 'Warm Walnut Trim', hex: '#7A5B43' },
        ],
      },
      {
        id: 'kitchen',
        label: 'Compact Kitchen',
        title: 'Smart 1 BHK Modular Kitchen Built for Daily Cooking',
        image: IMAGES.heroDetail,
        imageAlt: 'Compact oak and pale stone kitchen cabinetry',
        areaFocus: '65 – 95 sq ft',
        summary:
          'In a small flat, a cramped kitchen slows down everyday cooking. Whether you have an L-shaped or parallel (galley) layout, we plan your counter space, corners, and appliance points so everything stays within reach and clutter-free.',
        deliverables: [
          'Zero Wasted Corners: Pull-out corner units and deep tandem drawers hold heavy cookers, kadhais, and utensils cleanly—no more digging into dark cabinets.',
          'Heat & Stain-Resistant Countertops: Durable quartz or granite countertops with matching backsplashes wipe clean easily after daily Indian cooking, spices, and oil.',
          'Built-In Appliance & Chimney Slots: Dedicated slots for your microwave or OTG with concealed chimney ducting keep the counter open and the kitchen smoke-free.',
        ],
        materials: [
          { name: 'Honed Quartz', hex: '#ECEAE4' },
          { name: 'Natural Ash Veneer', hex: '#C7A984' },
          { name: 'Matte Slate Pulls', hex: '#38464D' },
        ],
      },
      {
        id: 'bath',
        label: 'Compact Bathroom',
        title: 'Practical 1 BHK Bathroom with Dry & Wet Separation',
        image: IMAGES.bathroom,
        imageAlt: 'Modern glass-partitioned shower and compact floating vanity',
        areaFocus: '35 – 50 sq ft',
        summary:
          'In a compact bathroom, a wet floor everywhere is the biggest headache. We plan clear drainage, proper shower zoning, and moisture-proof storage so the space stays dry, clean, and easy to maintain every day.',
        deliverables: [
          'Dry & Wet Zoning: A fixed toughened glass partition keeps shower splashes off the WC and vanity, so the floor stays dry and safe.',
          'Moisture-Proof Storage: A recessed mirror cabinet and a floating under-basin vanity drawer keep toiletries neatly hidden without rusting or swelling.',
          "Hard-Water & Slip-Friendly Finishes: Anti-skid matte porcelain tiles prevent slips, while easy-to-wipe light tiles hide Jaipur's hard-water stains better than dark glossy tiles.",
        ],
        materials: [
          { name: 'Warm Limestone Tile', hex: '#DFD8CC' },
          { name: 'Brushed Chrome', hex: '#B8BFC2' },
          { name: 'Sea-Mist Ceramic', hex: '#C9DCE0' },
        ],
      },
    ],
    packages: [
      {
        id: '1bhk-core',
        name: 'Core Joinery & Kitchen',
        tagline: 'Essential fixed interiors, targeted electrical work, and durable finishes planned around your everyday needs.',
        timeline: '5–6 Weeks',
        idealFor: 'Homeowners and landlords looking for practical, built-in essentials without loose furniture.',
        inclusions: [
          'Space-planned 2D floor plan and 3D elevations',
          'Modular kitchen with tall utility pantry and quartz countertop',
          'Full-height bedroom wardrobe and TV or entry console',
          'False ceiling accents, lighting layout, and moisture-resistant paint',
        ],
      },
      {
        id: '1bhk-turnkey',
        name: 'Complete 1 BHK Turnkey',
        tagline: 'From a bare apartment to a move-in-ready home, with every detail coordinated under one roof.',
        timeline: '7–9 Weeks',
        idealFor: 'Busy homeowners and professionals who want end-to-end execution from design to final handover.',
        recommended: true,
        inclusions: [
          'Everything included in Core Joinery & Kitchen',
          'Custom hydraulic storage bed, sofa, compact dining, and study desk',
          'Window blinds or curtains, rugs, mirrors, and lighting fixtures',
          'Dedicated project manager and final deep-clean handover',
        ],
      },
    ],
    phases: [
      {
        step: 'Phase 01',
        weeks: 'Weeks 1–2',
        title: 'Site Measurement, 3D Design & BOQ Sign-Off',
        detail: 'We measure every wall and beam on-site, lock your 3D views and laminate finishes, and give you a written, itemised Bill of Quantities (BOQ) to approve before any work starts.',
      },
      {
        step: 'Phase 02',
        weeks: 'Weeks 3–5',
        title: 'Factory Production & Parallel On-Site Work',
        detail: 'While electrical, plumbing, and false ceiling work happens at your flat, your modular kitchen and wardrobes are precision-cut at the factory to save time and reduce site mess.',
      },
      {
        step: 'Phase 03',
        weeks: 'Weeks 6–9',
        title: 'Installation, Quality Check & Deep-Clean Handover',
        detail: 'We assemble all units, test every hinge and drawer, fit lights and fixtures, and run a detailed snag check before handing over a clean, move-in-ready home.',
      },
    ],
    faqs: [
      {
        q: 'Can you design a 1 BHK without making the living room feel cramped?',
        a: 'Yes. We use space-saving furniture, smart storage, and open layouts to keep your living room comfortable without blocking natural light or movement.',
      },
      {
        q: 'Is factory-made modular cabinetry better than on-site carpentry for a 1 BHK?',
        a: 'Factory-made modular cabinetry offers consistent finishes, precise fitting, and faster installation. It also helps reduce on-site dust and disruption compared with extensive on-site carpentry.',
      },
      {
        q: 'Can you design a 1 BHK specifically for rental income or Airbnb?',
        a: 'Yes. We focus on durable materials, easy-to-maintain finishes, and practical furniture that keep the space guest-ready and simple to reset between stays.',
      },
      {
        q: 'What affects the cost of a 1 BHK interior?',
        a: 'The flat layout, rooms and furniture in the agreed scope, material choices, and any extra electrical, plumbing or civil work can affect the cost. We list the agreed work and materials in the BOQ before production begins.',
      },
      {
        q: 'How long does 1 BHK interior work take?',
        a: 'Core Joinery & Kitchen is planned for 5–6 weeks. Complete 1 BHK Turnkey is planned for 7–9 weeks. The planned phases are listed above.',
      },
    ],
  },

  '2bhk': {
    id: '2bhk',
    badge: '2 BHK Balanced Residence',
    shortName: '2 BHK',
    heroTitle: '2 BHK Interior Design in Jaipur for Modern Family Homes',
    heroSubtitle:
      "We plan your living and dining area, kitchen, and both bedrooms around your family's needs. Review the layouts, materials, and itemised quote before work begins.",
    primaryCta: 'Get tailored 2 BHK scope & quote',
    heroImage: IMAGES.casa,
    heroImageAlt: 'Warm 2 BHK open living and dining apartment interior',
    detailImage: IMAGES.serviceInterior,
    detailImageAlt: 'Quiet reading corner with warm armchair and timber table',
    metrics: [
      { label: 'Typical Footprint', value: '800 – 1,200 sq ft' },
      { label: 'Turnkey Delivery', value: '8 – 12 weeks' },
      { label: 'Rooms Covered', value: 'Living · Kitchen · 2 Beds · 2 Baths' },
    ],
    trustCaption: 'Milestone payment schedule · Architect-grade drawings · 100% transparent BOQ',
    painPoints: [
      {
        mistake: 'Living & dining fighting for space around the main walkway.',
        solution: 'Clear circulation spine separating TV lounge from 4–6 seater dining.',
      },
      {
        mistake: 'Second bedroom treated as a cluttered storage dump room.',
        solution: 'Dual-purpose sofa-bed / wall desk layout that works daily as study & guest suite.',
      },
      {
        mistake: 'Mismatch between kitchen, living and bedroom hardware tones.',
        solution: 'Unified material board across all 6 zones so the apartment feels larger and calmer.',
      },
    ],
    rooms: [
      {
        id: 'living-dining',
        label: 'Living & Dining',
        title: 'Effortless hosting without sacrificing everyday comfort',
        image: IMAGES.casa,
        imageAlt: '2 BHK open living and dining room with soft natural light',
        areaFocus: '260 – 340 sq ft',
        summary:
          'Proportioned lounge seating, concealed foyer shoe/coat cabinet and a pendant-lit dining zone built for four to six.',
        deliverables: [
          'Foyer drop-zone console with hidden shoe & parcel storage',
          'Acoustic-friendly TV feature wall & low credenza',
          '4–6 seater dining table paired with warm dimmer pendant',
          'Coordinated sheer + room-darkening drapery across glazing',
        ],
        materials: [
          { name: 'Warm Sand Plaster', hex: '#EDE6DB' },
          { name: 'Smoked Oak', hex: '#A58363' },
          { name: 'Bouclé Stone', hex: '#DCD7CE' },
        ],
      },
      {
        id: 'master-suite',
        label: 'Master Bedroom',
        title: 'Private sanctuary with full dressing wardrobe',
        image: IMAGES.bedroom,
        imageAlt: 'Master bedroom with upholstered headboard and soft sconces',
        areaFocus: '150 – 190 sq ft',
        summary:
          'Soft acoustic textiles, reading sconces, flush wardrobes and a serene palette disconnected from hallway noise.',
        deliverables: [
          'King storage bed with upholstered fluted headboard',
          '4-door full-height wardrobe + integrated dresser alcove',
          'Two-way bedside switching & warm cove perimeter light',
        ],
        materials: [
          { name: 'Warm Ivory Linen', hex: '#EFECE6' },
          { name: 'Fluted Ash', hex: '#CBB190' },
          { name: 'Muted Sage', hex: '#BCCAC2' },
        ],
      },
      {
        id: 'second-room',
        label: '2nd Room / Study',
        title: 'Flexible guest suite, kids’ room or quiet home office',
        image: IMAGES.serviceInterior,
        imageAlt: 'Second bedroom styled as calm study and reading space',
        areaFocus: '115 – 145 sq ft',
        summary:
          'Configured around your household — convert smoothly between weekday work-from-home desk and weekend guest bed.',
        deliverables: [
          'Queen/trundle bed or bespoke wall-bed + bookshelf joinery',
          'Ergonomic 2-person study desk with hidden power strip tray',
          'Built-in 3-door wardrobe with vertical broom/luggage bay',
        ],
        materials: [
          { name: 'Crisp Chalk', hex: '#F4F5F3' },
          { name: 'Light Birch', hex: '#D8C3A5' },
          { name: 'Deep Petrol Accent', hex: '#0B5575' },
        ],
      },
      {
        id: 'kitchen-baths',
        label: 'Kitchen & 2 Baths',
        title: 'Daily family kitchen + two coordinated bathrooms',
        image: IMAGES.serviceTurnkey,
        imageAlt: 'Modern kitchen island and cabinetry',
        areaFocus: '155 – 210 sq ft combined',
        summary:
          'High-durability worktops, utility balcony screening and moisture-safe bathroom vanities designed together.',
        deliverables: [
          'L or parallel modular kitchen with tall pantry & utility counter',
          '2 floating stone bathroom vanities + glass shower enclosures',
          'Coordinated brushed brass or matte black tapware finish',
        ],
        materials: [
          { name: 'Veined Quartz', hex: '#EDEBE6' },
          { name: 'Matte Eucalyptus', hex: '#90A8A4' },
          { name: 'Porcelain Terrazzo', hex: '#D8D4CC' },
        ],
      },
    ],
    packages: [
      {
        id: '2bhk-developer',
        name: 'Essential Fit-Out',
        tagline: 'Kitchen, wardrobes, lighting & fixed millwork across all rooms',
        timeline: '7 – 9 weeks',
        idealFor: 'Homeowners bringing select existing furniture or rental-ready handovers',
        inclusions: [
          'Complete 2D/3D design package + MEP electrical drawings',
          'Modular kitchen + utility loft + 2 full bedroom wardrobes',
          'Entry foyer console, TV unit & 2 bathroom vanities',
          'Ceiling lights, fans, false ceiling & full interior paint',
        ],
      },
      {
        id: '2bhk-turnkey',
        name: 'Complete 2 BHK Turnkey',
        tagline: 'Every room designed, manufactured, furnished and styled for move-in',
        timeline: '9 – 12 weeks',
        idealFor: 'Families & show-home developers wanting one accountable partner',
        recommended: true,
        inclusions: [
          'Everything in Essential Fit-Out',
          'Sofa, dining set, both beds, study desk & accent chairs',
          'Full drapery, mattresses, rugs, mirrors & artwork curation',
          'Weekly photo updates + final snag inspection before handover',
        ],
      },
    ],
    phases: [
      {
        step: 'Phase 01',
        weeks: 'Weeks 1 – 3',
        title: 'Brief, zoning & material lock',
        detail: 'Floor-plan optimisation, appliance list verification and physical sample box approval.',
      },
      {
        step: 'Phase 02',
        weeks: 'Weeks 4 – 8',
        title: 'Civil prep & factory production',
        detail: 'False ceiling, tile/MEP adjustments and precision factory manufacturing of all cabinetry.',
      },
      {
        step: 'Phase 03',
        weeks: 'Weeks 9 – 12',
        title: 'Fit-out, furniture & handover',
        detail: 'Site assembly, soft furnishings styling, full lighting test and key handover.',
      },
    ],
    proofQuote: {
      quote:
        'Every detail was considered across both bedrooms and the living area. We walked into a finished 2 BHK that felt effortless — and buyers noticed immediately.',
      author: 'Kelly Garcia',
      role: 'Development Director, Madrid',
      result: 'Delivered in 10 weeks · Show unit sold first week',
      image: IMAGES.clientKelly,
      imageAlt: 'Portrait of Kelly Garcia',
    },
    faqs: [
      {
        q: 'How do you keep a 2 BHK second bedroom flexible as both office and guest room?',
        a: 'We plan power/data points along one slim study wall and pair a daybed or compact sofa-bed opposite it, keeping the central floor open for daily movement.',
      },
      {
        q: 'Can you reuse some of our existing furniture in the 2 BHK?',
        a: 'Yes. Share dimensions and photos during our discovery call — we incorporate heirloom or existing pieces directly into the 3D layout so nothing clashes.',
      },
      {
        q: 'How much does 2 BHK interior design cost in Jaipur?',
        a: 'The cost depends on the rooms, materials, storage and furniture in your project. We prepare an itemised quote for the agreed work before it begins so you can review the cost before deciding.',
      },
    ],
  },

  '3bhk': {
    id: '3bhk',
    badge: '3 BHK Home Interior Design',
    shortName: '3 BHK',
    heroTitle: '3BHK Interior Design in Jaipur for Modern Homes',
    heroSubtitle:
      'Transform your home with expert 3BHK interior design in Jaipur. Explore thoughtfully designed living rooms, comfortable bedrooms, modular kitchens and smart storage solutions tailored to your lifestyle, space and budget.',
    primaryCta: 'Discuss Your 3 BHK Home',
    heroImage: IMAGES.processWide,
    heroImageAlt: '3 BHK home living room and dining area',
    detailImage: IMAGES.heroDetail,
    detailImageAlt: 'Kitchen cabinets and countertop in a 3 BHK home',
    metrics: [
      { label: 'Home Type', value: '3 Bedrooms' },
      { label: 'Design Scope', value: 'Room by Room' },
      { label: 'Final Output', value: 'Plans & Drawings' },
    ],
    trustCaption: 'Interior design plans and drawings for your contractor',
    painPoints: [
      {
        mistake: 'Different rooms can feel disconnected.',
        solution:
          'We create a consistent design language across your home, using coordinated colours, materials and finishes while giving every room its own character.',
      },
      {
        mistake: 'Poor planning can make everyday spaces difficult to use.',
        solution:
          'We plan storage, furniture placement, lighting and appliance spaces around your floor plan and daily routines.',
      },
      {
        mistake: 'Unclear drawings can create confusion during execution.',
        solution:
          'We prepare detailed layouts, design specifications and approved drawings to help contractors follow the planned design accurately.',
      },
    ],
    rooms: [
      {
        id: 'living-dining',
        label: 'Living & Dining',
        title: 'A Comfortable Living and Dining Room',
        image: IMAGES.processWide,
        imageAlt: 'Expansive 3 BHK living room with layered curtains and sofa',
        areaFocus: '380 – 500 sq ft',
        summary:
          'We design living and dining spaces around your family’s lifestyle, balancing comfortable seating, practical storage and well-planned lighting.',
        deliverables: [
          'A welcoming entrance console with useful storage',
          'A TV unit designed around your living room layout',
          'A dining table suited to your available space',
          'Layered lighting for dining, relaxing and entertaining',
        ],
        materials: [
          { name: 'Warm Ivory', hex: '#F1ECE4' },
          { name: 'Natural Oak', hex: '#B9956B' },
          { name: 'Aged Brass', hex: '#B08F57' },
        ],
      },
      {
        id: 'master-wing',
        label: 'Master Bedroom',
        title: 'A Relaxing Master Bedroom with Smart Storage',
        image: IMAGES.bedroom,
        imageAlt: '3 BHK master bedroom with textured panelling and warm lighting',
        areaFocus: '210 – 270 sq ft',
        summary:
          'Create a comfortable personal space with a thoughtfully planned bed, wardrobe, bedside storage and lighting.',
        deliverables: [
          'A bed and headboard designed for the room',
          'A spacious wardrobe for clothes and accessories',
          'Bedside tables with practical storage',
          'A dressing unit or additional storage, where space allows',
        ],
        materials: [
          { name: 'Warm Beige', hex: '#DDD3C7' },
          { name: 'Walnut Wood', hex: '#7D6048' },
          { name: 'Soft Taupe', hex: '#C6BCB0' },
        ],
      },
      {
        id: 'kids-parents',
        label: 'Bedrooms 2 & 3',
        title: 'Two Bedrooms Designed Around Everyday Needs',
        image: IMAGES.still,
        imageAlt: 'Sunlit secondary bedroom with crisp white linen bedding',
        areaFocus: '140 – 175 sq ft each',
        summary:
          'We plan each bedroom according to the people who use it, making room for sleeping, studying, storage and personal comfort.',
        deliverables: [
          'A comfortable bed with a coordinated headboard',
          'A wardrobe with organised storage',
          'A study desk and shelves, where required',
          'Suitable curtains, blinds and bedside lighting',
        ],
        materials: [
          { name: 'Soft Sage', hex: '#C7D6CF' },
          { name: 'Natural Maple', hex: '#DEC7A8' },
          { name: 'Pure Linen', hex: '#F2EFE9' },
        ],
      },
      {
        id: 'kitchen',
        label: 'Kitchen & Utility',
        title: 'A Practical Kitchen with Space to Cook and Store',
        image: IMAGES.processMaterial,
        imageAlt: 'Kitchen bar seating with marble stone worktop',
        areaFocus: '120 – 160 sq ft',
        summary:
          'Our kitchen designs combine efficient layouts, organised storage and carefully planned appliance spaces to make everyday cooking easier.',
        deliverables: [
          'A kitchen layout suited to your floor plan',
          'Cabinets and drawers for cookware and groceries',
          'Dedicated appliance spaces',
          'A utility area, wherever the layout permits',
        ],
        materials: [
          { name: 'Warm White', hex: '#F3EFE6' },
          { name: 'Natural Oak', hex: '#B9956B' },
          { name: 'Graphite Grey', hex: '#434A4E' },
        ],
      },
      {
        id: 'bathrooms',
        label: 'Bathrooms',
        title: 'Functional Bathrooms with Thoughtful Details',
        image: IMAGES.bathroom2,
        imageAlt: 'Master bathroom with freestanding tub and minimal basin',
        areaFocus: '45 – 75 sq ft each',
        summary:
          'We plan bathroom storage, fittings, tiles and lighting to create spaces that are practical, easy to maintain and visually consistent with your home.',
        deliverables: [
          'A vanity unit with storage for daily essentials',
          'A mirror with suitable task lighting',
          'Shower partitions and shelves, where suitable',
          'Coordinated tiles, fittings and accessories',
        ],
        materials: [
          { name: 'Travertine Beige', hex: '#DFD6C7' },
          { name: 'Brushed Steel', hex: '#9DA5A8' },
          { name: 'Coastal Grey', hex: '#7D8B91' },
        ],
      },
    ],
    packages: [
      {
        id: '3bhk-design-plan',
        name: 'Selected Room Design',
        tagline: 'Design help for the rooms you want to change',
        timeline: 'Timeline discussed for your brief',
        idealFor: 'Homeowners who need help with selected rooms',
        inclusions: [
          'Room layouts and furniture plans for the agreed rooms',
          'Kitchen, wardrobe or storage designs where included',
          'Colour and material choices for the agreed scope',
          'Final drawings listed in your written proposal',
        ],
      },
      {
        id: '3bhk-full-home-design',
        name: 'Full 3 BHK Home Design',
        tagline: 'Room plans and drawings for your full home',
        timeline: 'Timeline discussed for your brief',
        idealFor: 'Families planning the design of all three bedrooms and shared rooms',
        recommended: true,
        inclusions: [
          'Layouts for living, dining, kitchen and bedrooms',
          'Wardrobe, kitchen and storage designs',
          'Colour, material and lighting choices',
          'Final drawings to share with your contractor',
        ],
      },
    ],
    phases: [
      {
        step: 'Phase 01',
        weeks: 'First',
        title: 'Understand Your Home and Requirements',
        detail:
          'We discuss your floor plan, family requirements, preferred design style, budget and the spaces you want to transform.',
      },
      {
        step: 'Phase 02',
        weeks: 'Next',
        title: 'Review the Design and Layouts',
        detail:
          'We develop room layouts and design concepts, helping you review furniture placement, materials, colours and storage solutions.',
      },
      {
        step: 'Phase 03',
        weeks: 'Final',
        title: 'Finalise and Approve the Drawings',
        detail:
          'We prepare the final design specifications and drawings. Once approved, these can be shared with the execution team to guide the work.',
      },
    ],
    faqs: [
      {
        q: 'How much does 3 BHK interior design cost in Jaipur?',
        a: 'The fee depends on the rooms and design work you need. We discuss your requirements and share the scope and fee in writing before you decide.',
      },
      {
        q: 'Can I ask you to design only some rooms?',
        a: 'Yes. Tell us which rooms you want help with. We will confirm the work in the proposal.',
      },
      {
        q: 'Do you handle the construction work?',
        a: 'We provide interior design plans and drawings. Your contractor handles the building work.',
      },
    ],
  },

  '4bhk': {
    id: '4bhk',
    badge: '4 BHK Home Design in Jaipur',
    shortName: '4 BHK',
    heroTitle: '4 BHK Home Design in Jaipur for Your Family',
    heroSubtitle:
      'We plan a 4 BHK home around your family, floor plan and needs. Choose a full-home design or ask us to focus on selected rooms.',
    primaryCta: 'Discuss Your 4 BHK Design',
    heroImage: IMAGES.afterRoom,
    heroImageAlt: '4 BHK family living room with timber details and an open kitchen',
    detailImage: IMAGES.serviceArchitecture,
    detailImageAlt: 'Interior design details in a spacious family home',
    metrics: [
      { label: 'Bedrooms', value: '4' },
      { label: 'Design Scope', value: 'Full or selected rooms' },
      { label: 'Final Output', value: 'Plans & drawings' },
    ],
    trustCaption: 'Room layouts · Furniture and storage plans · Drawings for your contractor',
    painPoints: [
      {
        mistake: 'A large home can feel disconnected when each room is planned on its own.',
        solution: 'We plan the rooms together while keeping each family member’s needs in mind.',
      },
      {
        mistake: 'Furniture and storage can take up too much space or block easy movement.',
        solution: 'We plan furniture sizes, clear routes and storage around your floor plan.',
      },
      {
        mistake: 'Choosing colours and finishes room by room can make the home feel uneven.',
        solution: 'We help you choose finishes that work well across the agreed rooms.',
      },
    ],
    rooms: [
      {
        id: 'grand-living',
        label: 'Living & Dining',
        title: 'Comfortable living and dining spaces for the whole family',
        image: IMAGES.afterRoom,
        imageAlt: 'Spacious 4 BHK living room with timber details and comfortable seating',
        areaFocus: 'Shared family spaces',
        summary:
          'We plan seating, dining, lighting and storage to suit your floor plan and how your family uses these rooms.',
        deliverables: [
          'Furniture layout for living and dining areas',
          'TV, display and storage unit planning where needed',
          'Colour, lighting and material suggestions for the agreed scope',
        ],
        materials: [
          { name: 'Warm Neutral', hex: '#E3DACB' },
          { name: 'Natural Wood', hex: '#6B523E' },
          { name: 'Soft Bronze', hex: '#7C6C58' },
        ],
      },
      {
        id: 'primary-wing',
        label: 'Main Bedroom',
        title: 'A calm main bedroom with useful wardrobe storage',
        image: IMAGES.bedroom,
        imageAlt: '4 BHK main bedroom with warm finishes and wardrobe storage',
        areaFocus: 'Main bedroom',
        summary:
          'We plan the bed, wardrobe, bedside storage and lighting around the room size and your daily routine.',
        deliverables: [
          'Bed and furniture layout',
          'Wardrobe and internal storage planning',
          'Colour, material and bedside lighting choices',
        ],
        materials: [
          { name: 'Soft Beige', hex: '#EAE3D8' },
          { name: 'Warm Walnut', hex: '#5D4433' },
          { name: 'Natural Linen', hex: '#D8D1C6' },
        ],
      },
      {
        id: 'guest-suites',
        label: 'Other Bedrooms',
        title: 'Bedrooms planned for family, guests or work',
        image: IMAGES.studio,
        imageAlt: 'Comfortable secondary bedroom with natural light and simple furnishings',
        areaFocus: 'Three bedrooms',
        summary:
          'Each bedroom can be planned for the person who uses it, with suitable furniture, storage and lighting.',
        deliverables: [
          'Room layouts for the agreed bedrooms',
          'Wardrobe, desk or other storage planning where needed',
          'Finish and lighting choices for each room',
        ],
        materials: [
          { name: 'Light Stone', hex: '#EFECE6' },
          { name: 'Natural Ash', hex: '#CBB190' },
          { name: 'Muted Blue', hex: '#0B5575' },
        ],
      },
      {
        id: 'show-kitchen',
        label: 'Kitchen',
        title: 'A kitchen layout that makes everyday cooking easier',
        image: IMAGES.serviceTurnkey,
        imageAlt: 'Family kitchen with planned cabinets, countertop and island',
        areaFocus: 'Kitchen and utility',
        summary:
          'We plan the work areas, cabinets, appliances and storage around the kitchen layout and your cooking needs.',
        deliverables: [
          'Kitchen layout and cabinet planning',
          'Storage and appliance placement',
          'Countertop, backsplash and finish suggestions',
        ],
        materials: [
          { name: 'Light Quartz', hex: '#EAE2D5' },
          { name: 'Natural Wood', hex: '#AD8860' },
          { name: 'Matte Grey', hex: '#373D40' },
        ],
      },
      {
        id: 'spa-baths',
        label: 'Bathrooms',
        title: 'Bathrooms planned for comfort and easy daily use',
        image: IMAGES.bathroom2,
        imageAlt: 'Modern bathroom with a practical vanity and clear shower area',
        areaFocus: 'Bathrooms',
        summary:
          'We help plan the vanity, storage, lighting and finishes for the bathrooms included in your design brief.',
        deliverables: [
          'Vanity and storage planning',
          'Shower area and fitting layout suggestions',
          'Tile, finish and mirror lighting choices',
        ],
        materials: [
          { name: 'Warm Stone', hex: '#E4DAD8' },
          { name: 'Brushed Chrome', hex: '#B4945B' },
          { name: 'Soft Grey', hex: '#D4CCC0' },
        ],
      },
    ],
    packages: [
      {
        id: '4bhk-selected-rooms',
        name: 'Selected Room Design',
        tagline: 'Design support for the rooms you want to update',
        timeline: 'Confirmed in your proposal',
        idealFor: 'Homeowners focusing on a few rooms',
        inclusions: [
          'Layouts and furniture plans for the agreed rooms',
          'Kitchen, wardrobe or storage design where included',
          'Colour and material choices for the agreed scope',
          'Final drawings listed in your written proposal',
        ],
      },
      {
        id: '4bhk-full-home-design',
        name: 'Full 4 BHK Home Design',
        tagline: 'Room plans and drawings for your complete home',
        timeline: 'Confirmed in your proposal',
        idealFor: 'Families planning all four bedrooms and shared rooms',
        recommended: true,
        inclusions: [
          'Layouts for living, dining, kitchen and bedrooms',
          'Wardrobe, kitchen and storage designs in the agreed scope',
          'Colour, material and lighting choices',
          'Final design and drawings to share with your contractor',
        ],
      },
    ],
    phases: [
      {
        step: 'Phase 01',
        weeks: 'First',
        title: 'Talk through your home and needs',
        detail: 'We discuss your floor plan, family, budget and the rooms you want to design.',
      },
      {
        step: 'Phase 02',
        weeks: 'Next',
        title: 'Review the room plans',
        detail: 'We share the layouts and design choices, hear what you think and make the agreed changes.',
      },
      {
        step: 'Phase 03',
        weeks: 'Final',
        title: 'Approve the drawings',
        detail: 'Once you approve the design, we prepare the final drawings for you to share with your contractor.',
      },
    ],
    faqs: [
      {
        q: 'How much does 4 BHK home design cost in Jaipur?',
        a: 'The fee depends on the rooms and design work you need. We discuss your requirements and share the scope and fee in writing before you decide.',
      },
      {
        q: 'Can I ask you to design only some rooms?',
        a: 'Yes. Tell us which rooms you want help with. We will confirm the work in the proposal.',
      },
      {
        q: 'Do you handle the construction work?',
        a: 'We provide interior design plans and drawings. Your contractor handles the building work.',
      },
    ],
  },
};
