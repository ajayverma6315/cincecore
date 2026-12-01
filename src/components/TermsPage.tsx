import { ArrowLeft } from 'lucide-react';
import type { PageRoute } from '../data/atelierData';

interface TermsPageProps {
  onNavigate: (page: PageRoute, sectionId?: string) => void;
}

const SECTIONS = [
  {
    title: '1. Scope of Services',
    body: 'Atelier Verde provides interior architecture, concept design, technical drawing packages, procurement and styling services for residential developers and private clients. The exact deliverables, programme and fees for each commission are confirmed in a written project proposal before work begins.',
  },
  {
    title: '2. Fees & Payment',
    body: 'Design stages are billed at fixed milestone intervals outlined in your proposal. Procurement items, bespoke joinery and third-party supplier orders require cleared payment prior to order placement. All fees are exclusive of applicable local taxes unless stated otherwise.',
  },
  {
    title: '3. Intellectual Property',
    body: 'All concept boards, drawings, specifications and schedules created by Atelier Verde remain the intellectual property of the studio until final fees are settled, after which clients hold a licence to use them strictly for the named property or development.',
  },
  {
    title: '4. Client & Site Responsibilities',
    body: 'Clients and appointed contractors are responsible for verifying site dimensions, structural conditions and statutory approvals prior to fabrication or installation. Programme dates depend on timely feedback and unobstructed site access.',
  },
  {
    title: '5. Contact',
    body: 'If you have any questions regarding these terms, please write to us at hello@atelierverde.com or reach out via our Contact Us page.',
  },
] as const;

export function TermsPage({ onNavigate }: TermsPageProps) {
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
          Terms &amp; Conditions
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
