import { ArrowLeft } from 'lucide-react';
import type { PageRoute } from '../data/atelierData';

interface CookiePolicyPageProps {
  onNavigate: (page: PageRoute, sectionId?: string) => void;
}

const BUSINESS_EMAIL = 'hello@atelierverde.com';

export function CookiePolicyPage({ onNavigate }: CookiePolicyPageProps) {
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
          Cookie Policy
        </h1>
        <p className="mt-3 text-[13px] text-muted-foreground">
          Last Updated: November 28, 2026
        </p>

        <div className="mt-10 space-y-8 rounded-[18px] bg-white p-7 md:p-11">
          <p className="border-b border-primary/10 pb-6 text-[14.5px] leading-[1.8] text-muted-foreground">
            This Cookie Policy explains how Atelier Verde uses cookies and
            similar browser storage technologies when you visit our website.
          </p>

          <section>
            <h2 className="font-display text-[21px] font-semibold text-foreground">
              1. What Are Cookies?
            </h2>
            <p className="mt-2.5 text-[14.5px] leading-[1.8] text-muted-foreground">
              Cookies and similar technologies (such as browser local storage)
              are small data files stored on your device when you visit a
              website. They help websites function properly, remember user
              actions, and support a reliable browsing experience.
            </p>
          </section>

          <section>
            <h2 className="font-display text-[21px] font-semibold text-foreground">
              2. How We Use Cookies
            </h2>
            <p className="mt-2.5 text-[14.5px] leading-[1.8] text-muted-foreground">
              Atelier Verde uses a minimal set of browser technologies strictly
              needed to operate the site:
            </p>
            <ul className="mt-3 list-disc space-y-2.5 pl-5 text-[14.5px] leading-[1.8] text-muted-foreground">
              <li>
                <span className="font-medium text-foreground">
                  Essential Cookies &amp; Storage:
                </span>{' '}
                Required for core navigation, page routing, and keeping enquiry
                and newsletter form submissions working smoothly in your browser.
              </li>
              <li>
                <span className="font-medium text-foreground">
                  Preference Storage:
                </span>{' '}
                Used locally in your browser to retain enquiry or subscription
                confirmations and interface states during your visit.
              </li>
            </ul>
            <p className="mt-3 text-[13.5px] leading-[1.7] text-muted-foreground">
              Atelier Verde does not currently run third-party advertising,
              cross-site marketing trackers, or behavioural profiling cookies.
            </p>
          </section>

          <section>
            <h2 className="font-display text-[21px] font-semibold text-foreground">
              3. Third-Party Cookies
            </h2>
            <p className="mt-2.5 text-[14.5px] leading-[1.8] text-muted-foreground">
              Some external resources loaded by the website—such as web font
              providers (Google Fonts) or external social links you choose to
              visit (Instagram, Pinterest, LinkedIn)—operate independently and
              may set their own cookies or process standard technical request
              data.
            </p>
            <p className="mt-3 text-[14.5px] leading-[1.8] text-muted-foreground">
              Third-party providers are responsible for their own cookie and
              privacy practices.
            </p>
          </section>

          <section>
            <h2 className="font-display text-[21px] font-semibold text-foreground">
              4. Managing Cookies
            </h2>
            <p className="mt-2.5 text-[14.5px] leading-[1.8] text-muted-foreground">
              You can manage, clear, or disable cookies and browser storage at
              any time through your browser settings.
            </p>
            <p className="mt-3 text-[14.5px] leading-[1.8] text-muted-foreground">
              Please note that disabling essential storage or cookies may affect
              the functionality or performance of certain interactive features
              on the website. Where required by applicable law, we will provide
              appropriate cookie consent and preference controls if optional
              analytics or marketing tools are introduced in the future.
            </p>
          </section>

          <section>
            <h2 className="font-display text-[21px] font-semibold text-foreground">
              5. Changes to This Cookie Policy
            </h2>
            <p className="mt-2.5 text-[14.5px] leading-[1.8] text-muted-foreground">
              We may update this Cookie Policy from time to time to reflect
              changes in our website, technologies, or legal requirements.
            </p>
            <p className="mt-3 text-[14.5px] leading-[1.8] text-muted-foreground">
              Any updates will be published on this page with a revised date.
            </p>
          </section>

          <section>
            <h2 className="font-display text-[21px] font-semibold text-foreground">
              6. Contact Us
            </h2>
            <p className="mt-2.5 text-[14.5px] leading-[1.8] text-muted-foreground">
              If you have questions about this Cookie Policy, please contact:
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
