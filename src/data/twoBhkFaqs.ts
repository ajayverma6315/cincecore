export interface TwoBhkFaqItem {
  question: string;
  answer: string;
}

export const TWO_BHK_FAQS: readonly TwoBhkFaqItem[] = [
  {
    question: '1. How much does 2 BHK interior design cost in Jaipur?',
    answer:
      'The design fee depends on the property size, number of rooms and level of design detail required. Cinecore discusses the requirements and shares the fee before the work begins. Construction and execution costs are separate.',
  },
  {
    question: '2. What is included in 2 BHK interior design?',
    answer:
      'The design scope can include room layouts, furniture placement, kitchen planning, bedroom storage planning, colours, materials, finishes and design drawings. The exact deliverables are confirmed before the project starts.',
  },
  {
    question: '3. Can I get interior design for a small 2 BHK flat?',
    answer:
      'Yes. A compact 2 BHK flat can be planned around its available space, storage requirements, furniture sizes and movement areas. The design should be based on the actual floor plan.',
  },
  {
    question: '4. Can I hire Cinecore to design only my kitchen or bedroom?',
    answer:
      'Yes. You can discuss an individual room or a complete 2 BHK home. The design requirements and scope will be confirmed before work begins.',
  },
  {
    question: '5. Does Cinecore handle construction and execution?',
    answer:
      'Cinecore provides interior design and drawings. Construction and on-site execution are handled separately by your contractor.',
  },
  {
    question: '6. How long does 2 BHK interior design take?',
    answer:
      'The time depends on the number of rooms, design requirements, revisions and the details involved. A suitable timeline can be discussed after understanding the project scope.',
  },
  {
    question: '7. What should I share before starting my 2 BHK interior design?',
    answer:
      'You can share your floor plan, room measurements, reference images, design preferences and approximate budget. These details help us understand your requirements and plan the work.',
  },
  {
    question: '8. Can my 2 BHK home interior be planned according to Vastu?',
    answer:
      'Yes. Your Vastu preferences can be considered while reviewing the floor plan and planning the interiors. Possible changes depend on the existing layout and site conditions.',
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
