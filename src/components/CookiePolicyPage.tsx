import { ArrowLeft } from 'lucide-react';
import type { PageRoute } from '../data/atelierData';

interface CookiePolicyPageProps {
  onNavigate: (page: PageRoute, sectionId?: string) => void;
}

const BUSINESS_EMAIL = 'Kajay005005@gmail.com';

export function CookiePolicyPage({ onNavigate }: CookiePolicyPageProps) {
  const siteUrl =
    typeof window !== 'undefined'
      ? window.location.origin
      : 'https://cinecoreinteriordesign.in';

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
          Last Updated: December 6, 2026
        </p>

        <div className="mt-10 space-y-8 rounded-[18px] bg-white p-7 md:p-11">
          <p className="border-b border-primary/10 pb-6 text-[14.5px] leading-[1.8] text-muted-foreground">
            This Cookie Policy explains how Cinecore uses cookies and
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
              Cinecore does not currently use analytics or advertising cookies
              or intentionally store visitor information in browser storage.
            </p>
            <p className="mt-3 text-[13.5px] leading-[1.7] text-muted-foreground">
              The website does not currently use cross-site marketing trackers or
              behavioural profiling tools.
            </p>
          </section>

          <section>
            <h2 className="font-display text-[21px] font-semibold text-foreground">
              3. Third-Party Cookies
            </h2>
            <p className="mt-2.5 text-[14.5px] leading-[1.8] text-muted-foreground">
              Google Fonts provides the typefaces used on this website. When
              you submit the contact form, your details are sent to FormSubmit
              for delivery to Cinecore. The newsletter form opens an email
              draft; your request is sent only if you choose to send it.
              External social links open services that operate independently.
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
              You can manage or block cookies through your browser settings. Blocking
              external resources may affect how some parts of the site load.
            </p>
            <p className="mt-3 text-[14.5px] leading-[1.8] text-muted-foreground">
              If Cinecore adds analytics or marketing cookies, this policy will be
              updated and any required preference controls will be provided.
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
