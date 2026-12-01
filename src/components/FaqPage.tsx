import { useState } from 'react';
import { ArrowLeft, ArrowRight, Plus } from 'lucide-react';
import { FAQS, type PageRoute } from '../data/atelierData';

interface FaqPageProps {
  onNavigate: (page: PageRoute, sectionId?: string) => void;
}

export function FaqPage({ onNavigate }: FaqPageProps) {
  const [openFaq, setOpenFaq] = useState<string | null>(FAQS[0].q);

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

        <p className="eyebrow mt-8 text-primary/70">FAQ</p>
        <h1 className="mt-4 font-display text-[38px] font-light leading-[1.08] tracking-[-0.02em] text-foreground md:text-[50px]">
          Frequently asked questions.
        </h1>
        <p className="mt-4 max-w-[520px] text-[15px] leading-[1.75] text-muted-foreground">
          Clear answers on timelines, fees, working with your architect and how
          we take projects from brief to handover.
        </p>

        <div className="mt-10 rounded-[18px] bg-white px-6 py-2 md:px-10">
          {FAQS.map((item) => {
            const isOpen = openFaq === item.q;
            return (
              <div
                key={item.q}
                className="border-b border-primary/15 last:border-b-0"
              >
                <h2>
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    onClick={() =>
                      setOpenFaq((prev) => (prev === item.q ? null : item.q))
                    }
                    className="flex w-full items-center justify-between gap-6 py-6 text-left font-display text-[18px] font-semibold text-foreground md:text-[21px]"
                  >
                    <span>{item.q}</span>
                    <Plus
                      className={`h-4 w-4 shrink-0 text-primary transition-transform duration-300 ${
                        isOpen ? 'rotate-45' : ''
                      }`}
                    />
                  </button>
                </h2>
                {isOpen && (
                  <div className="pb-6 text-[14px] leading-[1.8] text-muted-foreground">
                    {item.a}
                  </div>
                )}
              </div>
            );
          })}
        </div>

        <div className="mt-10 flex flex-col items-start justify-between gap-4 rounded-[18px] bg-white p-6 sm:flex-row sm:items-center md:p-8">
          <div>
            <p className="font-display text-[22px] font-light text-foreground">
              Still have a question?
            </p>
            <p className="mt-1 text-[13.5px] text-muted-foreground">
              Send us a quick note with a few details about your project.
            </p>
          </div>
          <button
            type="button"
            onClick={() => onNavigate('contact')}
            className="inline-flex shrink-0 items-center gap-2 rounded-full bg-primary px-7 py-3 text-[13px] font-medium text-primary-foreground transition-colors hover:bg-deep"
          >
            <span>Contact Us</span>
            <ArrowRight className="h-4 w-4" />
          </button>
        </div>
      </main>
    </div>
  );
}
