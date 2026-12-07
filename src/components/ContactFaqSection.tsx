import { type ChangeEvent, type FormEvent, useState } from 'react';
import { Plus } from 'lucide-react';
import { HOME_FAQS, IMAGES, INTEREST_OPTIONS } from '../data/atelierData';
import { Reveal } from './Reveal';
import { SiteImage } from './SiteImage';

const inputClass =
  'w-full rounded-full border border-primary/10 bg-[#F3F9FB] px-4 py-3 text-[13.5px] text-foreground placeholder:text-muted-foreground/70 focus:border-primary/40 focus:outline-none';

export function ContactFaqSection() {
  const [form, setForm] = useState({
    name: '',
    email: '',
    interest: '',
    message: '',
  });
  const [status, setStatus] = useState<'idle' | 'sending' | 'sent' | 'error'>('idle');

  const handleField =
    (field: keyof typeof form) =>
    (e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
      setForm((prev) => ({ ...prev, [field]: e.target.value }));
    };

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const formElement = e.currentTarget;
    const honeypot = new FormData(formElement).get('_honey');
    if (typeof honeypot === 'string' && honeypot.trim()) return;

    setStatus('sending');
    try {
      const response = await fetch('https://formsubmit.co/ajax/Kajay005005@gmail.com', {
        method: 'POST',
        headers: {
          Accept: 'application/json',
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          _honey: '',
          _subject: `Home enquiry — ${form.interest}`,
          name: form.name,
          email: form.email,
          interest: form.interest,
          message: form.message,
        }),
      });
      const result = await response.json().catch(() => null);
      if (!response.ok || result?.success === false || result?.success === 'false') {
        throw new Error('Form submission failed.');
      }
      setStatus('sent');
      setForm({ name: '', email: '', interest: '', message: '' });
    } catch {
      setStatus('error');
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
                onSubmit={handleSubmit}
                className="mt-8 rounded-[18px] bg-white p-4 md:p-5"
              >
                <div aria-hidden="true" className="absolute left-[-10000px] top-auto h-px w-px overflow-hidden">
                  <label htmlFor="home-contact-website">Leave this field empty</label>
                  <input id="home-contact-website" type="text" name="_honey" tabIndex={-1} autoComplete="off" />
                </div>
                <div className="grid gap-3 md:grid-cols-3">
                  <input
                    required
                    value={form.name}
                    onChange={handleField('name')}
                    placeholder="Your name"
                    aria-label="Your name"
                    className={inputClass}
                  />
                  <input
                    required
                    type="email"
                    value={form.email}
                    onChange={handleField('email')}
                    placeholder="Email address"
                    aria-label="Email address"
                    className={inputClass}
                  />
                  <select
                    required
                    value={form.interest}
                    onChange={handleField('interest')}
                    aria-label="I’m interested in"
                    className={inputClass}
                  >
                    <option value="">I’m interested in…</option>
                    {INTEREST_OPTIONS.map((opt) => (
                      <option key={opt} value={opt}>
                        {opt}
                      </option>
                    ))}
                  </select>
                </div>

                <div className="mt-3 flex flex-col gap-3 md:flex-row">
                  <textarea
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
                  <p role="alert" className="mt-3 text-[13px] text-primary-foreground">
                    We could not send your enquiry. Please try again.
                  </p>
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

