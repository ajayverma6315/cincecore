import { useState } from 'react';
import { ArrowUpRight, Menu, X } from 'lucide-react';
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

  const handleNavClick = (
    page: PageRoute,
    href: string,
  ) => {
    setOpen(false);
    onNavigate(page, page === 'home' ? href : undefined);
  };

  return (
    <header className="sticky top-0 z-50 bg-primary text-primary-foreground">
      <div className="mx-auto flex h-[72px] max-w-[1240px] items-center justify-between px-5 md:h-[88px] md:px-8 lg:px-0">
        <a
          href="#top"
          onClick={(e) => {
            e.preventDefault();
            handleNavClick('home', '#top');
          }}
          className="flex items-center gap-2 md:gap-3"
        >
          <span className="flex h-9 w-9 items-center justify-center rounded-full bg-primary-foreground font-display text-[12px] tracking-tight text-primary md:h-10 md:w-10 md:text-[13px]">
            AV
          </span>
          <span className="leading-none">
            <span className="block font-display text-[14px] tracking-[0.1em] md:text-[17px] md:tracking-[0.14em]">
              ATELIER VERDE
            </span>
            <span className="mt-1 block text-[8px] uppercase tracking-[0.2em] text-primary-foreground/60 md:text-[9px] md:tracking-[0.28em]">
              Interiors for developers
            </span>
          </span>
        </a>

        <nav className="hidden items-center gap-9 lg:flex">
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
                className={`whitespace-nowrap text-[13px] transition-colors ${
                  isActive
                    ? 'font-medium text-primary-foreground underline underline-offset-4'
                    : 'text-primary-foreground/80 hover:text-primary-foreground'
                }`}
              >
                {link.label}
              </a>
            );
          })}
        </nav>

        <div className="flex items-center gap-3">
          <a
            href="#contact-us"
            onClick={(e) => {
              e.preventDefault();
              handleNavClick('contact', '#contact-us');
            }}
            className="hidden items-center gap-2 whitespace-nowrap rounded-full bg-secondary px-7 py-[13px] text-[13px] font-medium text-primary transition-colors hover:bg-white md:inline-flex"
          >
            <span>Book a consultation</span>
            {currentPage === 'contact' && <ArrowUpRight className="h-3.5 w-3.5" />}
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
        <div id="mobile-navigation" className="border-t border-primary-foreground/15 bg-primary px-5 pb-6 pt-4 lg:hidden">
          <nav className="flex flex-col">
            {NAV_LINKS.map((link) => (
              <a
                key={link.label}
                href={link.href}
                onClick={(e) => {
                  e.preventDefault();
                  handleNavClick(link.page, link.href);
                }}
                className="border-b border-primary-foreground/10 py-3 text-[15px] text-primary-foreground/85"
              >
                {link.label}
              </a>
            ))}
          </nav>
          <a
            href="#contact-us"
            onClick={(e) => {
              e.preventDefault();
              handleNavClick('contact', '#contact-us');
            }}
            className="mt-5 inline-flex rounded-full bg-secondary px-6 py-3 text-[13px] font-medium text-primary"
          >
            Book a consultation
          </a>
        </div>
      )}
    </header>
  );
}
