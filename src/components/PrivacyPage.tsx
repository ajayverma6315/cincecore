import { ArrowLeft } from 'lucide-react';
import type { PageRoute } from '../data/atelierData';

interface PrivacyPageProps {
  onNavigate: (page: PageRoute, sectionId?: string) => void;
}

const SECTIONS = [
  {
    title: '1. Information We Collect',
    body: 'When you submit a project enquiry, contact form or newsletter signup on Cinecore, we collect only the details you provide — such as your name, email address, phone number and brief notes about your property.',
  },
  {
    title: '2. How We Use Your Details',
    body: 'We use your contact details to respond to your enquiry or send studio updates if you subscribe. FormSubmit processes contact form and newsletter submissions to deliver them to our inbox. It may retain submitted data for 30 days. We do not sell or rent your personal information.',
  },
  {
    title: '3. Data Storage & Retention',
    body: 'FormSubmit says it retains form submissions for 30 days. We keep enquiry records only as long as needed to manage studio conversations or meet legal and accounting obligations. You may ask us to update or erase your details.',
  },
  {
    title: '4. Your Rights',
    body: 'You have the right to request access to the personal information we hold about you, ask for corrections, or withdraw consent for studio updates at any time.',
  },
  {
    title: '5. Questions',
    body: 'For privacy requests or questions, please email Kajay005005@gmail.com.',
  },
] as const;

export function PrivacyPage({ onNavigate }: PrivacyPageProps) {
  return (
    <div className="bg-secondary">
      <main className="mx-auto max-w-[820px] px-5 pb-24 pt-10 md:px-8 md:pt-16 lg:px-0">
        <button
          type="button"
          onClick={() => onNavigate('home', '#top')}
          className="inline-flex items-center gap-2 text-[13px] font-medium text-primary transition-colors hover:text-deep"
        >
          <ArrowLeft className="h-4 w-4" />
          <span>Back to home</span>
        </button>

        <p className="eyebrow mt-8 text-primary/70">Legal</p>
        <h1 className="mt-4 font-display text-[38px] font-light leading-[1.08] tracking-[-0.02em] text-foreground md:text-[50px]">
          Privacy Policy
        </h1>
        <p className="mt-3 text-[13px] text-muted-foreground">
          Last updated: November 2026
        </p>

        <div className="mt-10 space-y-8 rounded-[18px] bg-white p-7 md:p-11">
          {SECTIONS.map((section) => (
            <section key={section.title}>
              <h2 className="font-display text-[21px] font-semibold text-foreground">
                {section.title}
              </h2>
              <p className="mt-2.5 text-[14.5px] leading-[1.8] text-muted-foreground">
                {section.body}
              </p>
            </section>
          ))}
        </div>
      </main>
    </div>
  );
}

