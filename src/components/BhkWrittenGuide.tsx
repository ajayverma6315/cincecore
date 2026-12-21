import { Plus } from 'lucide-react';
import type { PageRoute } from '../data/atelierData';

interface BhkWrittenGuideProps {
  onNavigate?: (page: PageRoute, sectionId?: string) => void;
}

const COST_ROWS = [
  {
    category: 'Modular Kitchen',
    range: '₹1.2L – ₹2.4L',
    affects: 'L-shaped vs parallel length, corner units, tandem drawers, quartz vs granite',
  },
  {
    category: 'Bedroom Wardrobe & Loft',
    range: '₹55,000 – ₹1.1L',
    affects: 'Sliding vs swing doors, ceiling height, internal drawers & board grade',
  },
  {
    category: 'Living Room, TV & Entryway',
    range: '₹45,000 – ₹90,000',
    affects: 'Wall-mounted TV console, shoe/foyer unit, fold-away study desk',
  },
  {
    category: 'False Ceiling & Lighting',
    range: '₹75 – ₹125 / sq ft',
    affects: 'Gypsum ceiling, cove LED strips, spotlights & wiring',
  },
  {
    category: 'Loose Furniture (Turnkey)',
    range: '₹1.1L – ₹1.8L',
    affects: 'Hydraulic storage bed, 2.5-seater sofa, compact dining & curtains/blinds',
  },
];

const GUIDE_FAQS = [
  {
    q: 'What is the average 1 BHK interior design cost in Jaipur in 2027?',
    a: 'A Core Joinery & Kitchen package typically starts around ₹2.5L–₹4.2L, while a Complete 1 BHK Turnkey package ranges from ₹4.2L–₹6.5L, depending on flat size (350–700 sq ft) and finish choices.',
  },
  {
    q: 'How long does a 1 BHK interior project take?',
    a: 'After 3D design and BOQ approval, Core Joinery & Kitchen takes 5–6 weeks, and Complete 1 BHK Turnkey takes 7–9 weeks.',
  },
  {
    q: 'How do I make sure the final work matches the 3D design?',
    a: 'We share physical material samples during sign-off and lock every brand, board thickness, and finish code inside your written itemised BOQ before factory production starts.',
  },
  {
    q: 'Can you fit a pooja unit, shoe rack, and work-from-home desk in a small 1 BHK?',
    a: 'Yes. By using wall-mounted pooja niches, slim entryway shoe consoles, and fold-down study desks, we fit all three without blocking walking space.',
  },
  {
    q: 'Do you design 1 BHK flats for rental or Airbnb use in Jaipur?',
    a: 'Yes. Our Core Joinery & Kitchen package is built specifically for landlords and investors who want durable, low-maintenance, fixed-price interiors.',
  },
];

export function BhkWrittenGuide(_props: BhkWrittenGuideProps) {
  return (
    <section id="one-bhk-guide" className="bg-secondary">
      <div className="mx-auto max-w-[1240px] px-5 py-14 md:px-8 md:py-20 lg:px-0">
        <article className="mx-auto max-w-[1040px] rounded-[20px] border border-white/10 bg-white/5 px-6 py-8 md:px-12 md:py-12">
          <h2 className="font-display text-[30px] font-semibold leading-[1.15] text-foreground md:text-[40px]">
            1BHK Flat Interior Design
          </h2>
          <p className="mt-5 text-[15px] leading-[1.85] text-muted-foreground">
            A 1 BHK needs room to move and storage that fits the way you live. For homes with a footprint of 350–700 sq ft, we plan furniture, kitchen and wardrobe storage around the available layout. You review the 3D plan and itemised Bill of Quantities (BOQ) before work begins.
          </p>

          <div className="mt-10 border-t border-white/10 pt-8">
            <h3 className="font-display text-[22px] font-semibold leading-[1.2] text-foreground md:text-[28px]">
              Small 1 BHK Interior Design: Maximize Space Room by Room
            </h3>
            <p className="mt-4 text-[15px] leading-[1.85] text-muted-foreground">
              Although you may live in a small house, with some clever design, organisation and matching décor, it is possible to create a light, cosy and uncluttered 1 BHK property. Here is how we design each room of your flat around real daily habits:
            </p>
            <ul className="mt-5 list-inside list-disc space-y-3 text-[15px] leading-[1.8] text-muted-foreground">
              <li>
                <strong className="text-foreground">Living &amp; dining:</strong> Wall-mounted TV consoles with concealed wiring, nested coffee tables, a compact 2.5-seater sofa, and wall-mounted folding dining or study tables keep walkways clear when not in use.
              </li>
              <li>
                <strong className="text-foreground">Bedroom storage:</strong> Hydraulic lift-up beds paired with full-height sliding wardrobes and overhead lofts (sized to your ceiling height and room layout) increase available storage without swing-door clearance issues. Wall-mounted reading lights keep compact bedside tables free.
              </li>
              <li>
                <strong className="text-foreground">Kitchen layout:</strong> L-shaped or parallel modular kitchens—configured to your available wall length and counter depth—with corner carousel units, deep tandem drawers, and pull-out pantries keep countertops clutter-free. Durable quartz or granite tops and built-in microwave/chimney slots handle daily Indian cooking easily.
              </li>
              <li>
                <strong className="text-foreground">Compact bathroom (35–50 sq ft):</strong> A toughened glass shower partition separates dry and wet zones. Floating under-basin vanity drawers, recessed mirror cabinets, and anti-skid matte porcelain tiles keep the bathroom bright, safe, and easy to clean.
              </li>
              <li>
                <strong className="text-foreground">Entryway &amp; pooja storage:</strong> A slim 10–12 inch shoe console with a key drop near the main door, plus a compact wall-mounted pooja/mandir niche with drawer storage, ensures everyday Indian essentials never crowd your living room.
              </li>
              <li>
                <strong className="text-foreground">Light &amp; colour:</strong> Matte off-white, warm beige, or pastel laminates paired with layered warm recessed LED and cove lights make compact rooms feel broader and brighter.
              </li>
            </ul>
          </div>

          <div className="mt-10 border-t border-white/10 pt-8">
            <h3 className="font-display text-[22px] font-semibold leading-[1.2] text-foreground md:text-[28px]">
              1 BHK Interior Design Cost in Jaipur (2027 Guide)
            </h3>
            <p className="mt-4 text-[15px] leading-[1.85] text-muted-foreground">
              There is no single price for every 1 BHK. The cost depends on the flat layout, the work included, and the materials and finishes you choose.
            </p>
            <ul className="mt-5 list-inside list-disc space-y-3 text-[15px] leading-[1.8] text-muted-foreground">
              <li>
                <strong className="text-foreground">Flat size and layout</strong> affect how much furniture and storage will fit (typically 350–700 sq ft).
              </li>
              <li>
                <strong className="text-foreground">Selected scope of work:</strong> Kitchen, wardrobes, loose furniture, false ceiling, and lighting all change the total budget.
              </li>
              <li>
                <strong className="text-foreground">Material &amp; hardware choices:</strong> ISI-mark BWR/BWP plywood or HDHMR boards, matte laminate vs acrylic finishes, countertop stone, and soft-close hardware affect the final price.
              </li>
              <li>
                <strong className="text-foreground">Site conditions:</strong> Extra electrical, plumbing, dismantling, or civil work can change the quote.
              </li>
            </ul>
            <p className="mt-5 text-[15px] leading-[1.85] text-muted-foreground">
              In Jaipur, 1 BHK interior rates generally fall between <strong className="text-foreground">₹1,100 and ₹2,800+ per sq ft</strong> depending on the finish grade.
            </p>

            {/* Desktop table */}
            <div className="mt-6 hidden overflow-x-auto rounded-[14px] border border-white/15 md:block">
              <table className="w-full border-collapse text-left text-[14px]">
                <thead>
                  <tr className="border-b border-white/15 bg-white/10 text-foreground">
                    <th className="px-4 py-3 font-semibold">Work Category</th>
                    <th className="px-4 py-3 font-semibold">Typical 2027 Cost Range</th>
                    <th className="px-4 py-3 font-semibold">What Affects the Price</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-white/10 text-muted-foreground">
                  {COST_ROWS.map((row) => (
                    <tr key={row.category}>
                      <td className="px-4 py-3 font-medium text-foreground">{row.category}</td>
                      <td className="whitespace-nowrap px-4 py-3 font-medium text-foreground">{row.range}</td>
                      <td className="px-4 py-3">{row.affects}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            {/* Mobile stacked cards */}
            <div className="mt-6 space-y-3 md:hidden">
              {COST_ROWS.map((row) => (
                <div
                  key={row.category}
                  className="rounded-[12px] border border-white/15 bg-white/5 p-4 text-[13.5px]"
                >
                  <div className="flex flex-wrap items-baseline justify-between gap-2">
                    <p className="font-semibold text-foreground">{row.category}</p>
                    <p className="font-semibold text-primary">{row.range}</p>
                  </div>
                  <p className="mt-1.5 leading-[1.6] text-muted-foreground">{row.affects}</p>
                </div>
              ))}
            </div>

            <p className="mt-5 text-[15px] leading-[1.85] text-muted-foreground">
              Your itemised BOQ lists every agreed material, brand, finish code, and cost (with applicable GST clarity) before production begins, so you can review the full scope before it is final.
            </p>
          </div>

          <div className="mt-10 border-t border-white/10 pt-8">
            <h3 className="font-display text-[22px] font-semibold leading-[1.2] text-foreground md:text-[28px]">
              How the Two 1 BHK Packages Differ
            </h3>
            <p className="mt-4 text-[15px] leading-[1.85] text-muted-foreground">
              We offer two clear execution options depending on whether you need fixed essentials or a completely move-in-ready home:
            </p>
            <ul className="mt-5 list-inside list-disc space-y-3 text-[15px] leading-[1.8] text-muted-foreground">
              <li>
                <strong className="text-foreground">Core Joinery &amp; Kitchen (5–6 Weeks | Typical guide: ₹2.5L – ₹4.2L):</strong> Covers the fixed interiors listed in its package—2D/3D design, modular kitchen with tall pantry and quartz top, full-height sliding wardrobe (7&apos;×7&apos;) with loft, TV unit, slim foyer console, false ceiling accents, lighting, and moisture-resistant paint. Best for homeowners and landlords looking for durable, low-maintenance interiors without loose furniture.
              </li>
              <li>
                <strong className="text-foreground">Complete 1 BHK Turnkey (7–9 Weeks | Typical guide: ₹4.2L – ₹6.5L):</strong> Adds the furniture and furnishings listed there—hydraulic lift-up storage bed, side tables, 2.5-seater sofa, nesting coffee table, fold-down study desk, optional pooja niche, curtains/blinds, mirrors, dedicated project manager, and final deep-clean handover.
              </li>
            </ul>
            <p className="mt-4 text-[15px] leading-[1.85] text-muted-foreground">
              The itemised BOQ confirms your chosen work and materials before production starts.
            </p>
          </div>

          <div className="mt-10 border-t border-white/10 pt-8">
            <h3 className="font-display text-[22px] font-semibold leading-[1.2] text-foreground md:text-[28px]">
              Built for Jaipur Homes &amp; Local Climate
            </h3>
            <p className="mt-4 text-[15px] leading-[1.85] text-muted-foreground">
              We design and execute 1 BHK flats across Vaishali Nagar, Malviya Nagar, Mansarovar, Jagatpura, Raja Park, Nirman Nagar, Pratap Nagar, and Ajmer Road. Keeping Jaipur’s heat, dust, and hard water in mind, we recommend:
            </p>
            <ul className="mt-5 list-inside list-disc space-y-3 text-[15px] leading-[1.8] text-muted-foreground">
              <li>Termite &amp; moisture-resistant BWR/BWP plywood or HDHMR boards for kitchens, wardrobes, and vanities.</li>
              <li>Scratch-resistant matte laminates that wipe clean easily and hold up against daily dust.</li>
              <li>Factory-finished modular units with sealed edge-banding for accurate sizing and faster on-site installation.</li>
            </ul>
          </div>

          <div className="mt-10 border-t border-white/10 pt-8">
            <h3 className="font-display text-[22px] font-semibold leading-[1.2] text-foreground md:text-[28px]">
              Review the Plan Before Work Begins
            </h3>
            <p className="mt-4 text-[15px] leading-[1.85] text-muted-foreground">
              We share the 3D design, physical laminate and quartz finish samples, and the itemised BOQ for your review. The approved BOQ records the exact work, dimensions, and materials agreed for your home—so the final result matches the 3D plan.
            </p>
          </div>

          <div className="mt-10 border-t border-white/10 pt-8">
            <h3 className="font-display text-[22px] font-semibold leading-[1.2] text-foreground md:text-[28px]">
              Your 1 BHK Interior Journey: From Measurement to Handover
            </h3>
            <p className="mt-4 text-[15px] leading-[1.85] text-muted-foreground">
              Whether you are starting with a New Handover / Bare Shell flat, a Full Home Renovation, or a Developer Show Flat, we follow three clear phases:
            </p>
            <ul className="mt-5 list-inside list-disc space-y-3 text-[15px] leading-[1.8] text-muted-foreground">
              <li>
                <strong className="text-foreground">Phase 01 (Weeks 1–2) – Site Measurement, 3D Design &amp; BOQ Sign-Off:</strong> We measure every wall and beam, finalise furniture placement and finishes, and lock your 3D design and itemised BOQ.
              </li>
              <li>
                <strong className="text-foreground">Phase 02 (Weeks 3–5) – Factory Production &amp; On-Site Work:</strong> Electrical, plumbing, and false ceiling work progresses on-site while your modular kitchen and wardrobes are manufactured at the factory.
              </li>
              <li>
                <strong className="text-foreground">Phase 03 (Weeks 6–9) – Installation, Quality Check &amp; Handover:</strong> Furniture assembly, hardware testing, lighting setup, and snag checks are completed before a deep-clean handover.
              </li>
            </ul>
          </div>

          <div className="mt-10 border-t border-white/10 pt-8">
            <p className="eyebrow text-primary/70">FAQ</p>
            <h3 className="mt-3 font-display text-[22px] font-semibold leading-[1.2] text-foreground md:text-[28px]">
              Frequently Asked Questions
            </h3>
            <div className="mt-6">
              {GUIDE_FAQS.map((item) => (
                <details key={item.q} className="group border-b border-primary/20">
                  <summary className="flex cursor-pointer list-none items-center justify-between gap-6 py-5 text-left font-body text-[17px] font-normal text-foreground md:py-6 md:text-[19px]">
                    <span>{item.q}</span>
                    <Plus className="h-4 w-4 shrink-0 text-primary transition-transform duration-300 group-open:rotate-45" />
                  </summary>
                  <div className="max-w-[760px] pb-6 text-[14.5px] leading-[1.8] text-muted-foreground">
                    {item.a}
                  </div>
                </details>
              ))}
            </div>
          </div>
        </article>
      </div>
    </section>
  );
}
