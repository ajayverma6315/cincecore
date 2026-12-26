import { type ChangeEvent, type FormEvent, useState } from 'react';
import {
  ArrowRight,
  ArrowUpRight,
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
    phone: '',
    message: '',
  });
  const [status, setStatus] = useState<'idle' | 'sending' | 'sent' | 'error'>('idle');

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
    const honeypot = new FormData(e.currentTarget).get('_honey');
    if (typeof honeypot === 'string' && honeypot.trim()) return;
    if (!/^[6-9]\d{9}$/.test(form.phone)) {
      e.currentTarget.querySelector<HTMLInputElement>('#contact-phone')?.reportValidity();
      return;
    }
    setStatus('sending');
    try {
      await sendFormSubmission({
        _honey: '',
        _subject: `New Cinecore enquiry from ${form.firstName} ${form.lastName}`,
        name: `${form.firstName} ${form.lastName}`,
        email: form.email,
        phone: `+91 ${form.phone}`,
        message: form.message,
      });
      setStatus('sent');
      setForm({ firstName: '', lastName: '', email: '', phone: '', message: '' });
      onNavigate('thankyou');
    } catch {
      setStatus('error');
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
                <div aria-hidden="true" className="absolute left-[-10000px] top-auto h-px w-px overflow-hidden">
                  <label htmlFor="contact-website">Leave this field empty</label>
                  <input id="contact-website" type="text" name="_honey" tabIndex={-1} autoComplete="off" />
                </div>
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
                    <span className="border-r border-primary/15 px-4 py-3 text-[13.5px] font-medium text-foreground">
                      +91
                    </span>
                    <input
                      id="contact-phone"
                      type="tel"
                      required
                      minLength={10}
                      maxLength={10}
                      pattern="[6-9][0-9]{9}"
                      inputMode="numeric"
                      autoComplete="tel-national"
                      aria-describedby="contact-phone-help"
                      value={form.phone}
                      onChange={(e) =>
                        setForm((prev) => ({
                          ...prev,
                          phone: e.target.value.replace(/\D/g, '').slice(0, 10),
                        }))
                      }
                      placeholder="10-digit mobile number"
                      className="w-full bg-transparent px-4 py-3 text-[13.5px] text-foreground placeholder:text-muted-foreground/75 focus:outline-none"
                    />
                  </div>
                  <p id="contact-phone-help" className="mt-2 text-[12px] text-muted-foreground">
                    Enter 10 digits starting with 6, 7, 8 or 9.
                  </p>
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

            <div className="aspect-[4/4.5] lg:aspect-auto lg:min-h-[380px]">
              <SiteImage
                src={IMAGES.contactServicesRoom}
                alt="Bright living room with curved sofa, olive tree, and steel-framed windows"
                sizes="(max-width: 1023px) 92vw, 448px"
                className="h-full w-full"
              />
            </div>
          </div>
        </section>
      </main>

      <PageFaqSection />

    </div>
  );
}

