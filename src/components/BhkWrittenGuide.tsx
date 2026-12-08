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
            Interior Designing of 1BHK apartment of carpet area 400-650 sq. ft. is all about making the most of every inch without blocking the light or a place to walk. Our interior designers create custom floor plans that reflect the way you live your life with modular storage multi-purpose furniture and durable finishes that fit your budget. Before production starts you look over a full 3D layout and an itemized bill of quantities (BOQ). This way you know exactly how it will look and how much it will cost in the end.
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
              1BHK Interior Design Cost and Pricing
            </h3>
            <p className="mt-4 text-[15px] leading-[1.85] text-muted-foreground">
              In India, the cost of 1BHK interior design usually varies between ₹2.5 lakh and ₹6.5 lakh, inclusive of design as well as execution. The exact pricing would depend upon various considerations like carpet area, project requirements, location, material and type of finish chosen.
            </p>
            <p className="mt-4 text-[15px] leading-[1.85] text-muted-foreground">
              Simple modular interiors that come with laminate finishes will start from ₹2.5 lakh onwards. More complicated projects which involve full home woodwork, false ceiling, acrylic shutters and wall decoration panels, would normally cost anything between ₹4.5 lakh and ₹6.5 lakh.
            </p>
            <p className="mt-4 text-[15px] leading-[1.85] text-muted-foreground">
              The above-mentioned costings are indicative only and not quotations. Your exact quotation would have to list out a detailed module-wise bill of quantities for every component along with its board quality and thickness, type of laminate code number and hardware specification.
            </p>
          </div>

          <div className="mt-10 border-t border-white/10 pt-8">
            <h3 className="font-display text-[22px] font-semibold leading-[1.2] text-foreground md:text-[28px]">
              1BHK Interior Design Packages
            </h3>
            <p className="mt-4 text-[15px] leading-[1.85] text-muted-foreground">
              Choose your 1 BHK interior design package based on how much personalization your flat needs - &amp; ensuring you have all the woodwork and customization details ironed out with your Bill Of Quantities (BOQ) : Confirming all the specifications like board thickness, manufacturer, and certifications in your BOQ are a must:
            </p>
            <ul className="mt-5 space-y-3 text-[15px] leading-[1.8] text-muted-foreground">
              <li>Essential Package (Rupees 2.5L to 3.5L): This package includes a modular kitchen (basics + wall units), one sliding wardrobe, TV stand and a matte laminate finish using just 1mm thick laminate on MR grade plywood in the dry areas of your flat. Thats it.</li>
              <li>Standard Package (Rupees 3.5L to 5L): You get a full modular kitchen made using quality BWR plywood, wardrobe in your bedroom with loft storage, hydraulic queen bed, shoe rack in the foyer, some extra storage in the living room &amp; a Gypsum false ceiling added to the lot.</li>
              <li>Premium Package (Rupees 5L to 6.5L+): This top of the line package will give you top to bottom woodwork with use of BWP plywood in zones where you have kitchen &amp; BWR in all dry areas. It also includes High gloss acrylic or PU finishes for an upgraded look, top brand soft close drawer channels &amp; even accent wall paneling . We'll also sort you out with some ambient lighting.</li>
            </ul>
          </div>

          <div className="mt-10 border-t border-white/10 pt-8">
            <h3 className="font-display text-[22px] font-semibold leading-[1.2] text-foreground md:text-[28px]">
              What's Included in Our Packages?
            </h3>
            <p className="mt-4 text-[15px] leading-[1.85] text-muted-foreground">
              All end-to-end interior design and build projects are generally delivered within 30-45 days (from 3D design confirmation and initial deposit) comprising:
            </p>
            <ul className="mt-5 list-inside list-disc space-y-3 text-[15px] leading-[1.8] text-muted-foreground">
              <li>Survey and 2D plan</li>
              <li>Design and photo-realistic 3D visualisations</li>
              <li>Factory made, plywood panel sections with PVC trim</li>
              <li>Re-wiring suspended ceiling and LED lighting</li>
              <li>Post-installation thorough cleaning together with a documentation of warranty information for both modular timber and brand fittings (as detailed in your final BOQ)</li>
            </ul>
          </div>

          <div className="mt-10 border-t border-white/10 pt-8">
            <h3 className="font-display text-[22px] font-semibold leading-[1.2] text-foreground md:text-[28px]">
              Factors Affecting Interior Design Cost
            </h3>
            <p className="mt-4 text-[15px] leading-[1.85] text-muted-foreground">
              The following affect 1BHK cost:
            </p>
            <ul className="mt-5 list-inside list-disc space-y-3 text-[15px] leading-[1.8] text-muted-foreground">
              <li>Area and height – More linear feet of joinery and fixing is required in larger flats.</li>
              <li>Board and surface – Wet area BWP board is more expensive than MR and BWR boards (used in dry areas). Likewise, high quality board such as acrylic and PU is pricier than basic matt laminated board.</li>
              <li>Fixings – Twin boxes, hydraulic extension hinges and self-closing hinges are robust features which add to cost.</li>
              <li>Civil engineering and ceiling – False ceilings, electrical re-wiring and bathroom unit improvement all add to the basic joinery cost.</li>
            </ul>
          </div>

          <div className="mt-10 border-t border-white/10 pt-8">
            <h3 className="font-display text-[22px] font-semibold leading-[1.2] text-foreground md:text-[28px]">
              Our Interior Design Process
            </h3>
            <p className="mt-4 text-[15px] leading-[1.85] text-muted-foreground">
              Below is our 6 stage process:
            </p>
            <ol className="mt-5 list-inside list-decimal space-y-3 text-[15px] leading-[1.8] text-muted-foreground">
              <li>Consultation – Provide your plans, storage requirements and budget.</li>
              <li>Survey – Laser survey of walls, beams, pipework and switch boards.</li>
              <li>Design – Confirm 2D and 3D designs including room arrangements and colour schemes.</li>
              <li>BOQ – Assess a firm quotation that includes information on ply type, supplier, board thickness, laminates and brand names of fixings along with delivery dates.</li>
              <li>Production – Panels are automatically cut and trimmed within our factory. This minimises on site noise and mess.</li>
              <li>Installation &amp; Delivery – Installation, problem checking and delivery.</li>
            </ol>
          </div>

          <div className="mt-10 border-t border-white/10 pt-8">
            <h3 className="font-display text-[22px] font-semibold leading-[1.2] text-foreground md:text-[28px]">
              Why Choose Our Designers?
            </h3>
            <p className="mt-4 text-[15px] leading-[1.85] text-muted-foreground">
              Excellent 1bhk design focuses on usability and optimises interior space. Each wardrobe, kitchen and passage is carefully measured to meet typical Indian storage requirements. Laminate is sampled and 3d imagery and a line-by-line quotation are provided for your approval. Our manufacturing processes ensure accurate quality; regular on-site rechecks occur and there is also recorded documentation of after-sales service for modular items.
            </p>
          </div>

          <div className="mt-10 border-t border-white/10 pt-8">
            <h3 className="font-display text-[22px] font-semibold leading-[1.2] text-foreground md:text-[28px]">
              Our 1BHK Interior Design Projects
            </h3>
            <p className="mt-4 text-[15px] leading-[1.85] text-muted-foreground">
              Analyse our realised 1bhk projects to investigate how varied floor layouts maximise space and define kitchen functionality together with optimising daylight ingress. Examining project realisations effectively demonstrates how functional design can widen elongated living areas and small bedrooms.
            </p>
          </div>

          <div className="mt-10 border-t border-white/10 pt-8">
            <h3 className="font-display text-[22px] font-semibold leading-[1.2] text-foreground md:text-[28px]">
              Book Your Free Design Consultation
            </h3>
            <p className="mt-4 text-[15px] leading-[1.85] text-muted-foreground">
              Planning your 1BHK flat interior design? Send us your floor plan to get custom layout options, a free 3D preview, and a transparent cost estimate.{' '}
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
