import { type ChangeEvent, type FormEvent, useState } from 'react';
import {
  ArrowRight,
  ArrowUpRight,
  ChevronDown,
  Info,
  Mail,
  Phone,
  User,
} from 'lucide-react';
import { IMAGES, type PageRoute } from '../data/atelierData';
import { SiteImage } from './SiteImage';
import { PageFaqSection } from './PageFaqSection';

interface ContactPageProps {
  onNavigate: (page: PageRoute, sectionId?: string) => void;
}

const COUNTRY_CODES = [
  { country: 'IN', callingCode: '+91', placeholder: '00000 00000' },
  { country: 'GB', callingCode: '+44', placeholder: '0000 000000' },
  { country: 'US', callingCode: '+1', placeholder: '(000) 000-0000' },
  { country: 'PT', callingCode: '+351', placeholder: '000 000 000' },
  { country: 'DK', callingCode: '+45', placeholder: '00 00 00 00' },
  { country: 'ES', callingCode: '+34', placeholder: '000 000 000' },
] as const;

const CONTACT_EMAIL = 'Kajay005005@gmail.com';
const CONTACT_PHONE = '+919660389898';
const FORM_ENDPOINT = `https://formsubmit.co/ajax/${CONTACT_EMAIL}`;

async function sendFormSubmission(data: Record<string, string>) {
  const response = await fetch(FORM_ENDPOINT, {
    method: 'POST',
    headers: {
      Accept: 'application/json',
      'Content-Type': 'application/json',
    },
    body: JSON.stringify(data),
  });
  const result = await response.json().catch(() => null);
  if (!response.ok || result?.success === false || result?.success === 'false') {
    throw new Error('Form submission failed.');
  }
}

export function ContactPage({ onNavigate }: ContactPageProps) {
  const [form, setForm] = useState({
    firstName: '',
    lastName: '',
    email: '',
    country: 'IN',
    phone: '',
    message: '',
  });
  const [status, setStatus] = useState<'idle' | 'sending' | 'sent' | 'error'>('idle');
  const [newsletterEmail, setNewsletterEmail] = useState('');
  const [newsletterStatus, setNewsletterStatus] = useState<'idle' | 'sending' | 'sent' | 'error'>('idle');

  const selectedCountry =
    COUNTRY_CODES.find((c) => c.country === form.country) ?? COUNTRY_CODES[0];

  const handleChange =
    (field: keyof typeof form) =>
    (
      e: ChangeEvent<
        HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement
      >,
    ) => {
      setForm((prev) => ({ ...prev, [field]: e.target.value }));
    };

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setStatus('sending');
    try {
      await sendFormSubmission({
        _subject: `New Cinecore enquiry from ${form.firstName} ${form.lastName}`,
        name: `${form.firstName} ${form.lastName}`,
        email: form.email,
        phone: form.phone ? `${selectedCountry.callingCode} ${form.phone}` : 'Not provided',
        message: form.message,
      });
      setStatus('sent');
      setForm({ firstName: '', lastName: '', email: '', country: 'IN', phone: '', message: '' });
    } catch {
      setStatus('error');
    }
  };

  const handleNewsletter = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!newsletterEmail.trim()) return;
    setNewsletterStatus('sending');
    try {
      await sendFormSubmission({
        _subject: 'Cinecore newsletter signup',
        email: newsletterEmail,
        message: `Newsletter signup request from ${newsletterEmail}`,
      });
      setNewsletterStatus('sent');
      setNewsletterEmail('');
    } catch {
      setNewsletterStatus('error');
    }
  };

  return (
    <div className="bg-secondary">
      <main>
        {/* Top Hero & Contact Form Split */}
        <section className="mx-auto max-w-[1240px] px-5 pb-16 pt-10 md:px-8 md:pt-16 lg:px-0">
          <div className="grid items-start gap-10 lg:grid-cols-[1fr_1.04fr] lg:gap-16">
            <div className="overflow-hidden rounded-[4px] bg-accent">
              <SiteImage
                src={IMAGES.contactBuilding}
                alt="Modern white architectural apartment building facade"
                eager
                className="aspect-[596/512] w-full"
              />
            </div>

            <div>
              <h1 className="font-display text-[38px] font-medium leading-[1.08] tracking-[-0.02em] text-foreground sm:text-[46px] md:text-[52px]">
                Book Your Free First Home Design Consultation.
              </h1>
              <p className="mt-3 text-[14px] text-muted-foreground">
                Planning a home in Jaipur? Tell us about your rooms and design needs, and book a free first consultation.
              </p>

              <form onSubmit={handleSubmit} className="mt-7 space-y-5">
                <div className="grid gap-4 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="contact-first-name"
                      className="mb-2 block text-[13px] font-medium text-foreground"
                    >
                      First Name
                    </label>
                    <div className="relative">
                      <User className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                      <input
                        id="contact-first-name"
                        required
                        value={form.firstName}
                        onChange={handleChange('firstName')}
                        placeholder="Enter your first name..."
                        className="w-full rounded-full border border-primary/10 bg-white py-3 pl-11 pr-4 text-[13.5px] text-foreground placeholder:text-muted-foreground/75 focus:border-primary/40 focus:outline-none"
                      />
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="contact-last-name"
                      className="mb-2 block text-[13px] font-medium text-foreground"
                    >
                      Last Name
                    </label>
                    <div className="relative">
                      <User className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                      <input
                        id="contact-last-name"
                        required
                        value={form.lastName}
                        onChange={handleChange('lastName')}
                        placeholder="Enter your last name..."
                        className="w-full rounded-full border border-primary/10 bg-white py-3 pl-11 pr-4 text-[13.5px] text-foreground placeholder:text-muted-foreground/75 focus:border-primary/40 focus:outline-none"
                      />
                    </div>
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="contact-email"
                    className="mb-2 block text-[13px] font-medium text-foreground"
                  >
                    Email Address
                  </label>
                  <div className="relative">
                    <Mail className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                    <input
                      id="contact-email"
                      type="email"
                      required
                      value={form.email}
                      onChange={handleChange('email')}
                      placeholder="Enter your email address..."
                      className="w-full rounded-full border border-primary/10 bg-white py-3 pl-11 pr-4 text-[13.5px] text-foreground placeholder:text-muted-foreground/75 focus:border-primary/40 focus:outline-none"
                    />
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="contact-phone"
                    className="mb-2 block text-[13px] font-medium text-foreground"
                  >
                    Phone Number
                  </label>
                  <div className="flex items-center overflow-hidden rounded-full border border-primary/10 bg-white focus-within:border-primary/40">
                    <div className="relative flex items-center border-r border-primary/15">
                      <select
                        aria-label="Country code"
                        value={form.country}
                        onChange={handleChange('country')}
                        className="appearance-none bg-transparent py-3 pl-4 pr-8 text-[13.5px] font-medium text-foreground focus:outline-none"
                      >
                        {COUNTRY_CODES.map((c) => (
                          <option key={c.country} value={c.country}>
                            {c.callingCode}
                          </option>
                        ))}
                      </select>
                      <ChevronDown className="pointer-events-none absolute right-2.5 h-3.5 w-3.5 text-muted-foreground" />
                    </div>
                    <input
                      id="contact-phone"
                      type="tel"
                      value={form.phone}
                      onChange={handleChange('phone')}
                      placeholder={selectedCountry.placeholder}
                      className="w-full bg-transparent px-4 py-3 text-[13.5px] text-foreground placeholder:text-muted-foreground/75 focus:outline-none"
                    />
                    <Info
                      className="mr-4 h-4 w-4 shrink-0 text-muted-foreground/60"
                      aria-hidden="true"
                    />
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="contact-message"
                    className="mb-2 block text-[13px] font-medium text-foreground"
                  >
                    Message
                  </label>
                  <div className="relative rounded-[20px] border border-primary/10 bg-white px-5 pb-8 pt-3.5 focus-within:border-primary/40">
                    <textarea
                      id="contact-message"
                      required
                      maxLength={300}
                      rows={4}
                      value={form.message}
                      onChange={handleChange('message')}
                      placeholder="Tell us about your home and the rooms you want to change..."
                      className="w-full resize-none bg-transparent text-[13.5px] text-foreground placeholder:text-muted-foreground/75 focus:outline-none"
                    />
                    <span className="pointer-events-none absolute bottom-3 left-5 text-[12px] tabular-nums text-muted-foreground/75">
                      {form.message.length}/300
                    </span>
                  </div>
                </div>

                <button
                  type="submit"
                  disabled={status === 'sending'}
                  className="flex w-full items-center justify-center gap-2 rounded-full bg-primary px-6 py-3.5 text-[14px] font-medium text-primary-foreground transition-colors hover:bg-deep disabled:opacity-60"
                >
                  <span>{status === 'sending' ? 'Sending...' : 'Send enquiry'}</span>
                  <ArrowRight className="h-4 w-4" />
                </button>

                {status === 'sent' && (
                  <p role="status" className="text-[13px] font-medium text-primary">
                    Your enquiry has been sent. We’ll get in touch about your project.
                  </p>
                )}
                {status === 'error' && (
                  <p role="alert" className="text-[13px] font-medium text-red-700">
                    We couldn’t send your enquiry. Please try again or call{' '}
                    <a className="underline" href={`tel:${CONTACT_PHONE}`}>+91 96603 89898</a>.
                  </p>
                )}
                <p className="text-[12px] leading-[1.6] text-muted-foreground">
                  We’ll use your details to reply to your enquiry.{' '}
                  <button
                    type="button"
                    onClick={() => onNavigate('privacy')}
                    className="underline underline-offset-2"
                  >
                    Privacy Policy
                  </button>
                </p>
              </form>
            </div>
          </div>
        </section>

        {/* Reach Out To Us / Direct Channels */}
        <section className="mx-auto max-w-[1240px] px-5 pb-20 pt-4 md:px-8 lg:px-0">
          <span className="inline-block rounded-full bg-white px-4 py-1.5 text-[11.5px] font-medium text-foreground shadow-[0_1px_3px_rgba(11,85,117,0.06)]">
            Reach Out To Us
          </span>
          <h2 className="mt-5 font-display text-[36px] font-semibold leading-[1.1] tracking-[-0.02em] text-foreground md:text-[46px]">
            We’d Love to Hear From You.
          </h2>
          <p className="mt-3 text-[14px] text-muted-foreground">
            Prefer to call? Reach us at{' '}
            <a
              href={`tel:${CONTACT_PHONE}`}
              className="font-medium text-primary hover:underline"
            >
              +91 96603 89898
            </a>
          </p>

          <div className="mt-12 grid gap-8 md:grid-cols-2">
            <div className="flex items-start gap-4 md:block">
              <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-primary/10 text-primary">
                <Phone className="h-4 w-4" />
              </span>
              <div className="md:mt-4">
                <h3 className="font-body text-[15px] font-semibold tracking-normal text-foreground">
                  Call the Studio
                </h3>
                <p className="mt-1 text-[13px] text-muted-foreground">
                  Call us to discuss your home design needs.
                </p>
                <a
                  href={`tel:${CONTACT_PHONE}`}
                  className="mt-2 inline-block text-[13px] font-medium text-primary hover:underline"
                >
                  +91 96603 89898
                </a>
              </div>
            </div>

          </div>
        </section>

        {/* Our Services Banner Card */}
        <section className="mx-auto max-w-[1240px] px-5 pb-24 md:px-8 lg:px-0">
          <div className="grid overflow-hidden rounded-[24px] bg-white lg:grid-cols-[1.15fr_448px]">
            <div className="flex flex-col justify-between p-8 md:p-12 lg:p-14">
              <div>
                <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-primary">
                  OUR SERVICES
                </p>
                <h2 className="mt-4 font-display text-[32px] font-semibold leading-[1.08] tracking-[-0.02em] text-foreground md:text-[44px]">
                  Thoughtful design.
                  <br />
                  The right support for you.
                </h2>
                <p className="mt-4 max-w-[440px] text-[14.5px] leading-[1.65] text-muted-foreground">
                  From a single room to a complete home, discover the level of
                  design support that feels right for your project.
                </p>
                <button
                  type="button"
                  onClick={() => onNavigate('services')}
                  className="mt-8 inline-flex items-center gap-3 rounded-full bg-primary px-7 py-3.5 text-[13.5px] font-medium text-primary-foreground transition-colors hover:bg-deep"
                >
                  <span>View our services</span>
                  <ArrowUpRight className="h-4 w-4" />
                </button>
              </div>

              <p className="mt-10 text-[10.5px] uppercase tracking-[0.16em] text-muted-foreground/80">
                1–4 BHK HOMES &nbsp;&nbsp;/&nbsp;&nbsp; KITCHEN &amp; BATH
                DESIGN &nbsp;&nbsp;/&nbsp;&nbsp; BEDROOM SUITES
              </p>
            </div>

            <div className="min-h-[260px] lg:min-h-[360px]">
              <SiteImage
                src={IMAGES.contactServicesRoom}
                alt="Bright living room with curved sofa, olive tree, and steel-framed windows"
                className="h-full w-full"
              />
            </div>
          </div>
        </section>
      </main>

      <PageFaqSection />

      {/* Contact Page Footer */}
      <footer className="bg-primary text-primary-foreground">
        {/* Desktop Footer */}
        <div className="mx-auto hidden max-w-[1240px] px-5 pb-10 pt-16 md:block md:px-8 lg:px-0">
          <div className="grid grid-cols-[1.5fr_1fr_1fr_1fr] gap-10">
            <div>
              <button
                type="button"
                onClick={() => onNavigate('home', '#top')}
                className="flex items-center gap-3 text-left"
              >
                <span className="flex h-9 w-9 items-center justify-center rounded-full bg-primary-foreground font-display text-[12px] font-semibold tracking-tight text-primary">
                  CC
                </span>
                <span className="font-display text-[15px] font-semibold tracking-[0.12em]">
                  CINECORE
                </span>
              </button>
              <p className="mt-6 max-w-[230px] text-[13px] leading-[1.7] text-primary-foreground/80">
                Home interiors planned around your family and the way you live.
              </p>
            </div>

            <div>
              <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-primary-foreground/75">
                STUDIO
              </p>
              <nav className="mt-5 flex flex-col gap-3 text-[13px] text-primary-foreground/80">
                <button
                  type="button"
                  onClick={() => onNavigate('about')}
                  className="text-left transition-colors hover:text-white"
                >
                  About Us
                </button>
                <button
                  type="button"
                  onClick={() => onNavigate('portfolio')}
                  className="text-left transition-colors hover:text-white"
                >
                  Portfolio
                </button>
                <button
                  type="button"
                  onClick={() => onNavigate('services')}
                  className="text-left transition-colors hover:text-white"
                >
                  All Services
                </button>
                <button
                  type="button"
                  onClick={() => onNavigate('blog')}
                  className="text-left transition-colors hover:text-white"
                >
                  Blog
                </button>
                <button
                  type="button"
                  onClick={() => onNavigate('faq')}
                  className="text-left transition-colors hover:text-white"
                >
                  FAQ
                </button>
              </nav>
            </div>

            <div>
              <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-primary-foreground/75">
                SERVICES
              </p>
              <nav className="mt-5 flex flex-col gap-3 text-[13px] text-primary-foreground/80">
                <button
                  type="button"
                  onClick={() => onNavigate('1bhk')}
                  className="text-left transition-colors hover:text-white"
                >
                  1 BHK – 2 BHK Design
                </button>
                <button
                  type="button"
                  onClick={() => onNavigate('3bhk')}
                  className="text-left transition-colors hover:text-white"
                >
                  3 BHK – 4 BHK Design
                </button>
                <button
                  type="button"
                  onClick={() => onNavigate('kitchen')}
                  className="text-left transition-colors hover:text-white"
                >
                  Kitchen Design
                </button>
                <button
                  type="button"
                  onClick={() => onNavigate('bathroom')}
                  className="text-left transition-colors hover:text-white"
                >
                  Bathroom &amp; Bedroom
                </button>
              </nav>
            </div>

            <div>
              <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-primary-foreground/75">
                FOLLOW ALONG
              </p>
              <nav className="mt-5 flex flex-col gap-3 text-[13px] text-primary-foreground/80">
                <a
                  href="https://instagram.com"
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1.5 transition-colors hover:text-white"
                >
                  Instagram <ArrowUpRight className="h-3.5 w-3.5" />
                </a>
                <a
                  href="https://pinterest.com"
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1.5 transition-colors hover:text-white"
                >
                  Pinterest <ArrowUpRight className="h-3.5 w-3.5" />
                </a>
                <a
                  href="https://linkedin.com"
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1.5 transition-colors hover:text-white"
                >
                  LinkedIn <ArrowUpRight className="h-3.5 w-3.5" />
                </a>
              </nav>
            </div>
          </div>

          <div className="mt-16 flex items-center justify-between border-t border-primary-foreground/15 pt-6 text-[12px] text-primary-foreground/75">
            <p>© {new Date().getFullYear()} Cinecore. All rights reserved.</p>
            <div className="flex flex-wrap gap-7">
              <button
                type="button"
                onClick={() => onNavigate('privacy')}
                className="transition-colors hover:text-white"
              >
                Privacy Policy
              </button>
              <button
                type="button"
                onClick={() => onNavigate('terms')}
                className="transition-colors hover:text-white"
              >
                Terms &amp; Conditions
              </button>
              <button
                type="button"
                onClick={() => onNavigate('disclaimer')}
                className="transition-colors hover:text-white"
              >
                Disclaimer
              </button>
              <button
                type="button"
                onClick={() => onNavigate('cookies')}
                className="transition-colors hover:text-white"
              >
                Cookie Policy
              </button>
            </div>
          </div>
        </div>

        {/* Mobile Footer */}
        <div className="px-5 pb-8 pt-12 md:hidden">
          <p className="font-display text-[16px] font-semibold tracking-[0.12em]">
            CINECORE
          </p>
          <p className="mt-3 max-w-[230px] text-[13px] leading-[1.6] text-primary-foreground/75">
            Interiors with intention. Designing for the way you live.
          </p>

          <p className="mt-8 text-[13px] font-medium text-primary-foreground">
            Sign up for our newsletter
          </p>
          <form
            onSubmit={handleNewsletter}
            className="mt-3 flex items-center rounded-full border border-primary-foreground/25 px-4 py-2"
          >
            <input
              type="email"
              required
              value={newsletterEmail}
              onChange={(e) => setNewsletterEmail(e.target.value)}
              placeholder="Enter your email address"
              aria-label="Enter your email address"
              className="w-full bg-transparent text-[13px] text-primary-foreground placeholder:text-primary-foreground/60 focus:outline-none"
            />
            <button
              type="submit"
              disabled={newsletterStatus === 'sending'}
              aria-label="Sign up"
              className="ml-2 shrink-0 text-primary-foreground disabled:opacity-60"
            >
              <ArrowRight className="h-4 w-4" />
            </button>
          </form>
          {newsletterStatus === 'sent' && (
            <p role="status" className="mt-2 text-[12px] text-primary-foreground/85">
              Thanks. Your signup has been sent.
            </p>
          )}
          {newsletterStatus === 'error' && (
            <p role="alert" className="mt-2 text-[12px] text-primary-foreground/85">
              We couldn’t send that just now. Please try again later.
            </p>
          )}

          <p className="mt-8 text-[12px] font-medium text-primary-foreground/90">
            Explore
          </p>
          <nav className="mt-3 flex flex-wrap gap-5 text-[13px] text-primary-foreground/80">
            <button type="button" onClick={() => onNavigate('home', '#top')}>
              Home
            </button>
            <button type="button" onClick={() => onNavigate('about')}>
              About Us
            </button>
            <button type="button" onClick={() => onNavigate('portfolio')}>
              Portfolio
            </button>
            <button type="button" onClick={() => onNavigate('services')}>
              Services
            </button>
          </nav>

          <div className="mt-7 flex flex-wrap items-center gap-3 text-[12.5px] text-primary-foreground/85">
            <button type="button" onClick={() => onNavigate('blog')}>
              Blog
            </button>
            <span aria-hidden="true">·</span>
            <button type="button" onClick={() => onNavigate('faq')}>
              FAQ
            </button>
            <span aria-hidden="true">·</span>
            <button type="button" onClick={() => onNavigate('privacy')}>
              Privacy Policy
            </button>
            <span aria-hidden="true">·</span>
            <button type="button" onClick={() => onNavigate('terms')}>
              Terms
            </button>
            <span aria-hidden="true">·</span>
            <button type="button" onClick={() => onNavigate('disclaimer')}>
              Disclaimer
            </button>
            <span aria-hidden="true">·</span>
            <button type="button" onClick={() => onNavigate('cookies')}>
              Cookie Policy
            </button>
          </div>

          <div className="mt-4 flex gap-5 text-[11px] uppercase tracking-[0.14em] text-primary-foreground/70">
            <a href="https://instagram.com" target="_blank" rel="noreferrer">
              IG
            </a>
            <a href="https://pinterest.com" target="_blank" rel="noreferrer">
              PIN
            </a>
            <a href={`tel:${CONTACT_PHONE}`}>CALL</a>
          </div>

          <div className="mt-8 flex items-center justify-between border-t border-primary-foreground/15 pt-5 text-[11px] text-primary-foreground/70">
            <p>© {new Date().getFullYear()} Cinecore</p>
            <p>Mobile experience</p>
          </div>
        </div>
      </footer>
    </div>
  );
}

