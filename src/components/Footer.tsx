import { type FormEvent, useState } from 'react';
import { ArrowRight } from 'lucide-react';
import {
  FOOTER_SERVICE_LINKS,
  NAV_LINKS,
  type PageRoute,
} from '../data/atelierData';

interface FooterProps {
  onNavigate: (page: PageRoute, sectionId?: string) => void;
}

export function Footer({ onNavigate }: FooterProps) {
  const [email, setEmail] = useState('');
  const [status, setStatus] = useState<'idle' | 'draft'>('idle');

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const subject = encodeURIComponent('Newsletter signup request');
    const body = encodeURIComponent(`Please add ${email} to the Cinecore newsletter.`);
    window.location.href = `mailto:Kajay005005@gmail.com?subject=${subject}&body=${body}`;
    setStatus('draft');
  };

  return (
    <footer className="cv-auto bg-primary text-primary-foreground">
      <div className="section-space mx-auto max-w-[1240px] px-5 md:px-8 xl:px-0">
        <div className="grid grid-cols-2 gap-x-8 gap-y-10 lg:grid-cols-[1.35fr_0.85fr_0.95fr_1.2fr] lg:gap-10">
          <div className="col-span-2 lg:col-span-1">
            <img
              src="/images/cinecore-secondary-transparent.webp"
              alt="Cinecore Interior Design — We design for the life inside the building."
              width={942}
              height={549}
              loading="lazy"
              decoding="async"
              className="aspect-[942/549] h-auto w-[240px] max-w-full"
            />
            <p className="mt-5 max-w-[300px] text-[13.5px] leading-[1.8] text-primary-foreground/75">
              Interior design for property developers and private clients. Every
              property type, every stage, considered in detail.
            </p>
            <div className="mt-4 space-y-1 text-[13.5px] leading-[1.6] text-primary-foreground/85">
              <p className="font-medium text-primary-foreground">Ajay Verma</p>
              <p>Jaipur, Rajasthan</p>
              <p>
                <a
                  href="tel:9660389898"
                  className="transition-colors hover:text-primary-foreground"
                >
                  9660389898
                </a>
              </p>
            </div>
          </div>

          <div>
            <p className="eyebrow text-primary-foreground/60">Explore</p>
            <nav className="mt-4 flex flex-col gap-3">
              {NAV_LINKS.map((link) => (
                <a
                  key={link.label}
                  href={link.href}
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate(
                      link.page,
                      link.page === 'home' ? link.href : undefined,
                    );
                  }}
                  className="text-[13.5px] text-primary-foreground/75 transition-colors hover:text-primary-foreground"
                >
                  {link.label}
                </a>
              ))}
              <a
                href="/blog/"
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate('blog');
                }}
                className="text-[13.5px] text-primary-foreground/75 transition-colors hover:text-primary-foreground"
              >
                Blog
              </a>
              <a
                href="/faq/"
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate('faq');
                }}
                className="text-[13.5px] text-primary-foreground/75 transition-colors hover:text-primary-foreground"
              >
                FAQ
              </a>
            </nav>
          </div>

          <div>
            <p className="eyebrow text-primary-foreground/60">Services</p>
            <nav className="mt-4 flex flex-col gap-3">
              {FOOTER_SERVICE_LINKS.map((link) => (
                <a
                  key={link.page}
                  href={link.href}
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate(link.page);
                  }}
                  className="text-[13.5px] text-primary-foreground/75 transition-colors hover:text-primary-foreground"
                >
                  {link.label}
                </a>
              ))}
            </nav>
          </div>

          <div className="col-span-2 lg:col-span-1">
            <p className="eyebrow text-primary-foreground/60">Newsletter</p>
            <p className="mt-4 text-[13.5px] leading-[1.8] text-primary-foreground/75">
              Sign up for our newsletter — new projects and studio notes, a few
              times a year.
            </p>
            <form
              onSubmit={handleSubmit}
              className="mt-4 flex items-center gap-2 border-b border-primary-foreground/25 pb-2"
            >
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Your email address"
                aria-label="Your email address"
                className="w-full bg-transparent py-1 text-[13.5px] text-primary-foreground placeholder:text-primary-foreground/60 focus:outline-none"
              />
              <button
                type="submit"
                aria-label="Sign up for the newsletter"
                className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-secondary text-primary transition-colors hover:bg-white disabled:opacity-60"
              >
                <ArrowRight className="h-4 w-4" />
              </button>
            </form>
            {status === 'draft' && (
              <p role="status" className="mt-2 text-[12px] text-primary-foreground">
                Send the email draft to request a signup.
              </p>
            )}
          </div>
        </div>

        <div className="mt-12 flex flex-col gap-3 border-t border-primary-foreground/15 pt-6 text-[12px] text-primary-foreground/70 sm:flex-row sm:items-center sm:justify-between">
          <p>© {new Date().getFullYear()} Cinecore Interior Design. All rights reserved.</p>
          <div className="flex flex-wrap gap-6">
            <a
              href="/privacy-policy/"
              onClick={(e) => {
                e.preventDefault();
                onNavigate('privacy');
              }}
              className="transition-colors hover:text-primary-foreground"
            >
              Privacy Policy
            </a>
            <a
              href="/terms/"
              onClick={(e) => {
                e.preventDefault();
                onNavigate('terms');
              }}
              className="transition-colors hover:text-primary-foreground"
            >
              Terms &amp; Conditions
            </a>
            <a
              href="/disclaimer/"
              onClick={(e) => {
                e.preventDefault();
                onNavigate('disclaimer');
              }}
              className="transition-colors hover:text-primary-foreground"
            >
              Disclaimer
            </a>
            <a
              href="/cookie-policy/"
              onClick={(e) => {
                e.preventDefault();
                onNavigate('cookies');
              }}
              className="transition-colors hover:text-primary-foreground"
            >
              Cookie Policy
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}

