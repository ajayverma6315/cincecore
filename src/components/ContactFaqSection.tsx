import { type ChangeEvent, type FormEvent, useState } from 'react';
import { Plus } from 'lucide-react';
import { HOME_FAQS, IMAGES, INTEREST_OPTIONS, type PageRoute } from '../data/atelierData';
import { Reveal } from './Reveal';
import { SiteImage } from './SiteImage';
import {
  CONTACT_EMAIL,
  CONTACT_PHONE,
  CONTACT_PHONE_DISPLAY,
  DEFAULT_THANK_YOU_URL,
  FORM_ACTION_URL,
  FormSubmitError,
  isInIframe,
  isValidEmail,
  submitFormNatively,
  submitToFormSubmit,
} from '../lib/formSubmit';

interface ContactFaqSectionProps {
  onNavigate?: (page: PageRoute, sectionId?: string) => void;
}

const inputClass =
  'w-full rounded-full border border-primary/10 bg-[#F3F9FB] px-4 py-3 text-[13.5px] text-foreground placeholder:text-muted-foreground/70 focus:border-primary/40 focus:outline-none';

export function ContactFaqSection({ onNavigate }: ContactFaqSectionProps) {
  const [form, setForm] = useState({
    name: '',
    email: '',
    interest: '',
    message: '',
  });
  const [status, setStatus] = useState<'idle' | 'sending' | 'sent' | 'error'>('idle');
  const [errorMessage, setErrorMessage] = useState('');

  const handleField =
    (field: keyof typeof form) =>
    (e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
      if (status === 'error') {
        setStatus('idle');
        setErrorMessage('');
      }
      setForm((prev) => ({ ...prev, [field]: e.target.value }));
    };

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const formElement = e.currentTarget;
    const honeypot = new FormData(formElement).get('_honey');
    if (typeof honeypot === 'string' && honeypot.trim()) return;

    const name = form.name.trim();
    const email = form.email.trim();
    const interest = form.interest.trim();
    const message = form.message.trim();

    if (!name) {
      setStatus('error');
      setErrorMessage('Please enter your name.');
      return;
    }
    if (!isValidEmail(email)) {
      setStatus('error');
      setErrorMessage('Please enter a valid email address.');
      return;
    }
    if (!interest) {
      setStatus('error');
      setErrorMessage('Please select what you are interested in.');
      return;
    }

    setStatus('sending');
    setErrorMessage('');
    try {
      await submitToFormSubmit({
        _subject: `Home enquiry — ${interest}`,
        name,
        email,
        interest,
        message,
      });
      setStatus('sent');
      setForm({ name: '', email: '', interest: '', message: '' });
      onNavigate?.('thankyou');
    } catch (error) {
      if (
        error instanceof FormSubmitError &&
        (error.kind === 'network' ||
          error.kind === 'activation' ||
          error.kind === 'server') &&
        navigator.onLine !== false &&
        !isInIframe()
      ) {
        submitFormNatively(formElement);
        return;
      }
      setStatus('error');
      setErrorMessage(
        error instanceof Error && error.message
          ? error.message
          : 'We could not send your enquiry. Please try again.',
      );
    }
  };

  return (
    <section id="contact" className="cv-auto bg-secondary">
      <div className="section-space mx-auto max-w-[1240px] px-5 md:px-8 xl:px-0">
        <Reveal>
          <div className="relative overflow-hidden rounded-[18px] bg-banner">
            <div className="absolute inset-0">
              <SiteImage
                src={IMAGES.architecture}
                alt="Contemporary residential building at dusk"
                className="h-full w-full"
              />
              <div className="absolute inset-0 bg-gradient-to-r from-deep/95 via-deep/80 to-deep/25" />
            </div>

            <div className="relative px-6 py-14 md:px-14 md:py-16">
              <p className="eyebrow text-primary-foreground/60">Enquiries</p>
              <h2 className="mt-4 max-w-[560px] font-display text-[32px] font-semibold leading-[1.1] tracking-[-0.02em] text-primary-foreground md:text-[46px]">
                Let’s shape a home that feels like yours.
              </h2>
              <p className="mt-4 max-w-[420px] text-[14px] leading-[1.75] text-primary-foreground/70">
                Tell us about the site or property, where the project is, and
                what kind of support you need.
              </p>

              <form
                action={FORM_ACTION_URL}
                method="POST"
                noValidate
                onSubmit={handleSubmit}
                className="mt-8 rounded-[18px] bg-white p-4 md:p-5"
              >
                <input
                  type="hidden"
                  name="_subject"
                  readOnly
                  value={form.interest ? `Home enquiry — ${form.interest}` : 'New Cinecore home enquiry'}
                />
                <input type="hidden" name="_captcha" readOnly value="false" />
                <input type="hidden" name="_template" readOnly value="table" />
                <input
                  type="hidden"
                  name="_next"
                  defaultValue={DEFAULT_THANK_YOU_URL}
                />
                <div aria-hidden="true" className="hidden">
                  <input
                    id="home-contact-hp"
                    type="text"
                    name="_honey"
                    tabIndex={-1}
                    autoComplete="new-password"
                    data-lpignore="true"
                    data-1p-ignore="true"
                  />
                </div>
                <div className="grid gap-3 md:grid-cols-3">
                  <input
                    name="name"
                    required
                    value={form.name}
                    onChange={handleField('name')}
                    placeholder="Your name"
                    aria-label="Your name"
                    className={inputClass}
                  />
                  <input
                    name="email"
                    required
                    type="email"
                    value={form.email}
                    onChange={handleField('email')}
                    placeholder="Email address"
                    aria-label="Email address"
                    className={inputClass}
                  />
                  <select
                    name="interest"
                    required
                    value={form.interest}
                    onChange={handleField('interest')}
                    aria-label="I’m interested in"
                    className={inputClass}
                  >
                    <option value="" className="bg-[#172f52] text-foreground">I’m interested in…</option>
                    {INTEREST_OPTIONS.map((opt) => (
                      <option key={opt} value={opt} className="bg-[#172f52] text-foreground">
                        {opt}
                      </option>
                    ))}
                  </select>
                </div>

                <div className="mt-3 flex flex-col gap-3 md:flex-row">
                  <textarea
                    name="message"
                    value={form.message}
                    onChange={handleField('message')}
                    placeholder="Tell us about your space"
                    aria-label="Tell us about your space"
                    rows={2}
                    className={`${inputClass} min-h-[48px] resize-y rounded-[18px]`}
                  />
                  <button
                    type="submit"
                    disabled={status === 'sending'}
                    className="shrink-0 rounded-full bg-primary px-8 py-3 text-[13px] font-medium text-primary-foreground transition-colors hover:bg-deep disabled:opacity-60 md:w-[220px]"
                  >
                    {status === 'sending' ? 'Sending…' : 'Send enquiry'}
                  </button>
                </div>

                {status === 'sent' && (
                  <p role="status" className="mt-3 text-[13px] text-primary">
                    Thanks. Your enquiry has been sent.
                  </p>
                )}
                {status === 'error' && (
                  <div
                    role="alert"
                    className="mt-3 rounded-[14px] border border-rose-300/35 bg-rose-500/15 px-4 py-3 text-[13px] leading-[1.6] text-rose-100"
                  >
                    <p className="font-medium">
                      {errorMessage || 'We could not send your enquiry.'}
                    </p>
                    <p className="mt-1 text-rose-100/90">
                      Call{' '}
                      <a className="underline underline-offset-2" href={`tel:${CONTACT_PHONE}`}>
                        {CONTACT_PHONE_DISPLAY}
                      </a>{' '}
                      or email{' '}
                      <a className="underline underline-offset-2" href={`mailto:${CONTACT_EMAIL}`}>
                        {CONTACT_EMAIL}
                      </a>
                      .
                    </p>
                  </div>
                )}
              </form>
            </div>
          </div>
        </Reveal>

        <Reveal delay={0.08} className="mt-12 md:mt-16">
          <p className="eyebrow text-primary/70">FAQ</p>
          <h2 className="mt-4 max-w-[560px] font-body text-[30px] font-medium leading-[1.14] tracking-[-0.02em] text-foreground md:text-[40px]">
            A few things you might be wondering.
          </h2>

          <div className="mt-8 md:mt-10">
            {HOME_FAQS.map((item) => (
              <details key={item.q} className="group border-b border-primary/20">
                <summary className="flex cursor-pointer list-none items-center justify-between gap-6 py-5 text-left font-body md:py-6 text-[18px] font-normal text-foreground md:text-[21px]">
                  <span>{item.q}</span>
                  <Plus className="h-4 w-4 shrink-0 text-primary transition-transform duration-300 group-open:rotate-45" />
                </summary>
                <div className="max-w-[760px] pb-6 text-[14px] leading-[1.8] text-muted-foreground">
                  {item.a}
                </div>
              </details>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}

