import { ArrowLeft, ArrowRight, CheckCircle2, Phone } from 'lucide-react';
import { type PageRoute } from '../data/atelierData';

interface ThankYouPageProps {
  onNavigate: (page: PageRoute, sectionId?: string) => void;
}

const CONTACT_PHONE = '+919660389898';

export function ThankYouPage({ onNavigate }: ThankYouPageProps) {
  return (
    <div className="bg-secondary">
      <main className="mx-auto flex min-h-[70vh] max-w-[760px] flex-col items-center justify-center px-5 py-20 text-center md:px-8 md:py-24">
        <div className="w-full rounded-[24px] border border-white/10 bg-white/5 px-6 py-12 md:px-12 md:py-16">
          <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-primary/20 text-primary">
            <CheckCircle2 className="h-9 w-9" aria-hidden="true" />
          </div>

          <p className="eyebrow mt-6 text-primary">Enquiry received</p>
          <h1 className="mt-3 font-display text-[32px] font-semibold leading-[1.12] tracking-[-0.02em] text-foreground md:text-[44px]">
            Thank You for Contacting Us!
          </h1>
          <p className="mx-auto mt-4 max-w-[500px] text-[15px] leading-[1.8] text-muted-foreground">
            Your enquiry has been submitted successfully. Our team at Cinecore
            Interior Design will review your details and get back to you soon.
          </p>

          <p className="mt-5 text-[14px] text-muted-foreground">
            Need to talk sooner? Call us directly at{' '}
            <a
              href={`tel:${CONTACT_PHONE}`}
              className="inline-flex items-center gap-1.5 font-medium text-primary underline underline-offset-4 hover:text-foreground"
            >
              <Phone className="h-3.5 w-3.5" aria-hidden="true" />
              <span>+91 96603 89898</span>
            </a>
          </p>

          <div className="mt-9 flex flex-col items-center justify-center gap-3 sm:flex-row sm:flex-wrap sm:gap-4">
            <a
              href="/"
              onClick={(event) => {
                event.preventDefault();
                onNavigate('home');
              }}
              className="inline-flex h-12 w-full items-center justify-center gap-2 rounded-full bg-primary px-8 text-[13.5px] font-medium text-primary-foreground transition-colors hover:bg-deep sm:w-auto"
            >
              <ArrowLeft className="h-4 w-4" aria-hidden="true" />
              <span>Return to Home</span>
            </a>
            <a
              href="/contact/"
              onClick={(event) => {
                event.preventDefault();
                onNavigate('contact');
              }}
              className="inline-flex h-12 w-full items-center justify-center gap-2 rounded-full border border-white/25 px-7 text-[13.5px] font-medium text-foreground transition-colors hover:border-white/50 hover:bg-white/10 sm:w-auto"
            >
              <span>Back to Contact Us</span>
            </a>
            <a
              href="/services/"
              onClick={(event) => {
                event.preventDefault();
                onNavigate('services');
              }}
              className="inline-flex h-12 w-full items-center justify-center gap-1.5 px-4 text-[13.5px] font-medium text-primary transition-colors hover:text-foreground sm:w-auto"
            >
              <span>Explore Our Services</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </a>
          </div>
        </div>
      </main>
    </div>
  );
}
