import { lazy, Suspense, useEffect, useState } from 'react';
import {
  type PageRoute,
  SERVICE_PAGES,
  type ServicePageId,
} from './data/atelierData';
import { Header } from './components/Header';
import { HeroSection } from './components/HeroSection';
import { StatementSection } from './components/StatementSection';
import { StudioSection } from './components/StudioSection';
import { ServicesSection } from './components/ServicesSection';
import { PortfolioSection } from './components/PortfolioSection';
import { ProcessSection } from './components/ProcessSection';
import { AboutBannerSection } from './components/AboutBannerSection';
import { BeforeAfterSection } from './components/BeforeAfterSection';
import { ContactFaqSection } from './components/ContactFaqSection';
import { Footer } from './components/Footer';

const ContactPage = lazy(() =>
  import('./components/ContactPage').then((m) => ({ default: m.ContactPage })),
);
const AboutPage = lazy(() =>
  import('./components/AboutPage').then((m) => ({ default: m.AboutPage })),
);
const ServicesPage = lazy(() =>
  import('./components/ServicesPage').then((m) => ({
    default: m.ServicesPage,
  })),
);
const PortfolioPage = lazy(() =>
  import('./components/PortfolioPage').then((m) => ({
    default: m.PortfolioPage,
  })),
);
const BlogPage = lazy(() =>
  import('./components/BlogPage').then((m) => ({ default: m.BlogPage })),
);
const FaqPage = lazy(() =>
  import('./components/FaqPage').then((m) => ({ default: m.FaqPage })),
);
const TermsPage = lazy(() =>
  import('./components/TermsPage').then((m) => ({ default: m.TermsPage })),
);
const PrivacyPage = lazy(() =>
  import('./components/PrivacyPage').then((m) => ({ default: m.PrivacyPage })),
);
const DisclaimerPage = lazy(() =>
  import('./components/DisclaimerPage').then((m) => ({
    default: m.DisclaimerPage,
  })),
);
const CookiePolicyPage = lazy(() =>
  import('./components/CookiePolicyPage').then((m) => ({
    default: m.CookiePolicyPage,
  })),
);
const BhkDetailPage = lazy(() =>
  import('./components/BhkDetailPage').then((m) => ({
    default: m.BhkDetailPage,
  })),
);
const ServiceDetailPage = lazy(() =>
  import('./components/ServiceDetailPage').then((m) => ({
    default: m.ServiceDetailPage,
  })),
);

const PAGE_HASHES: Record<Exclude<PageRoute, 'home'>, string> = {
  contact: '#contact-us',
  about: '#about-us',
  services: '#services-overview',
  portfolio: '#portfolio',
  blog: '#blog',
  faq: '#faq',
  terms: '#terms',
  privacy: '#privacy',
  disclaimer: '#disclaimer',
  cookies: '#cookie-policy',
  '1bhk': '#1bhk-design',
  '2bhk': '#2bhk-design',
  '3bhk': '#3bhk-design',
  '4bhk': '#4bhk-design',
  kitchen: '#kitchen-design',
  bathroom: '#bathroom-design',
  bedroom: '#bedroom-design',
};

function isBhkPage(page: PageRoute): page is '1bhk' | '2bhk' | '3bhk' | '4bhk' {
  return page === '1bhk' || page === '2bhk' || page === '3bhk' || page === '4bhk';
}

function isServicePage(page: PageRoute): page is ServicePageId {
  return page in SERVICE_PAGES;
}

function getPageFromHash(): PageRoute {
  const hash = window.location.hash;
  if (hash === '#contact-us') return 'contact';
  if (hash === '#about-us') return 'about';
  if (hash === '#services-overview') return 'services';
  if (hash === '#portfolio') return 'portfolio';
  if (hash === '#blog') return 'blog';
  if (hash === '#faq') return 'faq';
  if (hash === '#terms') return 'terms';
  if (hash === '#privacy') return 'privacy';
  if (hash === '#disclaimer') return 'disclaimer';
  if (hash === '#cookie-policy') return 'cookies';
  if (hash === '#1bhk-design') return '1bhk';
  if (hash === '#2bhk-design') return '2bhk';
  if (hash === '#3bhk-design') return '3bhk';
  if (hash === '#4bhk-design') return '4bhk';
  if (hash === '#kitchen-design') return 'kitchen';
  if (hash === '#bathroom-design') return 'bathroom';
  if (hash === '#bedroom-design') return 'bedroom';
  return 'home';
}

export default function App() {
  const [currentPage, setCurrentPage] = useState<PageRoute>(getPageFromHash);

  useEffect(() => {
    const onHashChange = () => {
      const nextPage = getPageFromHash();
      setCurrentPage(nextPage);
      if (nextPage !== 'home') {
        window.scrollTo({ top: 0, behavior: 'auto' });
      }
    };
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  const handleNavigate = (page: PageRoute, sectionId?: string) => {
    if (page !== 'home') {
      const targetHash = PAGE_HASHES[page];
      setCurrentPage(page);
      if (window.location.hash !== targetHash) {
        window.history.pushState(null, '', targetHash);
      }
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }

    setCurrentPage('home');
    if (sectionId) {
      if (window.location.hash !== sectionId) {
        window.history.pushState(null, '', sectionId);
      }
      requestAnimationFrame(() => {
        setTimeout(() => {
          const el = document.querySelector(sectionId);
          if (el) {
            el.scrollIntoView({ behavior: 'smooth' });
          } else {
            window.scrollTo({ top: 0, behavior: 'smooth' });
          }
        }, 40);
      });
    } else {
      window.history.pushState(null, '', '#top');
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  return (
    <div className="min-h-screen bg-background">
      <Header currentPage={currentPage} onNavigate={handleNavigate} />
      {currentPage === 'home' ? (
        <>
          <main>
            <HeroSection />
            <StatementSection />
            <StudioSection onOpenAbout={() => handleNavigate('about')} />
            <ServicesSection onNavigate={handleNavigate} />
            <PortfolioSection onNavigate={handleNavigate} />
            <ProcessSection />
            <AboutBannerSection />
            <BeforeAfterSection />
            <ContactFaqSection />
          </main>
          <Footer onNavigate={handleNavigate} />
        </>
      ) : (
        <Suspense fallback={<div className="min-h-[60vh] bg-secondary" />}>
          {currentPage === 'contact' ? (
            <ContactPage onNavigate={handleNavigate} />
          ) : currentPage === 'about' ? (
            <>
              <AboutPage onNavigate={handleNavigate} />
              <Footer onNavigate={handleNavigate} />
            </>
          ) : currentPage === 'services' ? (
            <>
              <ServicesPage onNavigate={handleNavigate} />
              <Footer onNavigate={handleNavigate} />
            </>
          ) : currentPage === 'portfolio' ? (
            <>
              <PortfolioPage onNavigate={handleNavigate} />
              <Footer onNavigate={handleNavigate} />
            </>
          ) : currentPage === 'blog' ? (
            <>
              <BlogPage onNavigate={handleNavigate} />
              <Footer onNavigate={handleNavigate} />
            </>
          ) : currentPage === 'faq' ? (
            <>
              <FaqPage onNavigate={handleNavigate} />
              <Footer onNavigate={handleNavigate} />
            </>
          ) : currentPage === 'terms' ? (
            <>
              <TermsPage onNavigate={handleNavigate} />
              <Footer onNavigate={handleNavigate} />
            </>
          ) : currentPage === 'privacy' ? (
            <>
              <PrivacyPage onNavigate={handleNavigate} />
              <Footer onNavigate={handleNavigate} />
            </>
          ) : currentPage === 'disclaimer' ? (
            <>
              <DisclaimerPage onNavigate={handleNavigate} />
              <Footer onNavigate={handleNavigate} />
            </>
          ) : currentPage === 'cookies' ? (
            <>
              <CookiePolicyPage onNavigate={handleNavigate} />
              <Footer onNavigate={handleNavigate} />
            </>
          ) : isBhkPage(currentPage) ? (
            <>
              <BhkDetailPage bhkId={currentPage} onNavigate={handleNavigate} />
              <Footer onNavigate={handleNavigate} />
            </>
          ) : isServicePage(currentPage) ? (
            <>
              <ServiceDetailPage
                serviceId={currentPage}
                onNavigate={handleNavigate}
              />
              <Footer onNavigate={handleNavigate} />
            </>
          ) : null}
        </Suspense>
      )}
    </div>
  );
}
