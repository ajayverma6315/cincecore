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
  proofQuote: {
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
    heroTitle: 'Expert 1 BHK Interior Design in Jaipur for Modern & Functional Homes',
    heroSubtitle:
      "A well-designed 1BHK is more than just a beautiful space. It's a place where everything feels right, from the way your rooms look to how comfortably you live in them. We bring together thoughtful designs and everyday comfort to make your flat feel like home.",
    primaryCta: 'Get a Free 1 BHK Design Consultation',
    heroImage: IMAGES.heroMain,
    heroImageAlt: 'Sunlit compact 1 BHK living room with linen curtains and pale sofa',
    detailImage: IMAGES.processDetail,
    detailImageAlt: 'Minimalist joinery and warm ceramic styling detail',
    metrics: [
      { label: 'Footprint', value: '350–700 sq ft' },
      { label: 'Turnkey delivery', value: '7–9 weeks' },
      { label: 'Storage gain', value: 'Custom Storage Solutions' },
    ],
    trustCaption: 'Fixed Pricing · Clutter-Free Layouts · Quality-Checked Handover',
    painPoints: [
      {
        title: '01. Furniture & Walking Space',
        mistake: 'Oversized sofas and bulky cupboards leave little room to move around.',
        solution: 'Furniture that fits, storage that works.',
        detail: 'We plan furniture around your room size and add smart built-in storage to keep the space open and comfortable.',
      },
      {
        title: '02. Work & Storage',
        mistake: 'No dedicated space for working from home or storing luggage.',
        solution: 'Compact workspaces and smarter wardrobe storage.',
        detail: 'We integrate fold-away desks and overhead wardrobe storage without taking up valuable floor space.',
      },
      {
        title: '03. Lighting & Ambience',
        mistake: 'A single harsh ceiling light makes rooms feel flat and smaller.',
        solution: 'Layered lighting that brings depth and warmth.',
        detail: 'We combine ambient, task and cove lighting to create a more inviting and spacious feel.',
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
        title: 'A Calm 1 BHK Bedroom with Smart Storage and a Full-Height Wardrobe',
        image: IMAGES.bedroom,
        imageAlt: 'Calm bedroom suite with upholstered bed and warm wall sconces',
        areaFocus: '120 – 150 sq ft',
        summary:
          'Make your bedroom a comfortable place to unwind, with everything neatly organised and within reach. From a hydraulic storage bed to a full-height wardrobe, every detail is planned to make the most of your space while keeping the room calm and clutter-free.',
        deliverables: [
          'Hydraulic Storage Bed: Extra storage for bedding, blankets and seasonal essentials without taking up additional floor space.',
          'Full-Height Wardrobe: Floor-to-ceiling storage with internal drawers and dedicated hanging and shoe storage.',
          'Space-Saving Bedside Lighting: Wall-mounted reading lights that keep bedside tables free and uncluttered.',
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
        title: 'A Smart 1 BHK Kitchen with Space-Saving Storage and a Clean, Modern Look',
        image: IMAGES.heroDetail,
        imageAlt: 'Compact oak and pale stone kitchen cabinetry',
        areaFocus: '65 – 95 sq ft',
        summary:
          "A well-planned kitchen makes everyday cooking easier. Whether it's a galley or L-shaped layout, smart corner storage, organised drawers, and well-placed appliances help make the most of every inch without making the kitchen feel crowded.",
        deliverables: [
          'Smart Corner Storage: Pull-out corner units and deep drawers to keep cookware and utensils organised.',
          'Easy-Clean Countertops: Quartz countertops with a matching backsplash for a seamless, low-maintenance finish.',
          'Integrated Appliances: Built-in microwave or OTG space with concealed chimney ducting for a neat, clutter-free look.',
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
        title: 'A Modern 1 BHK Bathroom with Smart Storage and Separate Dry & Wet Areas',
        image: IMAGES.bathroom,
        imageAlt: 'Modern glass-partitioned shower and compact floating vanity',
        areaFocus: '35 – 50 sq ft',
        summary:
          'A well-planned bathroom makes everyday routines more comfortable. A clear shower partition, practical vanity storage, and easy-to-maintain finishes help keep the space bright, dry, and clutter-free.',
        deliverables: [
          'Dry & Wet Zoning: A toughened glass partition keeps the shower area distinct from the dry vanity space.',
          'Smart Vanity Storage: A recessed mirror cabinet and floating under-basin drawer keep daily essentials neatly organised.',
          'Easy-Maintenance Finishes: Anti-skid matte porcelain tiles and soft mirror lighting bring together safety and comfort.',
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
        detail: 'We measure every room, plan furniture placement, finalise finishes and approve your 3D design and itemised Bill of Quantities (BOQ) before work begins.',
      },
      {
        step: 'Phase 02',
        weeks: 'Weeks 3–5',
        title: 'Factory Production & On-Site Work',
        detail: 'Electrical, plumbing and false ceiling work progresses on-site while your modular kitchen and wardrobes are manufactured at the factory.',
      },
      {
        step: 'Phase 03',
        weeks: 'Weeks 6–9',
        title: 'Installation, Quality Check & Handover',
        detail: 'Furniture installation, hardware checks, lighting setup and final finishing are completed before a quality inspection and deep-clean handover.',
      },
    ],
    proofQuote: {
      quote:
        'Our 560 sq ft apartment felt narrow on handover day. After Atelier Verde re-zoned the kitchen and built full-wall storage, friends regularly think it is over 800 sq ft.',
      author: 'Maya & Tom',
      role: '1 BHK Homeowners, Porto',
      result: 'Delivered in 7 weeks · Zero budget variation',
      image: IMAGES.clientMayaTom,
      imageAlt: 'Portrait of Maya and Tom',
    },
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
    badge: '3 BHK Family Residence',
    shortName: '3 BHK',
    heroTitle: 'Generous social entertaining balanced with three quiet, deeply personal bedroom suites.',
    heroSubtitle:
      'Designed for growing families and premium developments — cohesive timber millwork, concealed utility zones and layered architectural lighting throughout.',
    primaryCta: 'Book free 3 BHK design consultation',
    heroImage: IMAGES.processWide,
    heroImageAlt: 'Spacious 3 BHK open-plan living and dining room with layered textiles',
    detailImage: IMAGES.heroDetail,
    detailImageAlt: 'Oak cabinetry and stone island detail',
    metrics: [
      { label: 'Typical Footprint', value: '1,300 – 1,900 sq ft' },
      { label: 'Turnkey Delivery', value: '10 – 14 weeks' },
      { label: 'Zones Planned', value: 'Living · Kitchen · 3 Beds · 3 Baths' },
    ],
    trustCaption: 'Single dedicated design director · Parallel site & factory scheduling',
    painPoints: [
      {
        mistake: 'Rooms feel disjointed — three bedrooms looking like three different houses.',
        solution: 'One architectural material palette carried smoothly across all 3 suites.',
      },
      {
        mistake: 'Dinner hosting disrupted by noisy kitchen prep & lack of utility storage.',
        solution: 'Breakfast/island bar separating social dining from hidden wet-utility zone.',
      },
      {
        mistake: 'Months lost coordinating carpenters, stone masons and electricians separately.',
        solution: 'Single-contract execution schedule with milestone quality checks.',
      },
    ],
    rooms: [
      {
        id: 'living-dining',
        label: 'Living & Dining',
        title: 'Gracious foyer, lounge and 6-seater entertaining zone',
        image: IMAGES.processWide,
        imageAlt: 'Expansive 3 BHK living room with layered curtains and sofa',
        areaFocus: '380 – 500 sq ft',
        summary:
          'Defined entry vestibule, generous sectional lounge, recessed crockery/bar unit and warm architectural cove lighting.',
        deliverables: [
          'Welcoming foyer console with slatted timber or stone accent',
          'Full-wall bespoke media & display cabinetry',
          '6–8 seater solid oak dining suite + concealed bar/crockery pantry',
          'Multi-scene dimmable lighting from bright morning to evening calm',
        ],
        materials: [
          { name: 'Mineral Lime Plaster', hex: '#F1ECE4' },
          { name: 'Quarter-Sawn Oak', hex: '#B9956B' },
          { name: 'Aged Brass', hex: '#B08F57' },
        ],
      },
      {
        id: 'master-wing',
        label: 'Master Suite',
        title: 'Calm adult retreat with walk-in or double-wall wardrobes',
        image: IMAGES.bedroom,
        imageAlt: '3 BHK master bedroom with textured panelling and warm lighting',
        areaFocus: '210 – 270 sq ft',
        summary:
          'Acoustic wall panelling behind the bed, separate dressing alcove and gentle indirect evening illumination.',
        deliverables: [
          'Custom king bed with fluted timber/fabric headboard wall',
          'Walk-in or 6-door full-height wardrobes with glass accessory drawers',
          'Window lounge bench or vanity dressing console',
        ],
        materials: [
          { name: 'Warm Clay', hex: '#DDD3C7' },
          { name: 'Smoked Timber', hex: '#7D6048' },
          { name: 'Woven Wool', hex: '#CFC9BE' },
        ],
      },
      {
        id: 'kids-parents',
        label: 'Bedrooms 2 & 3',
        title: 'Age-adaptable kids’ suite & barrier-free parents’ room',
        image: IMAGES.still,
        imageAlt: 'Sunlit secondary bedroom with crisp white linen bedding',
        areaFocus: '140 – 175 sq ft each',
        summary:
          'Designed with thoughtful ergonomics: rounded-edge joinery and study shelving for children, plus easy-reach lighting and non-slip finishes for elders.',
        deliverables: [
          'Bespoke beds, study wall & adaptable toy/book shelving in Bed 2',
          'Lowered switch heights, gentle night-lights & easy wardrobe access in Bed 3',
          'Coordinated roller blinds + sheer curtains in both rooms',
        ],
        materials: [
          { name: 'Soft Sage Mist', hex: '#C7D6CF' },
          { name: 'Natural Maple', hex: '#DEC7A8' },
          { name: 'Pure Linen', hex: '#F2EFE9' },
        ],
      },
      {
        id: 'kitchen',
        label: 'Kitchen & Utility',
        title: 'High-capacity culinary kitchen with separate wet utility',
        image: IMAGES.processMaterial,
        imageAlt: 'Kitchen bar seating with marble stone worktop',
        areaFocus: '120 – 160 sq ft',
        summary:
          'Ample prep counters, built-in tall oven/fridge bank, breakfast ledge and clean laundry/dishwashing screening.',
        deliverables: [
          'Parallel, U-shaped or peninsula kitchen with breakfast stools',
          'Built-in tall appliance column & deep tandem drawers',
          'Laundry utility counter, drying rack & ventilated cabinetry',
        ],
        materials: [
          { name: 'Honed Carrara Quartz', hex: '#EFECE7' },
          { name: 'Warm Cashmere Matte', hex: '#CFC7BC' },
          { name: 'Graphite Bronze', hex: '#434A4E' },
        ],
      },
      {
        id: 'bathrooms',
        label: '3 Bathrooms',
        title: 'Spa-like master ensuite + two durable family baths',
        image: IMAGES.bathroom2,
        imageAlt: 'Master bathroom with freestanding tub and minimal basin',
        areaFocus: '45 – 75 sq ft each',
        summary:
          'Double-basin master vanity with backlit mirrors paired with slip-safe family and guest bathrooms.',
        deliverables: [
          'Toughened glass shower partitions & recessed shampoo niches',
          'Moisture-proof marine-grade vanity cabinets with stone tops',
          'Concealed cistern framing & balanced warm-white vanity lighting',
        ],
        materials: [
          { name: 'Travertine Stone', hex: '#DFD6C7' },
          { name: 'Brushed Steel', hex: '#9DA5A8' },
          { name: 'Coastal Slate', hex: '#5D7680' },
        ],
      },
    ],
    packages: [
      {
        id: '3bhk-signature',
        name: 'Signature Interior & Millwork',
        tagline: 'Full architectural drawings, kitchen, 3 bedroom wardrobes & lighting',
        timeline: '9 – 11 weeks',
        idealFor: 'Families upgrading a new handover shell with existing loose furniture',
        inclusions: [
          'Complete space planning, ceiling/lighting & MEP schedule',
          'Modular kitchen + utility + 3 bespoke bedroom wardrobe suites',
          'Foyer console, TV/bar wall & 3 bathroom stone vanities',
          'Full electrical trim, wall finishes & architectural lighting',
        ],
      },
      {
        id: '3bhk-turnkey',
        name: 'White-Glove 3 BHK Turnkey',
        tagline: 'Every surface, bespoke furniture piece, textile and artwork installed',
        timeline: '11 – 14 weeks',
        idealFor: 'Busy families & developers wanting predictable end-to-end delivery',
        recommended: true,
        inclusions: [
          'Everything in Signature Interior & Millwork',
          'Custom sectional, dining suite, all 3 beds, study desks & lounge chairs',
          'Bespoke window drapery, mattresses, rugs & curated accessories',
          'Dedicated project manager + 1-year workmanship support',
        ],
      },
    ],
    phases: [
      {
        step: 'Phase 01',
        weeks: 'Weeks 1 – 3',
        title: 'Family lifestyle workshop & 3D',
        detail: 'Detailed room-by-room interviews, ergonomic planning and photoreal material boards.',
      },
      {
        step: 'Phase 02',
        weeks: 'Weeks 4 – 9',
        title: 'Parallel civil & factory millwork',
        detail: 'Tile, false ceiling & MEP work finishes on site as factory cabinetry completes QA.',
      },
      {
        step: 'Phase 03',
        weeks: 'Weeks 10 – 14',
        title: 'Installation, styling & handover',
        detail: 'Hardware alignment, bespoke furniture placement, lighting calibration and walk-through.',
      },
    ],
    proofQuote: {
      quote:
        'They turned our three-bedroom apartment into a calm sanctuary. Having kids’ storage, parents’ comfort and our entertaining kitchen resolved in one cohesive plan saved months of stress.',
      author: 'Kerry Frank',
      role: 'Property Developer, London',
      result: '3 BHK Flagship Show Suite · Sold out pre-launch',
      image: IMAGES.clientKerry,
      imageAlt: 'Portrait of Kerry Frank',
    },
    faqs: [
      {
        q: 'Can you start designing our 3 BHK before the builder hands over the keys?',
        a: 'Yes — in fact, starting 4–6 weeks before possession lets us lock drawings and place long-lead kitchen/stone orders early, shaving up to a month off move-in time.',
      },
      {
        q: 'How do you manage 3 bathrooms and a large kitchen without delays?',
        a: 'We sequence wet-area civil/tiling work in Week 4 while all bedroom wardrobes and kitchen modules are fabricated simultaneously in our partner factory.',
      },
      {
        q: 'Can each of the 3 bedrooms feel personal while still matching the home?',
        a: 'Absolutely. We keep a shared architectural base (skirting, doors, ceiling warmth) and vary headboard textiles, timber stains and accent palettes per occupant.',
      },
    ],
  },

  '4bhk': {
    id: '4bhk',
    badge: '4 BHK & Penthouse Architecture',
    shortName: '4 BHK',
    heroTitle: 'Architectural interior design for expansive 4 BHK homes, duplexes and penthouses.',
    heroSubtitle:
      'From double-height living volumes and custom stone islands to four en-suite bedrooms — delivered through one lead interior architecture studio from blueprint to final art placement.',
    primaryCta: 'Schedule private 4 BHK consultation',
    heroImage: IMAGES.afterRoom,
    heroImageAlt: 'Expansive 4 BHK living room with timber wall panelling and architectural kitchen',
    detailImage: IMAGES.serviceArchitecture,
    detailImageAlt: 'Double-height residential staircase and refined architectural foyer',
    metrics: [
      { label: 'Typical Footprint', value: '2,200 – 3,800+ sq ft' },
      { label: 'Turnkey Delivery', value: '14 – 20 weeks' },
      { label: 'Delivery Model', value: 'Principal-Led Turnkey' },
    ],
    trustCaption: 'Direct principal involvement · Bespoke stone & timber millwork · White-glove styling',
    painPoints: [
      {
        mistake: 'Large floor plates looking sparse, echoey or showroom-cold.',
        solution: 'Proportioned seating islands, timber panelling and acoustic textiles that bring intimacy.',
      },
      {
        mistake: 'Disjointed execution across 6+ sub-contractors diluting the original concept.',
        solution: 'Single-studio design control from MEP & structural changes to final art hanging.',
      },
      {
        mistake: 'Generic catalogue kitchens & wardrobes that underwhelm a luxury residence.',
        solution: 'Bespoke book-matched stone, fluted joinery and architectural lighting coves.',
      },
    ],
    rooms: [
      {
        id: 'grand-living',
        label: 'Foyer & Grand Living',
        title: 'Gallery-like arrival opening into dual living & dining zones',
        image: IMAGES.afterRoom,
        imageAlt: '4 BHK grand living space with timber panelling and custom sofa',
        areaFocus: '650 – 950 sq ft',
        summary:
          'Sculpted vestibule, formal salon, 8–10 seater architectural dining and acoustic wall treatments calibrated for natural light.',
        deliverables: [
          'Stone-clad or slatted timber arrival foyer with concealed coat room',
          'Bespoke bar/library wall + linear architectural ceiling lighting',
          '8–10 seater custom dining table + acoustic sheer & blackout drapery',
          'Integrated concealed AC slot diffusers & smart scene dimmers',
        ],
        materials: [
          { name: 'Roman Travertine', hex: '#E3DACB' },
          { name: 'Fumed European Oak', hex: '#6B523E' },
          { name: 'Hand-Rubbed Bronze', hex: '#7C6C58' },
        ],
      },
      {
        id: 'primary-wing',
        label: 'Primary Wing',
        title: 'Hotel-grade master bedroom with walk-in dressing gallery',
        image: IMAGES.bedroom,
        imageAlt: 'Primary penthouse bedroom with fluted panelling and warm sconces',
        areaFocus: '340 – 480 sq ft',
        summary:
          'Dedicated lounge seating, custom fluted timber bed wall and glass-fronted walk-in wardrobe with island accessory chest.',
        deliverables: [
          'Bespoke platform bed with acoustic upholstered panelling',
          'Walk-in wardrobe room with fluted glass shutters & LED internals',
          'Dedicated window lounge & sculptural pendant/sconce lighting',
        ],
        materials: [
          { name: 'Warm Plaster', hex: '#EAE3D8' },
          { name: 'Smoked Walnut', hex: '#5D4433' },
          { name: 'Raw Silk Linen', hex: '#D8D1C6' },
        ],
      },
      {
        id: 'guest-suites',
        label: '3 En-Suite Bedrooms',
        title: 'Individual character for family, guests & private executive study',
        image: IMAGES.studio,
        imageAlt: 'Refined secondary suite with linen seating and natural light',
        areaFocus: '175 – 240 sq ft each',
        summary:
          'Three distinct bedroom suites tailored for family members and visiting guests, plus optional executive library or den.',
        deliverables: [
          'Custom wardrobes, dressers & study desks across all 3 rooms',
          'Hotel-standard blackout window treatments & bedside USB/dimmers',
          'Coordinated rugs, throws, upholstery and framed prints',
        ],
        materials: [
          { name: 'Limestone Chalk', hex: '#EFECE6' },
          { name: 'Natural Ash', hex: '#CBB190' },
          { name: 'Deep Petrol Teal', hex: '#0B5575' },
        ],
      },
      {
        id: 'show-kitchen',
        label: 'Show Kitchen & Utility',
        title: 'Sculptural island kitchen paired with hidden heavy-prep utility',
        image: IMAGES.serviceTurnkey,
        imageAlt: 'Luxury island kitchen with marble waterfall counter and brass pendant',
        areaFocus: '200 – 280 sq ft',
        summary:
          'Social stone-island show kitchen for family gatherings, backed by a ventilated wet kitchen & laundry service zone.',
        deliverables: [
          'Waterfall stone island with integrated breakfast bar & pendant bar',
          'Pocket-door appliance pantry & built-in wine/coffee station',
          'Heavy-duty secondary wet kitchen + dedicated laundry zone',
        ],
        materials: [
          { name: 'Taj Mahal Quartzite', hex: '#EAE2D5' },
          { name: 'Fluted Rift Oak', hex: '#AD8860' },
          { name: 'Matte Gunmetal', hex: '#373D40' },
        ],
      },
      {
        id: 'spa-baths',
        label: '4 Baths & Powder',
        title: 'Freestanding soaking suites + dramatic guest powder room',
        image: IMAGES.bathroom2,
        imageAlt: 'Spa-style freestanding tub bathroom with natural light',
        areaFocus: '4 Bathrooms + Powder',
        summary:
          'Book-matched stone vanity walls, walk-in rain showers, soaking tub sanctuary and an unforgettable jewel-box powder room.',
        deliverables: [
          'Master double vanity, soaking tub surround & heated towel zones',
          'Guest powder room with monolithic pedestal stone basin',
          'Architectural mirror lighting & recessed marble wall niches',
        ],
        materials: [
          { name: 'Calacatta Viola', hex: '#E4DAD8' },
          { name: 'Brushed Brass', hex: '#B4945B' },
          { name: 'Microcement Sand', hex: '#D4CCC0' },
        ],
      },
    ],
    packages: [
      {
        id: '4bhk-architectural',
        name: 'Architectural & Bespoke Millwork',
        tagline: 'Full interior architecture, spatial layout, stone, lighting & fixed joinery',
        timeline: '12 – 15 weeks',
        idealFor: 'Penthouse owners & architects wanting comprehensive fixed-interior execution',
        inclusions: [
          'Structural/non-structural wall modifications & lighting/HVAC plans',
          'Show kitchen + wet utility + walk-in & 4 bedroom wardrobe suites',
          'Architectural wall panelling, stone claddings & 5 vanity baths',
          'Principal designer site reviews & technical contractor pack',
        ],
      },
      {
        id: '4bhk-whiteglove',
        name: 'Complete Bespoke Turnkey',
        tagline: 'Total residence architecture, custom furniture, textiles, art & handover',
        timeline: '16 – 20 weeks',
        idealFor: 'Private principals & flagship developers seeking single-point mastery',
        recommended: true,
        inclusions: [
          'Everything in Architectural & Bespoke Millwork',
          'Bespoke sofas, dining, all 4 bedroom suites, rugs & lighting fixtures',
          'Art curation, linen dressing, tableware & smart-home tuning',
          'Dedicated site director + white-glove move-in ready handover',
        ],
      },
    ],
    phases: [
      {
        step: 'Phase 01',
        weeks: 'Weeks 1 – 4',
        title: 'Architectural audit & 3D concept',
        detail: 'Circulation flow, HVAC/lighting coordination, stone slab selection and 3D walkthroughs.',
      },
      {
        step: 'Phase 02',
        weeks: 'Weeks 5 – 13',
        title: 'Site build & bespoke fabrication',
        detail: 'Stone masonry, acoustic ceiling/panelling and custom European-hardware millwork.',
      },
      {
        step: 'Phase 03',
        weeks: 'Weeks 14 – 20',
        title: 'FF&E placement & private handover',
        detail: 'Custom furniture installation, art hanging, smart dimming calibration and private tour.',
      },
    ],
    proofQuote: {
      quote:
        'They understood the architectural scale immediately — the stone work, joinery alignment and lighting mood across all four suites felt museum-quiet yet completely warm to live in.',
      author: 'Elena & Marcus V.',
      role: '4 BHK Penthouse Clients, Lisbon',
      result: '2,900 sq ft Penthouse · Full turnkey handover',
      image: IMAGES.clientKerry,
      imageAlt: 'Client portrait for 4 BHK penthouse review',
    },
    faqs: [
      {
        q: 'Can you coordinate directly with our structural architect or builder during construction?',
        a: 'Yes. On 4 BHK homes and penthouses, joining early lets us align recessed curtain tracks, floor boxes, concealed AC vents and plumbing risers before concrete or drywall closes.',
      },
      {
        q: 'How are stone slabs, lighting and bespoke furniture sourced?',
        a: 'We shortlist physical stone slabs, timber veneers and fabric cuttings for in-person sign-off, manage vendor procurement transparently, and inspect every custom piece prior to delivery.',
      },
      {
        q: 'Who oversees daily execution on a 16–20 week 4 BHK build?',
        a: 'A senior project lead oversees daily site progress with weekly photographic logs, while our design principal leads all material, lighting and styling reviews in person.',
      },
    ],
  },
};
