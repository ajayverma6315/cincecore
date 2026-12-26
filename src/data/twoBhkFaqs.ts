export interface TwoBhkFaqItem {
  question: string;
  answer: string;
}

export const TWO_BHK_FAQS: readonly TwoBhkFaqItem[] = [
  {
    question: '1. How much does 2 BHK interior design cost in Jaipur?',
    answer:
      'As a general market reference for execution in Jaipur, a basic 2 BHK fit-out typically starts around ₹3–5 lakh, mid-range interiors often fall between ₹5–9 lakh, and premium work can reach ₹10 lakh and above depending on finishes and scope. These figures are indicative market ranges only, not Cinecore quotations. Cinecore charges a separate interior design fee based on your property size, rooms and drawing requirements, which is confirmed before work begins.',
  },
  {
    question: '2. What is included in 2 BHK interior design?',
    answer:
      'The design scope can include room layouts, furniture placement, modular kitchen planning, wardrobe and bedroom storage design, dining and entrance planning, false ceiling and lighting layouts, colour and finish selection, and working drawings. The exact deliverables are agreed with you before starting.',
  },
  {
    question: '3. Can you design a small 2 BHK flat efficiently?',
    answer:
      'Yes. A compact 2 BHK flat is planned around actual room dimensions, movement paths, sliding wardrobes, vertical storage and correctly scaled furniture so everyday use stays comfortable without crowding the space.',
  },
  {
    question: '4. Can I hire Cinecore for just my kitchen or one bedroom?',
    answer:
      'Yes. You can opt for complete 2 BHK interior design or plan individual spaces such as a modular kitchen, master bedroom or living room. The scope and fee are confirmed before work begins.',
  },
  {
    question: '5. Does Cinecore handle construction and on-site execution?',
    answer:
      'Cinecore provides interior design, space planning and design drawings. Construction, materials, furniture fabrication and on-site execution are handled separately by your contractor, unless otherwise agreed in writing.',
  },
  {
    question: '6. How long does 2 BHK interior design take?',
    answer:
      'The timeline depends on the number of rooms, complexity of detailing, feedback cycles and revisions required. A practical schedule is shared after reviewing your floor plan and confirming the project scope.',
  },
  {
    question: '7. What should I share before starting my 2 BHK interior project?',
    answer:
      'Sharing your floor plan or room measurements, the number of people using each room, storage needs, reference images, finish preferences and an approximate budget helps us plan your 2 BHK interiors accurately from the start.',
  },
  {
    question: '8. Can my 2 BHK interior design follow Vastu preferences?',
    answer:
      'Yes. Your Vastu preferences can be considered when planning room layouts, furniture placement and colour direction, within the practical limits of the existing walls, doors, windows and building services.',
  },
  {
    question: '9. Should I start interior planning before or after construction finishes?',
    answer:
      'Planning early—before civil modifications, electrical points, plumbing lines and false ceiling work begin—helps avoid rework and ensures lighting, switches, wardrobes and kitchen appliances align cleanly with the layout. Existing finished flats can also be planned around current site conditions.',
  },
  {
    question: '10. How do I get started with Cinecore for my 2 BHK flat in Jaipur?',
    answer:
      'You can reach out through the Contact page or call 9660389898 to share your floor plan, requirements and goals. We will review your brief, clarify what you need and discuss the design scope and fee before starting work.',
  },
];

export function buildTwoBhkFaqSchema() {
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: TWO_BHK_FAQS.map((item) => ({
      '@type': 'Question',
      name: item.question.replace(/^\d+\.\s*/, ''),
      acceptedAnswer: {
        '@type': 'Answer',
        text: item.answer,
      },
    })),
  };
}
