import type { PageRoute } from '../data/atelierData';

interface BhkWrittenGuideProps {
  onNavigate: (page: PageRoute, sectionId?: string) => void;
}

export function BhkWrittenGuide({ onNavigate }: BhkWrittenGuideProps) {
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
              Small 1 BHK Interior Design Maximize Space Room by Room
            </h3>
            <p className="mt-4 text-[15px] leading-[1.85] text-muted-foreground">
              Although you may live in a small house, with some clever design, organisation and matching décor, it is possible to create a light, cosy and uncluttered 1 BHK property. This guide will show you how to do this within each room – the living room, bedroom, kitchen and bathroom.
            </p>
            <ul className="mt-5 space-y-3 text-[15px] leading-[1.8] text-muted-foreground">
              <li>Living &amp; dining: Wall-mounted TV consoles, nested coffee tables, and wall-mounted folding dining tables keep walkways clear when not in use.</li>
              <li>Bedroom storage: Hydraulic lift-up beds paired with full-height sliding wardrobes and overhead lofts (sized to your ceiling height and room layout) increase available storage without swing-door clearance issues.</li>
              <li>Kitchen layout: L-shaped or parallel modular kitchens—configured to your available wall length and counter depth—with corner carousel units and pull-out pantries keep countertops clutter-free.</li>
              <li>Light &amp; colour: Matte off-white, warm beige, or pastel laminates paired with warm recessed LED lights make compact rooms feel broader.</li>
            </ul>
          </div>

          <div className="mt-10 border-t border-white/10 pt-8">
            <h3 className="font-display text-[22px] font-semibold leading-[1.2] text-foreground md:text-[28px]">
              1 BHK Interior Design Cost in Jaipur
            </h3>
            <p className="mt-4 text-[15px] leading-[1.85] text-muted-foreground">
              There is no single price for every 1 BHK. The cost depends on the flat layout, the work included, and the materials and finishes you choose.
            </p>
            <ul className="mt-5 list-inside list-disc space-y-3 text-[15px] leading-[1.8] text-muted-foreground">
              <li>Flat size and layout affect how much furniture and storage will fit.</li>
              <li>The selected work matters: kitchen, wardrobes, loose furniture, ceiling and lighting can all change the scope.</li>
              <li>Board, hardware, countertop and finish choices affect the material cost.</li>
              <li>Extra electrical, plumbing or civil work can change the quote.</li>
            </ul>
            <p className="mt-4 text-[15px] leading-[1.85] text-muted-foreground">
              Your itemised BOQ lists the agreed work and materials before production begins, so you can review the scope before it is final.
            </p>
          </div>

          <div className="mt-10 border-t border-white/10 pt-8">
            <h3 className="font-display text-[22px] font-semibold leading-[1.2] text-foreground md:text-[28px]">
              How the Two 1 BHK Packages Differ
            </h3>
            <p className="mt-4 text-[15px] leading-[1.85] text-muted-foreground">
              Core Joinery &amp; Kitchen covers the fixed interiors listed in its package. Complete 1 BHK Turnkey adds the furniture and furnishings listed there. The itemised BOQ confirms your chosen work and materials before production starts.
            </p>
          </div>

          <div className="mt-10 border-t border-white/10 pt-8">
            <h3 className="font-display text-[22px] font-semibold leading-[1.2] text-foreground md:text-[28px]">
              Review the Plan Before Work Begins
            </h3>
            <p className="mt-4 text-[15px] leading-[1.85] text-muted-foreground">
              We share the 3D design, finish choices and itemised BOQ for your review. The approved BOQ records the work and materials agreed for your home.
            </p>
          </div>

          <div className="mt-10 border-t border-white/10 pt-8">
            <h3 className="font-display text-[22px] font-semibold leading-[1.2] text-foreground md:text-[28px]">
              Book Your Free Design Consultation
            </h3>
            <p className="mt-4 text-[15px] leading-[1.85] text-muted-foreground">
              Planning your 1 BHK interior? Share your floor plan and tell us which rooms you want to work on. We can discuss the scope and the next steps for your home.{' '}
              <a
                href="/contact/"
                onClick={(event) => {
                  event.preventDefault();
                  onNavigate('contact');
                }}
                className="font-semibold text-primary underline underline-offset-4"
              >
                Book your free consultation today
              </a>{' '}
              and plan your home with clarity
            </p>
          </div>
        </article>
      </div>
    </section>
  );
}
