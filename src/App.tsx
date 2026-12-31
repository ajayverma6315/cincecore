import { lazy, Suspense, useEffect, useState } from 'react';
import {
  type PageRoute,
  SERVICE_PAGES,
  type ServicePageId,
} from './data/atelierData';
import { buildAboutFaqSchema } from './data/aboutFaqs';
import { buildTwoBhkFaqSchema } from './data/twoBhkFaqs';
import { BLOG_POSTS } from './data/blogData';
import { IMAGE_VARIANTS } from './data/imageVariants';
import {
  buildBlogBreadcrumbSchema,
  buildBlogFaqSchema,
  buildBlogPostingSchema,
} from './lib/blogSeo';
import { Header } from './components/Header';
import { HeroSection } from './components/HeroSection';
import { StatementSection } from './components/StatementSection';
import { StudioSection } from './components/StudioSection';
import { ServicesSection } from './components/ServicesSection';
import { PortfolioSection } from './components/PortfolioSection';
import { ProcessSection } from './components/ProcessSection';
import { AboutBannerSection } from './components/AboutBannerSection';
import { BeforeAfterSection } from './components/BeforeAfterSection';
import { TestimonialsSection } from './components/TestimonialsSection';
import { ContactFaqSection } from './components/ContactFaqSection';
import { PageFaqSection } from './components/PageFaqSection';
import { Footer } from './components/Footer';
import { NotFoundPage } from './components/NotFoundPage';

const ContactPage = lazy(() =>
  import('./components/ContactPage').then((m) => ({ default: m.ContactPage })),
);
const ThankYouPage = lazy(() =>
  import('./components/ThankYouPage').then((m) => ({
    default: m.ThankYouPage,
  })),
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
const TwoBhkPage = lazy(() =>
  import('./components/TwoBhkPage').then((m) => ({
    default: m.TwoBhkPage,
  })),
);
const ServiceDetailPage = lazy(() =>
  import('./components/ServiceDetailPage').then((m) => ({
    default: m.ServiceDetailPage,
  })),
);

const PAGE_PATHS: Record<PageRoute, string> = {
  home: '/',
  contact: '/contact/',
  about: '/about/',
  services: '/services/',
  portfolio: '/portfolio/',
  blog: '/blog/',
  faq: '/faq/',
  terms: '/terms/',
  privacy: '/privacy-policy/',
  disclaimer: '/disclaimer/',
  cookies: '/cookie-policy/',
  thankyou: '/thank-you/',
  '1bhk': '/1-bhk-interior-design/',
  '2bhk': '/2-bhk-interior-design/',
  '3bhk': '/3-bhk-interior-design/',
  '4bhk': '/4-bhk-interior-design/',
  kitchen: '/kitchen-interior-design/',
  bathroom: '/bathroom-interior-design/',
  bedroom: '/bedroom-interior-design/',
  notfound: '/404.html',
};

function isBhkPage(page: PageRoute): page is '1bhk' | '2bhk' | '3bhk' | '4bhk' {
  return page === '1bhk' || page === '2bhk' || page === '3bhk' || page === '4bhk';
}

function isServicePage(page: PageRoute): page is ServicePageId {
  return page in SERVICE_PAGES;
}

function getPageFromHash(hash: string): PageRoute {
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

function getBlogSlugFromPath(pathname?: string): string | null {
  const currentPath =
    pathname ?? (typeof window === 'undefined' ? '/' : window.location.pathname);
  const path = currentPath.replace(/\/+$/, '') || '/';
  const match = path.match(/^\/blog\/([^/]+)$/);
  if (!match) return null;
  const slug = match[1];
  return BLOG_POSTS.some((post) => post.id === slug) ? slug : null;
}

function getPageFromLocation(pathname?: string, hash?: string): PageRoute {
  const currentPath =
    pathname ?? (typeof window === 'undefined' ? '/' : window.location.pathname);
  const currentHash =
    hash ?? (typeof window === 'undefined' ? '' : window.location.hash);
  const path = currentPath.replace(/\/+$/, '') || '/';
  if (getBlogSlugFromPath(path)) return 'blog';
  const match = Object.entries(PAGE_PATHS).find(([, routePath]) => (routePath.replace(/\/+$/, '') || '/') === path);
  if (match) return match[0] as PageRoute;
  return path === '/' ? getPageFromHash(currentHash) : 'notfound';
}

const PAGE_SEO: Record<PageRoute, { title: string; description: string }> = {
  home: {
    title: 'Looking for the best interior designer your home in Jaipur?',
    description: 'Cinecore plans Jaipur home interiors around how your family uses each room. We agree on the fee before work starts and share final drawings for your contractor.',
  },
  contact: {
    title: 'Book a Free First Home Design Consultation | Cinecore',
    description: 'Planning a home in Jaipur? Book a free first consultation with Cinecore to discuss your room plans, design needs and what you want to change.',
  },
  about: {
    title: 'About Cinecore | Interior Design in Jaipur',
    description: 'Meet Cinecore, an interior design studio planning homes around the needs of the people who live in them in Jaipur.',
  },
  services: {
    title: 'Interior Design Services in Jaipur | Cinecore',
    description: 'See home and room interior design services in Jaipur. We plan 1–4 BHK homes, kitchens, bathrooms and bedrooms around your needs.',
  },
  portfolio: {
    title: 'Interior Design Portfolio | Cinecore Jaipur',
    description: 'View interior design work by Cinecore, including home interiors, kitchens, bedrooms and bathrooms.',
  },
  blog: {
    title: 'Interior Design Tips for Jaipur Homes | Cinecore',
    description: 'Read simple ideas and guidance for planning home interiors, choosing materials and making rooms work better.',
  },
  faq: {
    title: 'Interior Design FAQs | Cinecore Jaipur',
    description: 'Answers to common questions about interior design fees, timelines, room design, Vastu and construction in Jaipur.',
  },
  terms: { title: 'Terms & Conditions | Cinecore Interior Design', description: 'Read the terms for interior design services provided by Cinecore.' },
  privacy: { title: 'Privacy Policy | Cinecore Interior Design', description: 'Read how Cinecore handles the information you share through this website.' },
  disclaimer: { title: 'Disclaimer | Cinecore Interior Design', description: 'Read the website and design information disclaimer for Cinecore Interior Design.' },
  cookies: { title: 'Cookie Policy | Cinecore Interior Design', description: 'Read how this website uses cookies and similar browser technologies.' },
  thankyou: {
    title: 'Thank You | Cinecore Interior Design',
    description: 'Thank you for contacting Cinecore Interior Design. Your enquiry has been received.',
  },
  '1bhk': { title: 'Design Your Dream 1BHK Flat with Expert Interior Designers in Jaipur', description: 'Get expert 1 BHK interior design in Jaipur with smart layouts, modular kitchens, custom wardrobes and practical home interiors. Book a free consultation with Cinecore interior design.' },
  '2bhk': { title: '2 BHK Interior Design in Jaipur | Cinecore', description: 'Plan your 2 BHK interior design in Jaipur with practical room layouts, modular kitchen planning, bedroom storage and personalised design solutions by Cinecore.' },
  '3bhk': { title: 'Design Your 3 BHK Interior design in Jaipur | Cinecore', description: 'Plan a 3 BHK home in Jaipur with interior design choices suited to your rooms and family needs.' },
  '4bhk': { title: '4 BHK Home Design in Jaipur | Cinecore', description: 'Plan your 4 BHK home in Jaipur with room layouts, furniture plans and interior design drawings shaped around your family. Ask Cinecore about your design brief.' },
  kitchen: { title: 'Modular Kitchen Design in Jaipur | Cinecore', description: 'Plan a modular kitchen in Jaipur around your cooking habits, layout and storage needs. Get clear design options and drawings for your contractor.' },
  bathroom: { title: 'Bathroom Interior Design in Jaipur | Cinecore', description: 'Plan bathroom interiors in Jaipur with a clear wet area, useful vanity storage, lighting and finishes suited to your space. Get drawings for your contractor.' },
  bedroom: { title: 'Bedroom Interior Design in Jaipur | Cinecore', description: 'Plan bedroom interiors in Jaipur around your routine, with wardrobe storage, furniture layouts, lighting and finishes. Get drawings for your contractor.' },
  notfound: { title: 'Page not found | Cinecore', description: 'The page you are looking for could not be found.' },
};

export default function App() {
  const [currentPage, setCurrentPage] = useState<PageRoute>(getPageFromLocation);
  const [blogSlug, setBlogSlug] = useState<string | null>(() => getBlogSlugFromPath());

  useEffect(() => {
    const activePost =
      currentPage === 'blog' && blogSlug
        ? BLOG_POSTS.find((post) => post.id === blogSlug) ?? null
        : null;
    const seo = activePost
      ? {
          title: activePost.metaTitle ?? `${activePost.title} | Cinecore`,
          description: activePost.metaDescription ?? activePost.excerpt,
        }
      : PAGE_SEO[currentPage];
    const targetPath = activePost ? `/blog/${activePost.id}/` : PAGE_PATHS[currentPage];
    const canonicalUrl = new URL(targetPath, window.location.origin).href;
    const defaultImageUrl = new URL('/images/heroMain.webp', window.location.origin).href;
    const articleImageUrl = activePost
      ? new URL(activePost.image, window.location.origin).href
      : defaultImageUrl;
    document.title = seo.title;
    const setMeta = (selector: string, content: string) => {
      document.querySelector<HTMLMetaElement>(selector)?.setAttribute('content', content);
    };
    const upsertPropertyMeta = (property: string, content: string | null) => {
      let el = document.querySelector<HTMLMetaElement>(`meta[property="${property}"]`);
      if (content === null) {
        el?.remove();
        return;
      }
      if (!el) {
        el = document.createElement('meta');
        el.setAttribute('property', property);
        document.head.append(el);
      }
      el.setAttribute('content', content);
    };
    let canonical = document.querySelector<HTMLLinkElement>('link[rel="canonical"]');
    if (!canonical) {
      canonical = document.createElement('link');
      canonical.rel = 'canonical';
      document.head.append(canonical);
    }
    canonical.href = canonicalUrl;
    setMeta(
      'meta[name="robots"]',
      currentPage === 'thankyou' || currentPage === 'notfound'
        ? 'noindex, follow'
        : 'index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1',
    );
    setMeta(
      'meta[name="googlebot"]',
      currentPage === 'thankyou' || currentPage === 'notfound'
        ? 'noindex, follow'
        : 'index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1',
    );
    setMeta('meta[name="description"]', seo.description);
    setMeta('meta[property="og:type"]', activePost ? 'article' : 'website');
    setMeta('meta[property="og:title"]', seo.title);
    setMeta('meta[property="og:description"]', seo.description);
    setMeta('meta[property="og:url"]', canonicalUrl);
    setMeta('meta[property="og:image"]', articleImageUrl);
    const activeHeroVariant = activePost ? IMAGE_VARIANTS[activePost.image] : undefined;
    const activeHeroWidth = activeHeroVariant?.width ?? 1600;
    const activeHeroHeight = activeHeroVariant?.height ?? 900;
    upsertPropertyMeta('og:image:width', activePost ? String(activeHeroWidth) : null);
    upsertPropertyMeta('og:image:height', activePost ? String(activeHeroHeight) : null);
    upsertPropertyMeta('og:image:alt', activePost ? activePost.imageAlt : null);
    upsertPropertyMeta(
      'article:published_time',
      activePost?.datePublished ?? null,
    );
    upsertPropertyMeta(
      'article:modified_time',
      activePost?.dateModified ?? null,
    );
    setMeta('meta[name="twitter:title"]', seo.title);
    setMeta('meta[name="twitter:description"]', seo.description);
    setMeta('meta[name="twitter:image"]', articleImageUrl);

    const upsertJsonLd = (id: string, data: Record<string, unknown> | null) => {
      let script = document.getElementById(id) as HTMLScriptElement | null;
      if (!data) {
        script?.remove();
        return;
      }
      if (!script) {
        script = document.createElement('script');
        script.id = id;
        script.type = 'application/ld+json';
        document.head.append(script);
      }
      script.textContent = JSON.stringify(data);
    };

    if (currentPage === 'home' || currentPage === 'notfound') {
      upsertJsonLd('breadcrumb-schema', null);
      upsertJsonLd('article-schema', null);
      upsertJsonLd('faq-schema', null);
      upsertJsonLd('service-schema', null);
      return;
    }

    const breadcrumbNames: Partial<Record<PageRoute, string>> = {
      contact: 'Contact Us',
      about: 'About Us',
      services: 'Services',
      portfolio: 'Portfolio',
      blog: 'Blog',
      faq: 'FAQ',
      terms: 'Terms & Conditions',
      privacy: 'Privacy Policy',
      disclaimer: 'Disclaimer',
      cookies: 'Cookie Policy',
      '1bhk': '1 BHK Interior Design',
      '2bhk': '2 BHK Interior Design',
      '3bhk': '3 BHK Interior Design',
      '4bhk': '4 BHK Interior Design',
      kitchen: 'Kitchen Interior Design',
      bathroom: 'Bathroom Interior Design',
      bedroom: 'Bedroom Interior Design',
    };
    upsertJsonLd(
      'breadcrumb-schema',
      activePost
        ? buildBlogBreadcrumbSchema(activePost.title, canonicalUrl)
        : {
            '@context': 'https://schema.org',
            '@type': 'BreadcrumbList',
            itemListElement: [
              { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://cinecoreinteriordesign.in/' },
              {
                '@type': 'ListItem',
                position: 2,
                name: breadcrumbNames[currentPage] ?? seo.title.split(' | ')[0],
                item: canonicalUrl,
              },
            ],
          },
    );

    upsertJsonLd(
      'article-schema',
      activePost
        ? buildBlogPostingSchema(
            activePost,
            canonicalUrl,
            articleImageUrl,
            activeHeroWidth,
            activeHeroHeight,
          )
        : null,
    );

    upsertJsonLd(
      'faq-schema',
      activePost
        ? buildBlogFaqSchema(activePost.faqs)
        : currentPage === 'about'
          ? buildAboutFaqSchema()
          : currentPage === '2bhk'
            ? buildTwoBhkFaqSchema()
            : null,
    );

    const serviceSchemaMap: Partial<
      Record<PageRoute, { name: string; serviceType: string }>
    > = {
      '1bhk': {
        name: '1 BHK Interior Design in Jaipur',
        serviceType: '1 BHK home interior design',
      },
      '2bhk': {
        name: '2 BHK Interior Design in Jaipur',
        serviceType: '2 BHK home interior design',
      },
      '3bhk': {
        name: '3 BHK Interior Design in Jaipur',
        serviceType: '3 BHK home interior design',
      },
      '4bhk': {
        name: '4 BHK Interior Design in Jaipur',
        serviceType: '4 BHK home interior design',
      },
      kitchen: {
        name: 'Kitchen Interior Design in Jaipur',
        serviceType: 'Kitchen interior design',
      },
      bathroom: {
        name: 'Bathroom Interior Design in Jaipur',
        serviceType: 'Bathroom design',
      },
      bedroom: {
        name: 'Bedroom Interior Design in Jaipur',
        serviceType: 'Bedroom interior design',
      },
    };
    const activeServiceMeta = serviceSchemaMap[currentPage];
    upsertJsonLd(
      'service-schema',
      activeServiceMeta
        ? {
            '@context': 'https://schema.org',
            '@type': 'Service',
            '@id': `${canonicalUrl}#service`,
            name: activeServiceMeta.name,
            serviceType: activeServiceMeta.serviceType,
            description: seo.description,
            url: canonicalUrl,
            areaServed: { '@type': 'City', name: 'Jaipur' },
            provider: { '@id': 'https://cinecoreinteriordesign.in/#jaipur-service' },
          }
        : null,
    );
  }, [currentPage, blogSlug]);

  useEffect(() => {
    const syncLocation = () => {
      const nextPage = getPageFromLocation();
      setCurrentPage(nextPage);
      setBlogSlug(getBlogSlugFromPath());
      if (nextPage !== 'home') {
        window.scrollTo({ top: 0, behavior: 'auto' });
      }
    };
    const removeLegacyHash = () => {
      if (!window.location.hash) return;
      const targetId = window.location.hash.slice(1);
      const nextPage = getPageFromLocation();
      const nextSlug = getBlogSlugFromPath();
      window.history.replaceState(
        null,
        '',
        nextSlug ? `/blog/${nextSlug}/` : PAGE_PATHS[nextPage],
      );
      setCurrentPage(nextPage);
      setBlogSlug(nextSlug);
      if (nextPage === 'home' && targetId !== 'top') {
        requestAnimationFrame(() => document.getElementById(targetId)?.scrollIntoView());
      } else if (nextPage !== 'home') {
        window.scrollTo({ top: 0, behavior: 'auto' });
      }
    };
    removeLegacyHash();
    window.addEventListener('popstate', syncLocation);
    window.addEventListener('hashchange', removeLegacyHash);
    return () => {
      window.removeEventListener('popstate', syncLocation);
      window.removeEventListener('hashchange', removeLegacyHash);
    };
  }, []);

  const handleSelectBlogPost = (slug: string | null) => {
    setCurrentPage('blog');
    setBlogSlug(slug);
    const nextPath = slug ? `/blog/${slug}/` : PAGE_PATHS.blog;
    if (window.location.pathname !== nextPath || window.location.hash) {
      window.history.pushState(null, '', nextPath);
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleNavigate = (page: PageRoute, sectionId?: string) => {
    if (page !== 'home') {
      setCurrentPage(page);
      setBlogSlug(null);
      if (window.location.pathname !== PAGE_PATHS[page] || window.location.hash) {
        window.history.pushState(null, '', PAGE_PATHS[page]);
      }
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }

    setCurrentPage('home');
    if (window.location.pathname !== PAGE_PATHS.home || window.location.hash) {
      window.history.pushState(null, '', PAGE_PATHS.home);
    }
    if (sectionId) {
      requestAnimationFrame(() => {
        setTimeout(() => {
          const el = document.getElementById(sectionId.replace(/^#/, ''));
          if (el) {
            el.scrollIntoView({ behavior: 'smooth' });
          } else {
            window.scrollTo({ top: 0, behavior: 'smooth' });
          }
        }, 40);
      });
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  return (
    <div className="site-theme min-h-screen bg-background">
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
            <TestimonialsSection />
            <ContactFaqSection onNavigate={handleNavigate} />
          </main>
          <Footer onNavigate={handleNavigate} />
        </>
      ) : currentPage === 'notfound' ? (
        <>
          <NotFoundPage />
          <Footer onNavigate={handleNavigate} />
        </>
      ) : (
        <Suspense fallback={<div className="min-h-[60vh] bg-secondary" />}>
          {currentPage === 'contact' ? (
            <>
              <ContactPage onNavigate={handleNavigate} />
              <Footer onNavigate={handleNavigate} />
            </>
          ) : currentPage === 'thankyou' ? (
            <>
              <ThankYouPage onNavigate={handleNavigate} />
              <Footer onNavigate={handleNavigate} />
            </>
          ) : currentPage === 'about' ? (
            <>
              <AboutPage onNavigate={handleNavigate} />
              <Footer onNavigate={handleNavigate} />
            </>
          ) : currentPage === 'services' ? (
            <>
              <ServicesPage onNavigate={handleNavigate} />
              <PageFaqSection />
              <Footer onNavigate={handleNavigate} />
            </>
          ) : currentPage === 'portfolio' ? (
            <>
              <PortfolioPage onNavigate={handleNavigate} />
              <PageFaqSection />
              <Footer onNavigate={handleNavigate} />
            </>
          ) : currentPage === 'blog' ? (
            <>
              <BlogPage
                onNavigate={handleNavigate}
                activeSlug={blogSlug}
                onSelectPost={handleSelectBlogPost}
              />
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
          ) : currentPage === '2bhk' ? (
            <>
              <TwoBhkPage onNavigate={handleNavigate} />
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
              <PageFaqSection />
              <Footer onNavigate={handleNavigate} />
            </>
          ) : null}
        </Suspense>
      )}
    </div>
  );
}

