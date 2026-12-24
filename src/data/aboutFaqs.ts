export interface AboutFaqItem {
  question: string;
  answer: string;
}

export const ABOUT_FAQS: readonly AboutFaqItem[] = [
  {
    question: '1. Who is the founder of Cinecore Interior Design?',
    answer:
      'Ajay Verma is the founder of Cinecore Interior Design, a residential interior design studio based in Jaipur, Rajasthan.',
  },
  {
    question: '2. Where is Cinecore Interior Design located?',
    answer: 'Cinecore Interior Design is based in Jaipur, Rajasthan, India.',
  },
  {
    question: '3. What types of interior design services does Cinecore offer?',
    answer:
      'Cinecore offers residential interior design solutions for 1 BHK, 2 BHK, 3 BHK and 4 BHK homes, along with kitchen, bedroom and bathroom interior design.',
  },
  {
    question: '4. Does Cinecore Interior Design work on individual rooms?',
    answer:
      'Yes. Clients can discuss their requirements for individual rooms or complete residential interiors.',
  },
  {
    question: '5. Does Cinecore provide construction services?',
    answer:
      "Cinecore provides interior design and relevant drawings. Construction is handled separately by the client's contractor.",
  },
  {
    question: '6. Can Cinecore plan interiors according to Vastu?',
    answer:
      'Yes. Interior planning can consider your Vastu preferences and the existing layout of your home.',
  },
  {
    question: '7. How can I contact Cinecore Interior Design?',
    answer:
      'You can contact Cinecore Interior Design at 9660389898 to discuss your residential interior design requirements.',
  },
];

export function buildAboutFaqSchema() {
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: ABOUT_FAQS.map((item) => ({
      '@type': 'Question',
      name: item.question.replace(/^\d+\.\s*/, ''),
      acceptedAnswer: {
        '@type': 'Answer',
        text: item.answer,
      },
    })),
  };
}
