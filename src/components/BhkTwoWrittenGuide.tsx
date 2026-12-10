import type { PageRoute } from '../data/atelierData';

interface BhkTwoWrittenGuideProps {
  onNavigate: (page: PageRoute, sectionId?: string) => void;
}

export function BhkTwoWrittenGuide({ onNavigate }: BhkTwoWrittenGuideProps) {
  return (
    <section id="two-bhk-guide" className="bg-secondary">
      <div className="mx-auto max-w-[1240px] px-5 py-14 md:px-8 md:py-20 lg:px-0">
        <article className="mx-auto max-w-[1040px] rounded-[20px] border border-white/10 bg-white/5 px-6 py-8 md:px-12 md:py-12">
          <h2 className="font-display text-[30px] font-semibold leading-[1.15] text-foreground md:text-[40px]">
            2 BHK Interior Design in Jaipur
          </h2>
          <p className="mt-5 text-[15px] leading-[1.85] text-muted-foreground">
            Cinecore Interiors specialises in 2 BHK interior design. We can create highly functional, and well structured interiors to suit your property, along with your way of life and financial constraints. This includes kitchens, wardrobes and furnishings for the living area together with lighting and even full interior design services.
          </p>
          <p className="mt-4 text-[15px] leading-[1.85] text-muted-foreground">
            We can provide you with basic interior services or fully manage your 2 BHK interior design including advising on functional design, and appropriate materials and colour schemes. An outline of work is given to you and then a detailed cost quotation is produced. Works can then be carried out.
          </p>

          <div className="mt-10 border-t border-white/10 pt-8">
            <h3 className="font-display text-[22px] font-semibold leading-[1.2] text-foreground md:text-[28px]">
              2 BHK Interior Design Services in Jaipur
            </h3>
            <p className="mt-4 text-[15px] leading-[1.85] text-muted-foreground">
              We are able to provide sectional interior design and optimise the space available. An overall theme is also maintained.
            </p>
            <div className="mt-6 space-y-6 text-[15px] leading-[1.85] text-muted-foreground">
              <div>
                <h4 className="font-display text-[18px] font-semibold leading-[1.25] text-foreground">
                  Living and Dining Room Design
                </h4>
                <p className="mt-2">
                  Our service includes designing a cosy living area, including television, wall and furniture design, as well as storage and lighting. We can then design and optimise a dining section.
                </p>
              </div>
              <div>
                <h4 className="font-display text-[18px] font-semibold leading-[1.25] text-foreground">
                  Modular Kitchen Design
                </h4>
                <p className="mt-2">
                  Our kitchen design can be personalised to suit both your cooking and storage needs. We can advise on modular storage, upper shelving, worktops and splashbacks as well as functional work areas.
                </p>
              </div>
              <div>
                <h4 className="font-display text-[18px] font-semibold leading-[1.25] text-foreground">
                  Master Bedroom Interior Design
                </h4>
                <p className="mt-2">
                  We can design additional storage in your master bedroom in the form of bespoke wardrobes, bed head panels, side tables and a make-up/dressing station. Lighting can also be designed to match the theme.
                </p>
              </div>
              <div>
                <h4 className="font-display text-[18px] font-semibold leading-[1.25] text-foreground">
                  Second Bedroom
                </h4>
                <p className="mt-2">
                  This can be designed as a guest room, child’s room and/or study. Appropriate furniture and storage is then chosen for the room.
                </p>
              </div>
              <div>
                <h4 className="font-display text-[18px] font-semibold leading-[1.25] text-foreground">
                  Bathroom and Storage
                </h4>
                <p className="mt-2">
                  If required, we can design bathroom storage and vanity, as well as mirrors and other bathroom items to fit in with your interior scheme.
                </p>
              </div>
            </div>
          </div>

          <div className="mt-10 border-t border-white/10 pt-8">
            <h3 className="font-display text-[22px] font-semibold leading-[1.2] text-foreground md:text-[28px]">
              2 BHK Interior Design Packages
            </h3>
            <p className="mt-4 text-[15px] leading-[1.85] text-muted-foreground">
              Select a package to reflect the areas of your property that you wish to redesign.
            </p>
            <h4 className="mt-6 font-display text-[18px] font-semibold leading-[1.25] text-foreground">
              Essential Fit-Out
            </h4>
            <p className="mt-2 text-[15px] leading-[1.85] text-muted-foreground">
              For those wishing to only redesign core areas within their property.
            </p>
            <p className="mt-4 text-[15px] leading-[1.85] text-muted-foreground">
              Items typically designed and installed:
            </p>
            <ul className="mt-4 list-inside list-disc space-y-3 text-[15px] leading-[1.8] text-muted-foreground">
              <li>Kitchen and kitchen cabinets</li>
              <li>Bedrooms wardrobes</li>
              <li>Television unit and additional storage</li>
              <li>Basic lighting and core interior features</li>
              <li>Materials and finishes</li>
            </ul>
            <h4 className="mt-8 font-display text-[18px] font-semibold leading-[1.25] text-foreground">
              Complete 2 BHK Turnkey Interiors
            </h4>
            <p className="mt-2 text-[15px] leading-[1.85] text-muted-foreground">
              For those wanting to redesign all areas within their 2 BHK property to ensure a cohesive interior scheme.
            </p>
            <p className="mt-4 text-[15px] leading-[1.85] text-muted-foreground">
              Typically designed and installed:
            </p>
            <ul className="mt-4 list-inside list-disc space-y-3 text-[15px] leading-[1.8] text-muted-foreground">
              <li>Living and dining areas</li>
              <li>Modular kitchen</li>
              <li>Master bedroom and second bedroom</li>
              <li>Wardrobes and storage</li>
              <li>Furniture</li>
              <li>Lighting, walls and décor</li>
              <li>Coherent design and installation</li>
            </ul>
            <p className="mt-4 text-[15px] leading-[1.85] text-muted-foreground">
              Items included will depend on your requirements and material choices. An itemised quotation is produced detailing all agreed design, material and installation related information.
            </p>
          </div>

          <div className="mt-10 border-t border-white/10 pt-8">
            <h3 className="font-display text-[22px] font-semibold leading-[1.2] text-foreground md:text-[28px]">
              What is Involved Within 2 BHK Interior Design?
            </h3>
            <p className="mt-4 text-[15px] leading-[1.85] text-muted-foreground">
              Our design and installation service can involve:
            </p>
            <ul className="mt-4 list-inside list-disc space-y-3 text-[15px] leading-[1.8] text-muted-foreground">
              <li>Area and layout design</li>
              <li>2D and 3D design</li>
              <li>Modular kitchen and wardrobe design</li>
              <li>Furniture and storage design</li>
              <li>Material, colour and finish choices</li>
              <li>Lighting and electrical outlets</li>
              <li>Installation design drawings</li>
              <li>Installation of agreed interior design items</li>
            </ul>
            <p className="mt-4 text-[15px] leading-[1.85] text-muted-foreground">
              Items involved will vary depending on the package and related services that you wish to have undertaken.
            </p>
          </div>

          <div className="mt-10 border-t border-white/10 pt-8">
            <h3 className="font-display text-[22px] font-semibold leading-[1.2] text-foreground md:text-[28px]">
              2 BHK Interior Design Cost – Jaipur
            </h3>
            <p className="mt-4 text-[15px] leading-[1.85] text-muted-foreground">
              Your apartment size, number of property areas to be redesigned, together with material, furniture and installation related choices, will determine the 2 BHK interior design cost in Jaipur.
            </p>
            <p className="mt-4 text-[15px] leading-[1.85] text-muted-foreground">
              We analyse:
            </p>
            <ul className="mt-4 list-inside list-disc space-y-3 text-[15px] leading-[1.8] text-muted-foreground">
              <li>Size and design of modular kitchen</li>
              <li>Number and design of wardrobes</li>
              <li>Furniture and storage type</li>
              <li>Material and finish quality</li>
              <li>Lighting, ceiling and wall design</li>
              <li>Installation and design scale</li>
            </ul>
            <p className="mt-4 text-[15px] leading-[1.85] text-muted-foreground">
              We do not provide a standard package cost. Rather we produce an itemised quotation which reflects your particular needs so you can fully understand what and how much your interior design service will involve.
            </p>
          </div>

          <div className="mt-10 border-t border-white/10 pt-8">
            <h3 className="font-display text-[22px] font-semibold leading-[1.2] text-foreground md:text-[28px]">
              Our 2 BHK Interior Design Service
            </h3>
            <ol className="mt-5 list-inside list-decimal space-y-4 text-[15px] leading-[1.8] text-muted-foreground">
              <li><span className="font-semibold text-foreground">Consultation</span><br />We analyse your way of life, favoured design style and budget to establish your 2 BHK property requirements.</li>
              <li><span className="font-semibold text-foreground">Area Design</span><br />We examine your property floor plan and design ideal furniture, storage and area layouts for your property, taking into account available areas.</li>
              <li><span className="font-semibold text-foreground">Design and Material Choices</span><br />Design, 2D and 3D design and material choices are made for your agreed areas.</li>
              <li><span className="font-semibold text-foreground">Quotation</span><br />You are provided with information regarding the design, materials and an itemised quotation for your approval.</li>
              <li><span className="font-semibold text-foreground">Installation</span><br />Agreed interior design items are then installed in line with your agreed design brief and timescale.</li>
            </ol>
          </div>

          <div className="mt-10 border-t border-white/10 pt-8">
            <h3 className="font-display text-[22px] font-semibold leading-[1.2] text-foreground md:text-[28px]">
              Why Choose Cinecore Interiors for 2 BHK Interior Design?
            </h3>
            <p className="mt-4 text-[15px] leading-[1.85] text-muted-foreground">
              Whilst good-looking furniture and materials are integral to a well-designed 2 BHK property, it is also important to effectively design areas, and to have appropriate storage. In addition, internal areas must be designed cohesively.
            </p>
            <p className="mt-4 text-[15px] leading-[1.85] text-muted-foreground">
              At Cinecore Interiors we:
            </p>
            <ul className="mt-4 list-inside list-disc space-y-3 text-[15px] leading-[1.8] text-muted-foreground">
              <li>Create area specific designs, informed by available areas</li>
              <li>Design effective storage and furniture</li>
              <li>Choose suitable materials and finishes</li>
              <li>Specify a clear brief and cost for your project</li>
              <li>Design and install in a cohesive manner</li>
            </ul>
          </div>

          <div className="mt-10 border-t border-white/10 pt-8">
            <h3 className="font-display text-[22px] font-semibold leading-[1.2] text-foreground md:text-[28px]">
              Commonly Asked Questions
            </h3>
            <div className="mt-5 space-y-6 text-[15px] leading-[1.8] text-muted-foreground">
              <div>
                <h4 className="font-semibold text-foreground">1. What does 2 BHK interior design involve?</h4>
                <p className="mt-2">Generally, 2 BHK interior design can involve designing living areas, modular kitchens, bedroom wardrobes, furniture, lighting and storage. Specific items involved will depend on your chosen package.</p>
              </div>
              <div>
                <h4 className="font-semibold text-foreground">2. How much does 2 BHK interior design cost in Jaipur?</h4>
                <p className="mt-2">This is influenced by factors including materials, furniture and both property area and installation related requirements. Contact Cinecore Interiors to obtain an itemised quotation for your property.</p>
              </div>
              <div>
                <h4 className="font-semibold text-foreground">3. Can I just have a modular kitchen and wardrobes designed?</h4>
                <p className="mt-2">Yes. An essential fit-out package can be selected which involves design of specific core areas.</p>
              </div>
              <div>
                <h4 className="font-semibold text-foreground">4. Can my second bedroom be designed as a study?</h4>
                <p className="mt-2">Yes. This can be done, alongside, or in place of, designing your second bedroom as a guest room, child’s room and/or a combination of these, depending on your requirements.</p>
              </div>
              <div>
                <h4 className="font-semibold text-foreground">5. Do you offer 2D and 3D design services?</h4>
                <p className="mt-2">Depending on your project brief, 2D and/or 3D design can be provided.</p>
              </div>
              <div>
                <h4 className="font-semibold text-foreground">6. How do I obtain a quotation?</h4>
                <p className="mt-2">Please provide us with your property floor plan, property location, area requirements and favoured design style. We can then analyse your project brief and produce an itemised quotation.</p>
              </div>
            </div>
          </div>

          <div className="mt-10 border-t border-white/10 pt-8">
            <h3 className="font-display text-[22px] font-semibold leading-[1.2] text-foreground md:text-[28px]">
              Design Your 2 BHK Property with Cinecore Interiors
            </h3>
            <p className="mt-4 text-[15px] leading-[1.85] text-muted-foreground">
              Are you ready to design your 2 BHK property in Jaipur? Please provide Cinecore Interiors with your property floor plan and requirements. We can then analyse your favoured design style, together with your essential and turnkey property design requirements, to produce a design proposal for your property, which will fit both your property and budget.
            </p>
            <p className="mt-4 text-[15px] leading-[1.85] text-muted-foreground">
              <a href="/contact/" onClick={(event) => { event.preventDefault(); onNavigate('contact'); }} className="font-semibold text-primary underline underline-offset-4">Contact Cinecore Interiors today to talk through your 2 BHK interior design requirements.</a>
            </p>
          </div>
        </article>
      </div>
    </section>
  );
}
