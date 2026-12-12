import type { PageRoute } from '../data/atelierData';

interface BhkFourWrittenGuideProps {
  onNavigate: (page: PageRoute, sectionId?: string) => void;
}

type GuideBlock =
  | { type: 'h3' | 'h4'; text: string }
  | { type: 'p'; text: string }
  | { type: 'list'; items: string[] }
  | { type: 'contact' };

const blocks: GuideBlock[] = [
  { type: 'h3', text: 'Popular 4 BHK Designs (India)' },
  { type: 'p', text: 'Modern 4 BHK designs provide both function and style. The most suitable design for you will depend on your property’s floor plan and your family’s needs.' },
  { type: 'p', text: 'Popular design options include:' },
  { type: 'h4', text: 'Modern Minimalist Design' },
  { type: 'p', text: 'Minimalist designs typically use plain décor and light colours. They can be used to create a peaceful and well organised environment within larger properties.' },
  { type: 'h4', text: 'Contemporary Design' },
  { type: 'p', text: 'This design style uses modern furniture and matching colours. It is ideal for those wishing to create a fashionable, yet functional, home.' },
  { type: 'h4', text: 'Luxury Design' },
  { type: 'p', text: 'Luxury designs often incorporate bespoke furniture and high quality items. Additional luxury items can be introduced into key areas such as the living room, master bedroom and dining room.' },
  { type: 'h4', text: 'Indian Traditional and Modern Design' },
  { type: 'p', text: 'Merge Indian traditional design with contemporary styles. Items such as wooden furniture, lighting and traditional art can be incorporated into your home to add interest. You can also create a special area for prayer (puja).' },

  { type: 'h3', text: 'Designing 4 BHK Rooms' },
  { type: 'p', text: 'Different rooms in a 4 bedroom property serve different functions. Thoughtful planning of each room aids in creating a well organised and pleasant home environment.' },
  { type: 'h4', text: 'Living Room' },
  { type: 'p', text: 'Used for both family and visitor use, the living room should be designed to provide a good area for seating.' },
  { type: 'p', text: 'Consider adding:' },
  { type: 'list', items: ['A suitable sofa (and additional seating).', 'Modern TV unit (with storage facilities).', 'An interesting wall (possibly incorporating wood).', 'Multiple light fittings.', 'A central table – to complement the living room.'] },
  { type: 'p', text: 'Avoid over-filling your living room – always allowing room to move around freely.' },
  { type: 'h4', text: 'Master Bedroom' },
  { type: 'p', text: 'Provide a comfortable and private area for the master bedroom. Additional storage facilities should also be incorporated.' },
  { type: 'p', text: 'Customised beds (with suitable headboards), tall wardrobes and side tables are ideal. Where possible add extra facilities such as a dressing area and/or a small sitting area.' },
  { type: 'p', text: 'Use light colours and install good quality lighting to help create a soothing environment.' },
  { type: 'h4', text: 'Children’s Bedroom' },
  { type: 'p', text: 'Design children’s bedrooms to be both functional and comfortable.' },
  { type: 'p', text: 'Add a bed, study desk and storage (for books and other items). Choose hard wearing furniture and colours appropriate for your child’s age and likes. Again, ensure there is adequate room for children to move around.' },
  { type: 'h4', text: 'Guest Bedroom' },
  { type: 'p', text: 'Design a guest bedroom to be both comfortable and inviting. Avoid over-decorating.' },
  { type: 'p', text: 'Essential items to add include – a bed, wardrobe, side tables, a mirror and appropriate lighting. Again, ensure that there is enough storage space to accommodate guests.' },
  { type: 'h4', text: 'Parents’ Bedroom' },
  { type: 'p', text: 'For parents, good design should ensure easy access and allow easy movement around the room.' },
  { type: 'p', text: 'Provide comfortable furnishings. Ensure wardrobes are at a suitable height. Avoid adding extra furniture which hampers movement.' },
  { type: 'h4', text: 'Modular Kitchen' },
  { type: 'p', text: 'A well-designed modular kitchen will help to simplify cooking. Popular kitchen shapes include L, U and parallel forms – again, the most appropriate shape will depend on your property’s available space.' },
  { type: 'p', text: 'Choose durable work tops. Install easy to clean cupboards. Provide sufficient drawer space. Add suitable lighting.' },
  { type: 'h4', text: 'Dining Area' },
  { type: 'p', text: 'Ensure easy access from both the kitchen and living room to the dining area.' },
  { type: 'p', text: 'Add a dining table (ensuring there is sufficient room to move around). Additional items to add include light fittings and a crockery cupboard. Simple wall décor can also be added.' },
  { type: 'h4', text: 'Puja Room & Balcony' },
  { type: 'p', text: 'Where possible, create a small mandir (prayer area) with suitable lighting and storage facilities for your puja room. For balconies, add comfortable seating and planters. Weatherproof furniture can also be installed to create a pleasant outdoor area for relaxing.' },

  { type: 'h3', text: 'Planning a 4 BHK House' },
  { type: 'p', text: 'Before choosing furnishings and décor for your home, consider the following when planning your 4 BHK house design:' },
  { type: 'list', items: ['Position of Bedrooms – aim to locate bedrooms in more secluded parts of your property (wherever possible) to provide greater privacy.', 'Linkage – ensure easy access between key areas including the living room, dining area and kitchen.', 'Light – effectively utilise windows and/or balconies to allow natural light into your property.', 'Access – consider how guests and family will access bedrooms when planning their layout.', 'Storage – add storage facilities (wardrobes etc.) but avoid making rooms feel cramped.', 'Movement – allow enough space to move around beds, dining tables and wardrobes etc.'] },

  { type: 'h3', text: '4 BHK Flat and House Designs' },
  { type: 'p', text: 'Both 4 BHK flats and houses require specific planning considerations.' },
  { type: 'h4', text: '4 BHK Flat' },
  { type: 'p', text: 'Generally, interiors of apartments need to fit around a pre-existing property structure. Consider:' },
  { type: 'list', items: ['Optimal positioning of furniture.', 'Installation of built-in storage.', 'Appropriate lighting (based on window position).', 'Well organised kitchens and dining areas.', 'Utilisation of balconies and other areas.'] },
  { type: 'h4', text: 'Independent 4 BHK House' },
  { type: 'p', text: 'Independent houses may allow greater scope to tailor both property design and layout.' },
  { type: 'p', text: 'Consider establishing distinct areas for family and for visitors. Design stairs and front entrance. Create specific areas for prayer and for utilities. Also consider how to optimally design upper and lower levels (where relevant).' },
  { type: 'p', text: 'Again, the most suitable approach will depend on both your property and your family’s needs.' },

  { type: 'h3', text: 'Choosing Materials' },
  { type: 'p', text: 'Materials used will influence both the look and longevity of your home’s interiors.' },
  { type: 'p', text: 'Popular materials include:' },
  { type: 'list', items: ['Plywood – used for wardrobes, and for bespoke furniture. Choose a suitable grade for each use – and taking into account whether or not items will be exposed to moisture.', 'Laminates – available in a variety of colours and styles. Widely used for wardrobes and kitchen cupboards.', 'Veneer – mimics real wood. Can be used to add a warm feel to both furniture and walls.', 'Quartz – popular for kitchen work tops. Available in various colours and designs.', 'Glass – used for partitioning, and for cupboard doors. It can also be used to add a light feel to interiors.'] },
  { type: 'p', text: 'Choose Materials according to their use and in line with your budget.' },

  { type: 'h3', text: 'Common Errors to Avoid' },
  { type: 'p', text: 'Even in large properties, poorly planned designs can result in an unwelcoming environment.' },
  { type: 'p', text: 'Avoid:' },
  { type: 'list', items: ['Buying furniture without first measuring rooms.', 'Over-decorating (too many colours and/or items).', 'Not planning for storage facilities.', 'Providing inadequate lighting.', 'Using large furniture which blocks natural light.', 'Selecting materials purely for visual effect.', 'Not considering where to place electrical points and appliances.', 'Following trends without assessing whether they meet your practical needs.'] },
  { type: 'p', text: 'Properly planning these aspects prior to commencing work will help to avoid having to later make costly alterations.' },

  { type: 'h3', text: 'Cost of 4 BHK Interior Design (India)' },
  { type: 'p', text: 'The cost of designing interiors for a 4 BHK property will depend on a number of factors including total carpet area, chosen materials, furnishings and level of customisation – along with the extent of work required.' },
  { type: 'p', text: 'Key cost areas include:' },
  { type: 'list', items: ['Kitchen cupboards and work tops.', 'Master bedroom wardrobes and furnishings.', 'Living room furnishings and TV unit.', 'False ceilings and lights.', 'Wall coverings and panels.', 'Electrical and civil work.'] },
  { type: 'p', text: 'As noted above, basic, medium and high-end 4 BHK interior design projects can vary significantly in terms of cost. Ideally, after fully understanding both your property and project needs, obtain individual cost estimates for each room.' },

  { type: 'h3', text: 'How to Plan Your 4 BHK Interior Design' },
  { type: 'p', text: 'Careful planning allows for a consistently well-designed property.' },
  { type: 'h4', text: 'Understand Needs' },
  { type: 'p', text: 'Establish how each area of your property (bedrooms, living room etc.) will be used.' },
  { type: 'h4', text: 'Measure Property' },
  { type: 'p', text: 'Produce an accurate plan of your property showing measurements for each room, along with positions for windows, doors and electrical points.' },
  { type: 'h4', text: 'Choose Design' },
  { type: 'p', text: 'Decide upon a design (and colours) which is suitable for you. Also determine preferred furniture types.' },
  { type: 'h4', text: 'Plan Furniture and Storage' },
  { type: 'p', text: 'Plan where to place beds, wardrobes and sofas – along with other furniture.' },
  { type: 'h4', text: 'Choose Materials' },
  { type: 'p', text: 'Compare different materials to determine which are most suitable (based on appearance, longevity and cost).' },
  { type: 'h4', text: 'Plan Work' },
  { type: 'p', text: 'Finalise detailed plans along with costings and details of how work is to be carried out. Only then should you commence work.' },

  { type: 'h3', text: 'Design Your 4 BHK Property With Us' },
  { type: 'p', text: 'Whether you are building a new property or re-designing an existing one, well-designed interiors can help to create a pleasant, well organised environment within each room of your property.' },
  { type: 'contact' },

  { type: 'h3', text: 'FAQs' },
  { type: 'h4', text: 'How do I design my 4 BHK property?' },
  { type: 'p', text: 'First understand your property and family’s needs. Then decide how to use each room (for example, for bedrooms). Finally plan the layout of your property (including furniture, lighting and storage facilities).' },
  { type: 'h4', text: 'What are the best 4 BHK designs (India)?' },
  { type: 'p', text: 'Popular design options include modern, minimalist, contemporary, luxury and Indian traditional/modern styles. Again, the most appropriate design will depend on your property and personal preferences – along with your budget.' },
  { type: 'h4', text: 'What types of 4 BHK property designs are available?' },
  { type: 'p', text: 'Apartments, single storey and multi-storey independent houses are typical property types. As mentioned above, the positioning of bedrooms and other areas will vary depending on your property’s floor plan.' },
  { type: 'h4', text: 'How much does it cost to design interiors for a 4 BHK property (India)?' },
  { type: 'p', text: 'As noted above, costs will vary according to a range of factors including carpet area, material type, furnishings and level of customisation – plus the amount of work needed. Obtaining detailed costings (based on your property and project needs) will give you a more precise indication of costs.' },
  { type: 'h4', text: 'How can I optimally use space in my 4 BHK flat?' },
  { type: 'p', text: 'Install built-in storage. Add wall mounted furniture. Use sliding doors. And ensure that furniture is sized appropriately for each room. Always allow sufficient space to move around.' },
  { type: 'h4', text: 'What are ideal dimensions for 4 BHK bedrooms?' },
  { type: 'p', text: 'There is no universal ‘ideal’ size for bedrooms in 4 BHK properties – as this will depend on a range of factors including your property’s floor plan, carpet area and specific furniture needs. Local building regulations will also affect room dimensions.' },
  { type: 'h4', text: 'What are current popular 4 BHK design trends?' },
  { type: 'p', text: 'Commonly favoured design features include light colour schemes, bespoke furnishings, textured walls, good quality lighting and effective storage solutions. Materials are also often selected to provide a natural look.' },
  { type: 'h4', text: 'Can a 4 BHK property cater for a joint family?' },
  { type: 'p', text: 'Yes. A 4 BHK property can provide separate bedrooms for parents, children and guests. Common areas (such as living and dining rooms) can still be used by all family members.' },
  { type: 'h4', text: 'How can I create a luxurious feel in my 4 BHK property?' },
  { type: 'p', text: 'Use a consistent colour scheme. Incorporate high quality materials. Add bespoke furnishings. Add attractive lighting. And select appropriate décor items. Ensuring uniformity across your property is also key.' },
  { type: 'h4', text: 'Can I tailor my 4 BHK flat’s interior design?' },
  { type: 'p', text: 'Yes. You can customise both furnishings and décor to meet your requirements – and adapt them to fit with the existing structure of your apartment.' },

  { type: 'h3', text: 'Prior to commencing work on your 4 BHK Interior Design Project, consider:' },
  { type: 'list', items: ['Your property’s floor plan.', 'Your budget.', 'Family’s needs.', 'Preferred materials.', 'Furniture requirements.', 'Electrical point positions.'] },
  { type: 'p', text: 'Once these aspects have been analysed, finalise both your design and costings prior to undertaking any work.' },
];

export function BhkFourWrittenGuide({ onNavigate }: BhkFourWrittenGuideProps) {
  return (
    <section id="four-bhk-guide" className="bg-secondary">
      <div className="mx-auto max-w-[1240px] px-5 py-14 md:px-8 md:py-20 lg:px-0">
        <article className="mx-auto max-w-[1040px] rounded-[20px] border border-white/10 bg-white/5 px-6 py-8 md:px-12 md:py-12">
          <h2 className="font-display text-[30px] font-semibold leading-[1.15] text-foreground md:text-[40px]">
            4 BHK Design
          </h2>
          <p className="mt-5 text-[15px] leading-[1.85] text-muted-foreground">
            Well designed 4 BHK homes provide suitable, private and comfortable living areas for all family members. Whether you live in an apartment or own a house, good design can enhance both the functionality and aesthetics of your home.
          </p>
          <p className="mt-4 text-[15px] leading-[1.85] text-muted-foreground">
            Four bedrooms allow for a range of tailored rooms to be created – such as master, children’s and guest bedrooms along with a home office.
          </p>
          <p className="mt-4 text-[15px] leading-[1.85] text-muted-foreground">
            At Cinecore Interiors we design contemporary and functional interiors to meet your particular needs. All areas of your home can be thoughtfully designed.
          </p>

          <div className="mt-7 space-y-2">
            {blocks.map((block, index) => {
              if (block.type === 'h3') {
                return <h3 key={index} className="mt-9 font-display text-[23px] font-semibold leading-snug text-foreground md:text-[28px]">{block.text}</h3>;
              }
              if (block.type === 'h4') {
                return <h4 key={index} className="mt-6 font-display text-[18px] font-semibold leading-snug text-foreground md:text-[20px]">{block.text}</h4>;
              }
              if (block.type === 'list') {
                return <ul key={index} className="mt-2 list-disc space-y-2 pl-6 text-[14.5px] leading-[1.8] text-muted-foreground">{block.items.map((item) => <li key={item}>{item}</li>)}</ul>;
              }
              if (block.type === 'contact') {
                return <p key={index} className="mt-4 text-[15px] leading-[1.85] text-muted-foreground">At Cinecore Interiors we assist customers in designing effective, contemporary interiors to meet their specific needs. <a href="/contact/" onClick={(event) => { event.preventDefault(); onNavigate('contact'); }} className="font-semibold text-primary underline underline-offset-4">Contact us</a> to discuss your requirements and start planning your ideal property.</p>;
              }
              return <p key={index} className="mt-3 text-[14.5px] leading-[1.85] text-muted-foreground">{block.text}</p>;
            })}
          </div>
        </article>
      </div>
    </section>
  );
}

