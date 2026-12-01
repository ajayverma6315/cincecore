import { ArrowLeft } from 'lucide-react';
import type { PageRoute } from '../data/atelierData';

interface DisclaimerPageProps {
  onNavigate: (page: PageRoute, sectionId?: string) => void;
}

const BUSINESS_EMAIL = 'hello@atelierverde.com';

export function DisclaimerPage({ onNavigate }: DisclaimerPageProps) {
  const siteUrl =
    typeof window !== 'undefined'
      ? window.location.origin
      : 'https://atelierverde.com';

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
        <h1 className="mt-4 font-display text-[38px] font-semibold leading-[1.08] tracking-[-0.02em] text-foreground md:text-[50px]">
          Disclaimer
        </h1>
        <p className="mt-3 text-[13px] text-muted-foreground">
          Last Updated: November 28, 2026
        </p>

        <div className="mt-10 space-y-8 rounded-[18px] bg-white p-7 md:p-11">
          <div className="space-y-2 border-b border-primary/10 pb-6 text-[14.5px] leading-[1.8] text-muted-foreground">
            <p className="font-medium text-foreground">
              Welcome to Atelier Verde.
            </p>
            <p>
              The information provided on this website is for general
              informational and professional presentation purposes. By accessing
              and using this website, you agree to the terms of this Disclaimer.
            </p>
          </div>

          <section>
            <h2 className="font-display text-[21px] font-semibold text-foreground">
              1. General Information
            </h2>
            <p className="mt-2.5 text-[14.5px] leading-[1.8] text-muted-foreground">
              Atelier Verde provides information about interior design services,
              design concepts, project inspiration, and related professional
              offerings.
            </p>
            <p className="mt-3 text-[14.5px] leading-[1.8] text-muted-foreground">
              While we make reasonable efforts to keep the information accurate
              and up to date, we do not guarantee that all content on this
              website is complete, accurate, or current at all times.
            </p>
          </section>

          <section>
            <h2 className="font-display text-[21px] font-semibold text-foreground">
              2. Design Images and Visual Representations
            </h2>
            <p className="mt-2.5 text-[14.5px] leading-[1.8] text-muted-foreground">
              Images, renderings, illustrations, mood boards, and visual
              concepts displayed on this website are intended to communicate
              design ideas and inspiration.
            </p>
            <p className="mt-3 text-[14.5px] leading-[1.8] text-muted-foreground">
              Actual project outcomes may vary depending on site conditions,
              materials, dimensions, lighting, budget, availability, and client
              requirements.
            </p>
          </section>

          <section>
            <h2 className="font-display text-[21px] font-semibold text-foreground">
              3. Professional Advice
            </h2>
            <p className="mt-2.5 text-[14.5px] leading-[1.8] text-muted-foreground">
              The content on this website should not be considered a substitute
              for project-specific professional consultation, technical
              assessment, or construction advice.
            </p>
            <p className="mt-3 text-[14.5px] leading-[1.8] text-muted-foreground">
              Before making decisions related to construction, renovation,
              materials, or interior design, visitors should seek appropriate
              professional guidance for their specific project.
            </p>
          </section>

          <section>
            <h2 className="font-display text-[21px] font-semibold text-foreground">
              4. External Links
            </h2>
            <p className="mt-2.5 text-[14.5px] leading-[1.8] text-muted-foreground">
              This website may contain links to third-party websites or services
              for additional information.
            </p>
            <p className="mt-3 text-[14.5px] leading-[1.8] text-muted-foreground">
              Atelier Verde does not control or guarantee the accuracy,
              availability, or content of external websites. Visiting
              third-party websites is at your own discretion.
            </p>
          </section>

          <section>
            <h2 className="font-display text-[21px] font-semibold text-foreground">
              5. Limitation of Liability
            </h2>
            <p className="mt-2.5 text-[14.5px] leading-[1.8] text-muted-foreground">
              To the extent permitted by applicable law, Atelier Verde shall not
              be held responsible for any loss or damage arising from reliance
              on general information published on this website or from the use
              of external websites linked from it.
            </p>
          </section>

          <section>
            <h2 className="font-display text-[21px] font-semibold text-foreground">
              6. Changes to This Disclaimer
            </h2>
            <p className="mt-2.5 text-[14.5px] leading-[1.8] text-muted-foreground">
              We may update this Disclaimer from time to time. Any changes will
              be published on this page with an updated revision date.
            </p>
          </section>

          <section>
            <h2 className="font-display text-[21px] font-semibold text-foreground">
              7. Contact
            </h2>
            <p className="mt-2.5 text-[14.5px] leading-[1.8] text-muted-foreground">
              For questions regarding this Disclaimer, please contact us:
            </p>
            <div className="mt-3 space-y-1 text-[14.5px] leading-[1.8] text-foreground">
              <p>
                Email:{' '}
                <a
                  href={`mailto:${BUSINESS_EMAIL}`}
                  className="font-medium text-primary underline underline-offset-4 hover:text-deep"
                >
                  {BUSINESS_EMAIL}
                </a>
              </p>
              <p>
                Website:{' '}
                <a
                  href={siteUrl}
                  className="font-medium text-primary underline underline-offset-4 hover:text-deep"
                >
                  {siteUrl}
                </a>
              </p>
            </div>
          </section>
        </div>
      </main>
    </div>
  );
}
