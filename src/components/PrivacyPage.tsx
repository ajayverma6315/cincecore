import { ArrowLeft } from 'lucide-react';
import type { PageRoute } from '../data/atelierData';

interface PrivacyPageProps {
  onNavigate: (page: PageRoute, sectionId?: string) => void;
}

const SECTIONS = [
  {
    title: '1. Information We Collect',
    body: 'When you submit a project enquiry or contact form, we collect the details you provide, such as your name, email address, phone number and notes about your property. The newsletter form opens an email draft; we receive your email address only if you choose to send that message.',
  },
  {
    title: '2. How We Use Your Details',
    body: 'We use your contact details to respond to your enquiry. FormSubmit processes contact form entries and forwards them to our inbox. Newsletter requests reach us only if you send the email draft opened by the website. We do not sell or rent your personal information.',
  },
  {
    title: '3. Data Storage & Retention',
    body: 'FormSubmit states that it retains submitted form data for 30 days. We keep enquiry records only as long as needed to manage studio conversations or meet legal and accounting obligations. You may ask us to update or erase your details.',
  },
  {
    title: '4. Your Rights',
    body: 'You have the right to request access to the personal information we hold about you, ask for corrections, or withdraw consent for studio updates at any time.',
  },
  {
    title: '5. Questions',
    body: 'For privacy requests or questions, use the contact form or call Cinecore at +91 96603 89898.',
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
          Last updated: December 6, 2026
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

