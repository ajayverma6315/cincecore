import { useEffect, useState } from 'react';
import { ArrowRight, Menu, X } from 'lucide-react';
import {
  NAV_LINKS,
  type PageRoute,
  SERVICE_PAGES,
} from '../data/atelierData';

interface HeaderProps {
  currentPage: PageRoute;
  onNavigate: (page: PageRoute, sectionId?: string) => void;
}

export function Header({ currentPage, onNavigate }: HeaderProps) {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const isHomePage = currentPage === 'home';
  const hasMobileGlass = isHomePage || currentPage === '1bhk';

  useEffect(() => {
    const updateScrolled = () => setScrolled(window.scrollY > 16);
    updateScrolled();
    window.addEventListener('scroll', updateScrolled, { passive: true });
    return () => window.removeEventListener('scroll', updateScrolled);
  }, []);

  const handleNavClick = (
    page: PageRoute,
    href: string,
  ) => {
    setOpen(false);
    onNavigate(page, page === 'home' ? href : undefined);
  };

  return (
    <header data-scrolled={scrolled} className={`sticky top-0 z-50 text-primary-foreground transition-[background-color,backdrop-filter] duration-300 ${hasMobileGlass ? "border-b border-primary-foreground/20 bg-primary/70 backdrop-blur-[32px] lg:border-b-0 lg:bg-primary lg:backdrop-blur-none" : "bg-primary"} ${isHomePage && scrolled ? "lg:border-b lg:border-primary-foreground/10 lg:bg-primary/75 lg:backdrop-blur-md" : ""}`}>
      <div className="mx-auto grid h-[72px] max-w-[1240px] grid-cols-[1fr_auto] items-center px-5 md:px-8 lg:h-[76px] lg:grid-cols-[1fr_auto_1fr] xl:px-0">
        <a
          href="/"
          onClick={(e) => {
            e.preventDefault();
            handleNavClick('home', '/');
          }}
          className="flex items-center gap-2 md:gap-3"
        >
          <img
            src="/images/cinecore-mark.webp"
            alt=""
            className="h-10 w-[76px] object-contain md:h-12 md:w-[92px]"
          />
          <span className="leading-none">
            <span className="block font-display text-[14px] tracking-[0.1em] md:text-[17px] md:tracking-[0.14em]">
              CINECORE
            </span>
            <span className="mt-1 block text-[8px] uppercase tracking-[0.2em] text-primary-foreground/60 md:text-[9px] md:tracking-[0.28em]">
              Interior Design
            </span>
          </span>
        </a>

<nav className={`hidden items-center gap-1 rounded-full border p-2 shadow-[0_8px_30px_rgba(0,0,0,0.18)] transition-all duration-300 lg:flex ${scrolled ? 'border-white/25 bg-[#8fb5df]/30 backdrop-blur-[90px]' : 'border-white/20 bg-[#8fb5df]/30 backdrop-blur-[90px]'}`}>
          {NAV_LINKS.map((link) => {
            const isServiceRoute =
              currentPage === 'services' || currentPage in SERVICE_PAGES;
            const isActive =
              (link.page === 'services' && isServiceRoute) ||
              (link.page !== 'home' && link.page === currentPage);
            return (
              <a
                key={link.label}
                href={link.href}
                onClick={(e) => {
                  e.preventDefault();
                  handleNavClick(link.page, link.href);
                }}
                className={`whitespace-nowrap px-5 py-3 text-[13px] transition-colors ${
                  isActive
                    ? 'font-semibold text-primary-foreground'
                    : 'text-primary-foreground/85 hover:text-primary-foreground'
                }`}
              >
                {link.label}
              </a>
            );
          })}
        </nav>

        <div className="flex items-center gap-3 lg:justify-end">
          <a
            href="/contact"
            onClick={(e) => {
              e.preventDefault();
              handleNavClick('contact', '/contact');
            }}
            className="hidden lg:-translate-x-6 items-center gap-2 whitespace-nowrap rounded-full bg-primary px-7 py-[13px] text-[13px] font-medium text-primary-foreground shadow-[0_8px_24px_rgba(255,54,134,0.24)] transition-colors hover:bg-primary/90 md:inline-flex"
          >
            <span>Book a consultation</span>
            <ArrowRight className="h-4 w-4" />
          </a>
          <button
            type="button"
            onClick={() => setOpen((prev) => !prev)}
            aria-label={open ? 'Close menu' : 'Open menu'}
            aria-expanded={open}
            aria-controls="mobile-navigation"
            className="inline-flex h-11 items-center justify-center gap-2 rounded-full border border-primary-foreground/25 px-3 text-[12px] font-medium lg:hidden"
          >
            {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {open && (
        <div id="mobile-navigation" className={`border-t border-primary-foreground/15 px-5 pb-6 pt-4 lg:hidden ${hasMobileGlass ? "bg-primary/75 backdrop-blur-[32px]" : "bg-primary"}`}>
          <nav className="flex flex-col">
            {NAV_LINKS.map((link) => (
              <a
                key={link.label}
                href={link.href}
                onClick={(e) => {
                  e.preventDefault();
                  handleNavClick(link.page, link.href);
                }}
                className="border-b border-primary-foreground/10 py-3 text-[15px] text-primary-foreground/85 transition-colors hover:text-primary-foreground"
              >
                {link.label}
              </a>
            ))}
          </nav>
          <a
            href="/contact"
            onClick={(e) => {
              e.preventDefault();
              handleNavClick('contact', '/contact');
            }}
            className="mt-5 inline-flex items-center gap-2 rounded-full bg-primary px-6 py-3 text-[13px] font-medium text-primary-foreground shadow-[0_8px_24px_rgba(255,54,134,0.24)]"
          >
            <span>Book a consultation</span>
            <ArrowRight className="h-4 w-4" />
          </a>
        </div>
      )}
    </header>
  );
}
