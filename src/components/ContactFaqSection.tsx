import { type ChangeEvent, type FormEvent, useState } from 'react';
import { Plus } from 'lucide-react';
import { HOME_FAQS, IMAGES, INTEREST_OPTIONS } from '../data/atelierData';
import { Reveal } from './Reveal';
import { SiteImage } from './SiteImage';

const inputClass =
  'w-full rounded-[5px] border border-primary/10 bg-[#F3F9FB] px-4 py-3 text-[13.5px] text-foreground placeholder:text-muted-foreground/70 focus:border-primary/40 focus:outline-none';

export function ContactFaqSection() {
  const [form, setForm] = useState({
    name: '',
    email: '',
    interest: '',
    message: '',
  });
  const [status, setStatus] = useState<'idle' | 'draft'>('idle');
  const [openFaq, setOpenFaq] = useState<string | null>(null);

  const handleField =
    (field: keyof typeof form) =>
    (e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
      setForm((prev) => ({ ...prev, [field]: e.target.value }));
    };

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const subject = encodeURIComponent(`Project enquiry — ${form.interest}`);
    const body = encodeURIComponent(
      `Name: ${form.name}\nEmail: ${form.email}\nInterested in: ${form.interest}\n\n${form.message}`,
    );
    window.location.href = `mailto:hello@atelierverde.com?subject=${subject}&body=${body}`;
    setStatus('draft');
  };

  return (
    <section id="contact" className="cv-auto bg-secondary">
      <div className="mx-auto max-w-[1240px] px-5 pb-24 md:px-8 lg:px-0">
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
              <h2 className="mt-5 max-w-[560px] font-display text-[32px] font-semibold leading-[1.1] tracking-[-0.02em] text-primary-foreground md:text-[46px]">
                Let’s shape a home that feels like yours.
              </h2>
              <p className="mt-4 max-w-[420px] text-[14px] leading-[1.75] text-primary-foreground/70">
                Tell us about the site or property, where the project is, and
                what kind of support you need.
              </p>

              <form
                onSubmit={handleSubmit}
                className="mt-10 rounded-[11px] bg-white p-4 md:p-5"
              >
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
                    className={`${inputClass} min-h-[48px] resize-y`}
                  />
                  <button
                    type="submit"
                    className="shrink-0 rounded-[5px] bg-primary px-8 py-3 text-[13px] font-medium text-primary-foreground transition-colors hover:bg-deep disabled:opacity-60 md:w-[220px]"
                  >
                    Send enquiry
                  </button>
                </div>

                {status === 'draft' && (
                  <p role="status" className="mt-3 text-[13px] text-primary">
                    Your email app should open with your enquiry. Send the draft to contact the studio. If it does not open, email{' '}
                    <a className="font-medium underline" href="mailto:hello@atelierverde.com">hello@atelierverde.com</a>.
                  </p>
                )}
              </form>
            </div>
          </div>
        </Reveal>

        <Reveal delay={0.08} className="mt-16">
          <p className="eyebrow text-primary/70">FAQ</p>
          <h2 className="mt-5 max-w-[560px] font-display text-[30px] font-semibold leading-[1.14] tracking-[-0.02em] text-foreground md:text-[40px]">
            A few things you might be wondering.
          </h2>

          <div className="mt-10">
            {HOME_FAQS.map((item) => {
              const isOpen = openFaq === item.q;
              return (
                <div
                  key={item.q}
                  className="border-b border-primary/20 border-t-0"
                >
                  <h3>
                    <button
                      type="button"
                      aria-expanded={isOpen}
                      data-state={isOpen ? 'open' : 'closed'}
                      onClick={() =>
                        setOpenFaq((prev) => (prev === item.q ? null : item.q))
                      }
                      className="group flex w-full items-center justify-between gap-6 py-6 text-left font-display text-[18px] font-normal text-foreground transition-all md:text-[21px]"
                    >
                      <span className="flex w-full items-center justify-between gap-6">
                        {item.q}
                        <Plus
                          className={`h-4 w-4 shrink-0 text-primary transition-transform duration-300 ${
                            isOpen ? 'rotate-45' : ''
                          }`}
                        />
                      </span>
                    </button>
                  </h3>
                  {isOpen && (
                    <div className="max-w-[760px] pb-6 text-[14px] leading-[1.8] text-muted-foreground">
                      {item.a}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
