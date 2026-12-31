import { useMemo, useState, type ReactNode } from 'react';
import { ArrowLeft, ArrowRight, Clock, Plus, Search } from 'lucide-react';
import { BLOG_POSTS, type BlogPost } from '../data/blogData';
import { type PageRoute } from '../data/atelierData';
import { SiteImage } from './SiteImage';
import { BlogBreadcrumbs } from './BlogBreadcrumbs';
import { BlogTableOfContents } from './BlogTableOfContents';
import { BlogAuthorCard } from './BlogAuthorCard';
import {
  formatBlogDate,
  getHeadingIdMap,
  getTocItems,
} from '../lib/blogSeo';

interface BlogPageProps {
  onNavigate: (page: PageRoute, sectionId?: string) => void;
  activeSlug?: string | null;
  onSelectPost?: (slug: string | null) => void;
}

const INTERNAL_ROUTE_MAP: Record<string, PageRoute> = {
  '/': 'home',
  '/about/': 'about',
  '/services/': 'services',
  '/portfolio/': 'portfolio',
  '/contact/': 'contact',
  '/blog/': 'blog',
  '/faq/': 'faq',
  '/terms/': 'terms',
  '/privacy-policy/': 'privacy',
  '/disclaimer/': 'disclaimer',
  '/cookie-policy/': 'cookies',
  '/1-bhk-interior-design/': '1bhk',
  '/2-bhk-interior-design/': '2bhk',
  '/3-bhk-interior-design/': '3bhk',
  '/4-bhk-interior-design/': '4bhk',
  '/kitchen-interior-design/': 'kitchen',
  '/bathroom-interior-design/': 'bathroom',
  '/bedroom-interior-design/': 'bedroom',
};

function renderInlineText(
  text: string,
  onNavigate: (page: PageRoute, sectionId?: string) => void,
  onOpenPost?: (slug: string) => void,
): ReactNode {
  const tokenPattern = /\[([^\]]+)\]\(([^)\s]+)\)|\*\*([^*]+)\*\*/g;
  const nodes: ReactNode[] = [];
  let lastIndex = 0;
  let match: RegExpExecArray | null;

  while ((match = tokenPattern.exec(text)) !== null) {
    if (match.index > lastIndex) {
      nodes.push(text.slice(lastIndex, match.index));
    }

    if (match[3] !== undefined) {
      nodes.push(
        <strong key={`bold-${match.index}`} className="font-semibold text-foreground">
          {match[3]}
        </strong>,
      );
      lastIndex = match.index + match[0].length;
      continue;
    }

    const label = match[1];
    const href = match[2];
    const normalized = href.endsWith('/') ? href : `${href}/`;
    const blogMatch = normalized.match(/^\/blog\/([^/]+)\/$/);
    const route = INTERNAL_ROUTE_MAP[normalized];
    const isExternal = /^https?:\/\//i.test(href);

    if (blogMatch && onOpenPost && BLOG_POSTS.some((p) => p.id === blogMatch[1])) {
      const targetSlug = blogMatch[1];
      nodes.push(
        <a
          key={`${href}-${match.index}`}
          href={`/blog/${targetSlug}/`}
          onClick={(e) => {
            e.preventDefault();
            onOpenPost(targetSlug);
          }}
          className="font-medium text-primary underline underline-offset-4 transition-colors hover:text-foreground"
        >
          {label}
        </a>,
      );
    } else if (route) {
      nodes.push(
        <a
          key={`${href}-${match.index}`}
          href={normalized}
          onClick={(e) => {
            e.preventDefault();
            onNavigate(route);
          }}
          className="font-medium text-primary underline underline-offset-4 transition-colors hover:text-foreground"
        >
          {label}
        </a>,
      );
    } else {
      nodes.push(
        <a
          key={`${href}-${match.index}`}
          href={href}
          target={isExternal ? '_blank' : undefined}
          rel={isExternal ? 'noopener noreferrer nofollow' : undefined}
          className="font-medium text-primary underline underline-offset-4 transition-colors hover:text-foreground"
        >
          {label}
        </a>,
      );
    }
    lastIndex = match.index + match[0].length;
  }

  if (lastIndex === 0) return text;
  if (lastIndex < text.length) {
    nodes.push(text.slice(lastIndex));
  }
  return nodes;
}

function getSwatchTextColor(hex: string): string {
  const clean = hex.replace('#', '');
  if (clean.length !== 6) return '#111827';
  const r = parseInt(clean.slice(0, 2), 16);
  const g = parseInt(clean.slice(2, 4), 16);
  const b = parseInt(clean.slice(4, 6), 16);
  const brightness = (r * 299 + g * 587 + b * 114) / 1000;
  return brightness >= 145 ? '#111827' : '#FFFFFF';
}

export function BlogPage({
  onNavigate,
  activeSlug = null,
  onSelectPost,
}: BlogPageProps) {
  const [activeCategory, setActiveCategory] = useState<string>('All');
  const [query, setQuery] = useState('');

  const categories = useMemo(() => {
    const unique = Array.from(new Set(BLOG_POSTS.map((post) => post.category)));
    return ['All', ...unique];
  }, []);

  const filteredPosts = useMemo(() => {
    const term = query.trim().toLowerCase();
    return BLOG_POSTS.filter((post) => {
      const matchesCategory =
        activeCategory === 'All' || post.category === activeCategory;
      const matchesSearch =
        !term ||
        post.title.toLowerCase().includes(term) ||
        post.excerpt.toLowerCase().includes(term) ||
        post.category.toLowerCase().includes(term);
      return matchesCategory && matchesSearch;
    });
  }, [activeCategory, query]);

  const activePost: BlogPost | null = activeSlug
    ? (BLOG_POSTS.find((post) => post.id === activeSlug) ?? null)
    : null;

  const openPost = (id: string) => {
    if (onSelectPost) {
      onSelectPost(id);
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const backToList = () => {
    if (onSelectPost) {
      onSelectPost(null);
    } else {
      onNavigate('blog');
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  if (activePost) {
    const relatedPosts = BLOG_POSTS.filter(
      (post) => post.id !== activePost.id,
    ).slice(0, 3);
    const tocItems = getTocItems(activePost);
    const headingIdMap = getHeadingIdMap(activePost.content);
    const publishedLabel = formatBlogDate(activePost.datePublished, activePost.date);
    const updatedLabel =
      activePost.dateModified && activePost.dateModified !== activePost.datePublished
        ? formatBlogDate(activePost.dateModified)
        : null;

    return (
      <div className="bg-secondary">
        <main className="mx-auto max-w-[1240px] px-5 pb-24 pt-10 md:px-8 md:pt-16 lg:px-0">
          <article className="mx-auto max-w-[860px]">
            <BlogBreadcrumbs
              articleTitle={activePost.title}
              onNavigate={onNavigate}
              onBackToBlog={backToList}
            />

            <div className="mt-6 flex flex-wrap items-center gap-x-3 gap-y-2 text-[12px] uppercase tracking-[0.14em] text-muted-foreground">
              <span className="text-primary">{activePost.category}</span>
              <span aria-hidden="true">·</span>
              <span className="inline-flex items-center gap-1.5">
                <Clock className="h-3.5 w-3.5" aria-hidden="true" />
                {activePost.readTime}
              </span>
            </div>

            <h1 className="mt-4 font-display text-[30px] font-semibold leading-[1.15] tracking-[-0.02em] text-foreground sm:text-[38px] md:text-[44px]">
              {activePost.title}
            </h1>

            <div className="mt-4 flex flex-wrap items-center gap-x-3 gap-y-1.5 text-[13.5px] text-muted-foreground">
              {activePost.author && (
                <span>
                  By{' '}
                  <a
                    href="/about/"
                    onClick={(e) => {
                      e.preventDefault();
                      onNavigate('about');
                    }}
                    className="font-medium text-foreground underline-offset-4 transition-colors hover:text-primary hover:underline"
                  >
                    {activePost.author}
                  </a>
                </span>
              )}
              {publishedLabel && (
                <>
                  <span aria-hidden="true">·</span>
                  <span>
                    Published{' '}
                    <time dateTime={activePost.datePublished ?? undefined}>
                      {publishedLabel}
                    </time>
                  </span>
                </>
              )}
              {updatedLabel && (
                <>
                  <span aria-hidden="true">·</span>
                  <span>
                    Updated{' '}
                    <time dateTime={activePost.dateModified}>
                      {updatedLabel}
                    </time>
                  </span>
                </>
              )}
            </div>

            <figure className="mt-8">
              <div className="overflow-hidden rounded-[18px] bg-accent">
                <SiteImage
                  src={activePost.image}
                  alt={activePost.imageAlt}
                  eager
                  priority="high"
                  sizes="(max-width: 860px) 92vw, 860px"
                  className="aspect-[16/9] w-full"
                />
              </div>
              {activePost.heroCaption && (
                <figcaption className="mt-3 text-center text-[13.5px] italic text-muted-foreground">
                  {activePost.heroCaption}
                </figcaption>
              )}
            </figure>

            <BlogTableOfContents items={tocItems} />

            <div className="mt-10 space-y-6 text-[15.5px] leading-[1.85] text-foreground/90">
              {activePost.content.map((block, index) => {
                if (block.type === 'heading') {
                  if (block.level === 3) {
                    return (
                      <h3
                        key={`${block.text}-${index}`}
                        className="pt-5 font-display text-[20px] font-semibold leading-[1.28] text-foreground md:text-[23px]"
                      >
                        {block.text}
                      </h3>
                    );
                  }
                  const headingId = headingIdMap.get(index);
                  return (
                    <h2
                      key={`${block.text}-${index}`}
                      id={headingId}
                      className="scroll-mt-24 border-t border-white/10 pt-8 font-display text-[24px] font-semibold leading-[1.22] text-foreground md:text-[28px]"
                    >
                      {block.text}
                    </h2>
                  );
                }

                if (block.type === 'list') {
                  return (
                    <ul
                      key={`list-${index}`}
                      className="list-disc space-y-2.5 pl-6 text-muted-foreground"
                    >
                      {block.items.map((item) => (
                        <li key={item}>
                          {renderInlineText(item, onNavigate, openPost)}
                        </li>
                      ))}
                    </ul>
                  );
                }

                if (block.type === 'table') {
                  const isPaletteTable =
                    block.headers.length === 4 &&
                    block.headers[0] === 'Role' &&
                    block.headers[1] === 'Shade label' &&
                    block.headers[2] === 'Approx. HEX' &&
                    block.headers[3] === 'Use';

                  const desktopTable = (
                    <div
                      className={`${isPaletteTable ? 'hidden md:block ' : ''}overflow-x-auto rounded-[14px] border border-white/15 bg-white/5`}
                    >
                      <table className="w-full min-w-[540px] border-collapse text-left text-[14px]">
                        <thead>
                          <tr className="border-b border-white/15 bg-[#0f2340] text-foreground">
                            {block.headers.map((header) => (
                              <th
                                key={header}
                                className="px-4 py-3 font-semibold tracking-[0.01em]"
                              >
                                {header}
                              </th>
                            ))}
                          </tr>
                        </thead>
                        <tbody className="divide-y divide-white/10">
                          {block.rows.map((row, rowIdx) => (
                            <tr key={rowIdx}>
                              {row.map((cell, cellIdx) => {
                                if (typeof cell === 'string') {
                                  return (
                                    <td
                                      key={cellIdx}
                                      className={`px-4 py-3 leading-[1.6] ${
                                        cellIdx === 0
                                          ? 'font-medium text-foreground'
                                          : 'text-muted-foreground'
                                      }`}
                                    >
                                      {cell}
                                    </td>
                                  );
                                }
                                return (
                                  <td
                                    key={cellIdx}
                                    className="px-4 py-3 font-mono text-[13px] font-medium"
                                    style={{
                                      backgroundColor: cell.hex,
                                      color: getSwatchTextColor(cell.hex),
                                    }}
                                  >
                                    {cell.text}
                                  </td>
                                );
                              })}
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  );

                  if (!isPaletteTable) {
                    return <div key={`table-${index}`}>{desktopTable}</div>;
                  }

                  return (
                    <div key={`table-${index}`}>
                      <div className="space-y-3 md:hidden">
                        {block.rows.map((row, rowIdx) => {
                          const role = typeof row[0] === 'string' ? row[0] : row[0].text;
                          const shade = typeof row[1] === 'string' ? row[1] : row[1].text;
                          const hexCell = row[2];
                          const hexText = typeof hexCell === 'string' ? hexCell : hexCell.text;
                          const hexColor = typeof hexCell === 'string' ? hexCell : hexCell.hex;
                          const useText = typeof row[3] === 'string' ? row[3] : row[3].text;

                          return (
                            <div
                              key={rowIdx}
                              className="rounded-[12px] border border-white/15 bg-white/5 p-3.5"
                            >
                              <div className="flex items-center justify-between gap-3">
                                <div className="flex min-w-0 items-center gap-3">
                                  <span
                                    aria-hidden="true"
                                    className="h-10 w-10 shrink-0 rounded-[8px] border border-white/20"
                                    style={{ backgroundColor: hexColor }}
                                  />
                                  <div className="min-w-0">
                                    <p className="text-[11px] font-medium uppercase tracking-[0.12em] text-primary">
                                      {role}
                                    </p>
                                    <p className="truncate text-[15px] font-semibold leading-[1.3] text-foreground">
                                      {shade}
                                    </p>
                                  </div>
                                </div>
                                <span
                                  className="shrink-0 rounded-[6px] border border-white/15 px-2.5 py-1 font-mono text-[12.5px] font-semibold"
                                  style={{
                                    backgroundColor: hexColor,
                                    color: getSwatchTextColor(hexColor),
                                  }}
                                >
                                  {hexText}
                                </span>
                              </div>
                              <p className="mt-2.5 border-t border-white/10 pt-2 text-[13.5px] leading-[1.55] text-muted-foreground">
                                <span className="font-medium text-foreground">Use: </span>
                                {useText}
                              </p>
                            </div>
                          );
                        })}
                      </div>
                      {desktopTable}
                    </div>
                  );
                }

                if (block.type === 'image') {
                  return (
                    <figure
                      key={`${block.src}-${index}`}
                      className="rounded-[18px] border border-white/10 bg-[#f6efe2] p-4 sm:p-6"
                    >
                      <div
                        className={`overflow-hidden rounded-[12px] bg-accent ${
                          block.aspectClass?.includes('aspect-[3/4]')
                            ? 'mx-auto max-w-[520px]'
                            : ''
                        }`}
                      >
                        <SiteImage
                          src={block.src}
                          alt={block.alt}
                          sizes={
                            block.aspectClass?.includes('aspect-[3/4]')
                              ? '(max-width: 560px) 90vw, 520px'
                              : '(max-width: 860px) 92vw, 810px'
                          }
                          className={`${block.aspectClass ?? 'aspect-[4/3]'} w-full`}
                        />
                      </div>
                      {block.caption && (
                        <figcaption className="mt-3 text-center text-[13.5px] italic text-[#3b4252]">
                          {block.caption}
                        </figcaption>
                      )}
                    </figure>
                  );
                }

                if (block.type === 'faq') {
                  return (
                    <div
                      key={`faq-${index}`}
                      className="divide-y divide-white/10 rounded-[16px] border border-white/10 bg-white/5 px-5 sm:px-7"
                    >
                      {block.items.map((faq) => (
                        <div key={faq.q} className="py-5">
                          <h3 className="font-display text-[17px] font-semibold leading-[1.35] text-foreground md:text-[18px]">
                            {faq.q}
                          </h3>
                          <p className="mt-2 text-[14.5px] leading-[1.75] text-muted-foreground">
                            {faq.a}
                          </p>
                        </div>
                      ))}
                    </div>
                  );
                }

                return (
                  <p key={`para-${index}`} className="text-muted-foreground">
                    {renderInlineText(block.text, onNavigate, openPost)}
                  </p>
                );
              })}
            </div>

            {activePost.faqs && activePost.faqs.length > 0 && (
              <section
                id="frequently-asked-questions"
                className="mt-14 scroll-mt-24 pt-2 md:mt-16"
                aria-labelledby="blog-faq-heading"
              >
                <p className="eyebrow text-primary/70">FAQ</p>
                <h2
                  id="blog-faq-heading"
                  className="mt-5 max-w-[560px] font-body text-[30px] font-medium leading-[1.14] tracking-[-0.02em] text-foreground md:text-[40px]"
                >
                  Frequently Asked Questions
                </h2>
                <div className="mt-8 md:mt-10">
                  {activePost.faqs.map((item) => (
                    <details key={item.q} className="group border-b border-primary/20">
                      <summary className="flex cursor-pointer list-none items-center justify-between gap-6 py-5 text-left font-body text-[18px] font-normal text-foreground md:py-6 md:text-[21px]">
                        <span>{item.q}</span>
                        <Plus className="h-4 w-4 shrink-0 text-primary transition-transform duration-300 group-open:rotate-45" />
                      </summary>
                      <div className="max-w-[760px] pb-6 text-[14px] leading-[1.8] text-muted-foreground">
                        {renderInlineText(item.a, onNavigate, openPost)}
                      </div>
                    </details>
                  ))}
                </div>
              </section>
            )}

            <BlogAuthorCard name={activePost.author} onNavigate={onNavigate} />

            <div className="mt-10 rounded-[18px] border border-white/15 bg-white/5 p-6 md:p-8">
              {activePost.category === 'Bedroom Design' ? (
                <>
                  <h2 className="font-display text-[22px] font-semibold text-foreground md:text-[26px]">
                    Planning a Bedroom Makeover? Talk to Cinecore Interiors
                  </h2>
                  <p className="mt-3 text-[15px] leading-[1.8] text-muted-foreground">
                    A well-planned bedroom brings wall colours, furniture, lighting,
                    storage and finishes together. Cinecore Interiors can help you
                    develop a bedroom design around your space, preferences and
                    practical requirements. Explore our{' '}
                    <a
                      href="/bedroom-interior-design/"
                      onClick={(e) => {
                        e.preventDefault();
                        onNavigate('bedroom');
                      }}
                      className="font-medium text-primary underline underline-offset-4 hover:text-foreground"
                    >
                      bedroom interior design service
                    </a>{' '}
                    or{' '}
                    <a
                      href="/contact/"
                      onClick={(e) => {
                        e.preventDefault();
                        onNavigate('contact');
                      }}
                      className="font-medium text-primary underline underline-offset-4 hover:text-foreground"
                    >
                      get in touch
                    </a>{' '}
                    to discuss your project.
                  </p>
                  <div className="mt-6 flex flex-wrap gap-3">
                    <button
                      type="button"
                      onClick={() => onNavigate('contact')}
                      className="inline-flex h-[48px] items-center justify-center gap-2 rounded-full bg-primary px-7 text-[13px] font-medium text-primary-foreground transition-colors hover:bg-deep"
                    >
                      <span>Book a consultation</span>
                      <ArrowRight className="h-4 w-4" />
                    </button>
                    <button
                      type="button"
                      onClick={() => onNavigate('bedroom')}
                      className="inline-flex h-[48px] items-center justify-center rounded-full border border-white/20 px-7 text-[13px] font-medium text-foreground transition-colors hover:bg-white/10"
                    >
                      <span>Bedroom Design Service</span>
                    </button>
                  </div>
                </>
              ) : activePost.category === 'Mandir & Pooja Room' ? (
                <>
                  <h2 className="font-display text-[22px] font-semibold text-foreground md:text-[26px]">
                    Planning a Home Mandir? Talk to Cinecore Interiors
                  </h2>
                  <p className="mt-3 text-[15px] leading-[1.8] text-muted-foreground">
                    At Cinecore Interior Design, we help Jaipur homeowners plan
                    smart and clean interiors for 1 BHK to 4 BHK flats, kitchens
                    and living rooms. Explore our{' '}
                    <a
                      href="/services/"
                      onClick={(e) => {
                        e.preventDefault();
                        onNavigate('services');
                      }}
                      className="font-medium text-primary underline underline-offset-4 hover:text-foreground"
                    >
                      interior design services
                    </a>{' '}
                    or{' '}
                    <a
                      href="/contact/"
                      onClick={(e) => {
                        e.preventDefault();
                        onNavigate('contact');
                      }}
                      className="font-medium text-primary underline underline-offset-4 hover:text-foreground"
                    >
                      get in touch
                    </a>{' '}
                    to plan a home layout that fits your space and daily life.
                  </p>
                  <div className="mt-6 flex flex-wrap gap-3">
                    <button
                      type="button"
                      onClick={() => onNavigate('contact')}
                      className="inline-flex h-[48px] items-center justify-center gap-2 rounded-full bg-primary px-7 text-[13px] font-medium text-primary-foreground transition-colors hover:bg-deep"
                    >
                      <span>Book a consultation</span>
                      <ArrowRight className="h-4 w-4" />
                    </button>
                    <button
                      type="button"
                      onClick={() => onNavigate('services')}
                      className="inline-flex h-[48px] items-center justify-center rounded-full border border-white/20 px-7 text-[13px] font-medium text-foreground transition-colors hover:bg-white/10"
                    >
                      <span>Explore Services</span>
                    </button>
                  </div>
                </>
              ) : activePost.category === 'Home Planning' ? (
                <>
                  <h2 className="font-display text-[22px] font-semibold text-foreground md:text-[26px]">
                    Planning Your 2027 Home Interiors? Talk to Cinecore Interiors
                  </h2>
                  <p className="mt-3 text-[15px] leading-[1.8] text-muted-foreground">
                    Smart layouts, warm lighting, full-height storage and clear
                    electrical drawings cost far less to plan early than to redo
                    later. Explore our{' '}
                    <a
                      href="/services/"
                      onClick={(e) => {
                        e.preventDefault();
                        onNavigate('services');
                      }}
                      className="font-medium text-primary underline underline-offset-4 hover:text-foreground"
                    >
                      interior design services
                    </a>{' '}
                    or book a{' '}
                    <a
                      href="/contact/"
                      onClick={(e) => {
                        e.preventDefault();
                        onNavigate('contact');
                      }}
                      className="font-medium text-primary underline underline-offset-4 hover:text-foreground"
                    >
                      free first home design consultation
                    </a>{' '}
                    if you are planning a home in Jaipur.
                  </p>
                  <div className="mt-6 flex flex-wrap gap-3">
                    <button
                      type="button"
                      onClick={() => onNavigate('contact')}
                      className="inline-flex h-[48px] items-center justify-center gap-2 rounded-full bg-primary px-7 text-[13px] font-medium text-primary-foreground transition-colors hover:bg-deep"
                    >
                      <span>Book a consultation</span>
                      <ArrowRight className="h-4 w-4" />
                    </button>
                    <button
                      type="button"
                      onClick={() => onNavigate('services')}
                      className="inline-flex h-[48px] items-center justify-center rounded-full border border-white/20 px-7 text-[13px] font-medium text-foreground transition-colors hover:bg-white/10"
                    >
                      <span>Explore Services</span>
                    </button>
                  </div>
                </>
              ) : (
                <>
                  <h2 className="font-display text-[22px] font-semibold text-foreground md:text-[26px]">
                    Planning Your Living Room? Talk to Cinecore Interiors
                  </h2>
                  <p className="mt-3 text-[15px] leading-[1.8] text-muted-foreground">
                    Thoughtful curtains, furniture layouts, wall finishes and lighting
                    bring a living room together. Cinecore Interiors can help plan
                    your home around natural light, privacy and everyday comfort.
                    Explore our{' '}
                    <a
                      href="/services/"
                      onClick={(e) => {
                        e.preventDefault();
                        onNavigate('services');
                      }}
                      className="font-medium text-primary underline underline-offset-4 hover:text-foreground"
                    >
                      interior design services
                    </a>{' '}
                    or{' '}
                    <a
                      href="/contact/"
                      onClick={(e) => {
                        e.preventDefault();
                        onNavigate('contact');
                      }}
                      className="font-medium text-primary underline underline-offset-4 hover:text-foreground"
                    >
                      get in touch
                    </a>{' '}
                    to discuss your project.
                  </p>
                  <div className="mt-6 flex flex-wrap gap-3">
                    <button
                      type="button"
                      onClick={() => onNavigate('contact')}
                      className="inline-flex h-[48px] items-center justify-center gap-2 rounded-full bg-primary px-7 text-[13px] font-medium text-primary-foreground transition-colors hover:bg-deep"
                    >
                      <span>Book a consultation</span>
                      <ArrowRight className="h-4 w-4" />
                    </button>
                    <button
                      type="button"
                      onClick={() => onNavigate('services')}
                      className="inline-flex h-[48px] items-center justify-center rounded-full border border-white/20 px-7 text-[13px] font-medium text-foreground transition-colors hover:bg-white/10"
                    >
                      <span>View Design Services</span>
                    </button>
                  </div>
                </>
              )}
            </div>
          </article>

          {relatedPosts.length > 0 && (
            <section className="mt-16 border-t border-white/15 pt-12">
              <h2 className="font-display text-[24px] font-semibold text-foreground">
                More articles
              </h2>
              <div className="mt-6 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
                {relatedPosts.map((post) => (
                  <BlogCard
                    key={post.id}
                    post={post}
                    onOpen={openPost}
                    headingLevel="h3"
                  />
                ))}
              </div>
            </section>
          )}
        </main>
      </div>
    );
  }

  const featuredPost =
    activeCategory === 'All' && !query.trim()
      ? (filteredPosts.find((post) => post.featured) ?? filteredPosts[0] ?? null)
      : null;
  const gridPosts = featuredPost
    ? filteredPosts.filter((post) => post.id !== featuredPost.id)
    : filteredPosts;

  return (
    <div className="bg-secondary">
      <main className="mx-auto max-w-[1240px] px-5 pb-24 pt-10 md:px-8 md:pt-16 lg:px-0">
        <BlogBreadcrumbs onNavigate={onNavigate} />

        <header className="mt-6">
          <h1 className="font-display text-[32px] font-semibold leading-[1.12] tracking-[-0.02em] text-foreground sm:text-[40px] md:text-[46px]">
            Blog
          </h1>
          <p className="mt-3 max-w-[640px] text-[15px] leading-[1.7] text-muted-foreground">
            Practical guides on wall colours, curtains, layouts, and everyday home interior planning for Indian homes.
          </p>
        </header>

        {BLOG_POSTS.length > 0 ? (
          <>
            {BLOG_POSTS.length > 1 && (
              <div className="mt-10 flex flex-col gap-4 border-y border-white/10 py-5 md:flex-row md:items-center md:justify-between">
                <div className="flex flex-wrap gap-2">
                  {categories.map((category) => {
                    const isActive = category === activeCategory;
                    return (
                      <button
                        key={category}
                        type="button"
                        onClick={() => setActiveCategory(category)}
                        className={`rounded-full px-4 py-2 text-[12.5px] font-medium transition-colors ${
                          isActive
                            ? 'bg-primary text-primary-foreground'
                            : 'border border-white/15 bg-white/5 text-foreground/85 hover:bg-white/10'
                        }`}
                      >
                        {category}
                      </button>
                    );
                  })}
                </div>

                <div className="relative w-full md:w-[260px]">
                  <Search
                    className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground"
                    aria-hidden="true"
                  />
                  <input
                    type="search"
                    value={query}
                    onChange={(e) => setQuery(e.target.value)}
                    placeholder="Search articles..."
                    aria-label="Search articles"
                    className="w-full rounded-full border border-white/15 bg-white/5 py-2.5 pl-10 pr-4 text-[13.5px] text-foreground placeholder:text-muted-foreground focus:border-primary focus:outline-none"
                  />
                </div>
              </div>
            )}

            {featuredPost && (
              <article className="group mt-10 flex flex-col overflow-hidden rounded-[20px] border border-white/10 bg-white/5 transition-colors hover:border-white/20">
                <a
                  href={`/blog/${featuredPost.id}/`}
                  onClick={(e) => {
                    e.preventDefault();
                    openPost(featuredPost.id);
                  }}
                  className="block overflow-hidden bg-accent text-left"
                >
                  <SiteImage
                    src={featuredPost.image}
                    alt={featuredPost.imageAlt}
                    eager
                    sizes="(max-width: 1280px) 92vw, 1240px"
                    className="aspect-[16/9] w-full transition-transform duration-700 group-hover:scale-[1.03]"
                  />
                </a>
                <div className="flex flex-col justify-center p-6 md:p-10">
                  <div className="flex flex-wrap items-center gap-2.5 text-[11.5px] uppercase tracking-[0.14em] text-muted-foreground">
                    <span className="text-primary">{featuredPost.category}</span>
                    <span aria-hidden="true">·</span>
                    <time dateTime={featuredPost.datePublished ?? undefined}>
                      {formatBlogDate(featuredPost.datePublished, featuredPost.date)}
                    </time>
                    <span aria-hidden="true">·</span>
                    <span>{featuredPost.readTime}</span>
                  </div>
                  <h2 className="mt-4 font-display text-[24px] font-semibold leading-[1.2] text-foreground md:text-[30px]">
                    <a
                      href={`/blog/${featuredPost.id}/`}
                      onClick={(e) => {
                        e.preventDefault();
                        openPost(featuredPost.id);
                      }}
                      className="transition-colors hover:text-primary"
                    >
                      {featuredPost.title}
                    </a>
                  </h2>
                  <p className="mt-4 text-[14.5px] leading-[1.75] text-muted-foreground">
                    {featuredPost.excerpt}
                  </p>
                  <a
                    href={`/blog/${featuredPost.id}/`}
                    onClick={(e) => {
                      e.preventDefault();
                      openPost(featuredPost.id);
                    }}
                    className="mt-7 inline-flex w-fit items-center gap-2 rounded-full bg-primary px-6 py-3 text-[13px] font-medium text-primary-foreground transition-colors hover:bg-deep"
                  >
                    <span>Read article</span>
                    <ArrowRight className="h-4 w-4" />
                  </a>
                </div>
              </article>
            )}

            {gridPosts.length > 0 ? (
              <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3 lg:gap-8">
                {gridPosts.map((post) => (
                  <BlogCard key={post.id} post={post} onOpen={openPost} />
                ))}
              </div>
            ) : !featuredPost ? (
              <div className="mt-12 rounded-[18px] border border-white/10 bg-white/5 px-6 py-12 text-center">
                <p className="text-[15px] text-muted-foreground">
                  No articles match your search.
                </p>
              </div>
            ) : null}
          </>
        ) : null}
      </main>
    </div>
  );
}

function BlogCard({
  post,
  onOpen,
  headingLevel = 'h2',
}: {
  post: BlogPost;
  onOpen: (id: string) => void;
  headingLevel?: 'h2' | 'h3';
}) {
  const href = `/blog/${post.id}/`;
  const HeadingTag = headingLevel;
  return (
    <article className="group flex h-full flex-col overflow-hidden rounded-[18px] border border-white/10 bg-white/5 transition-all duration-300 hover:-translate-y-1 hover:border-white/20">
      <a
        href={href}
        onClick={(e) => {
          e.preventDefault();
          onOpen(post.id);
        }}
        className="block overflow-hidden bg-accent text-left"
      >
        <SiteImage
          src={post.image}
          alt={post.imageAlt}
          sizes="(max-width: 767px) 92vw, (max-width: 1200px) 46vw, 380px"
          className="aspect-[16/9] w-full transition-transform duration-700 group-hover:scale-[1.03]"
        />
      </a>
      <div className="flex flex-1 flex-col p-6">
        <div className="flex flex-wrap items-center gap-2 text-[11px] uppercase tracking-[0.14em] text-muted-foreground">
          <span className="text-primary">{post.category}</span>
          <span aria-hidden="true">·</span>
          <time dateTime={post.datePublished ?? undefined}>
            {formatBlogDate(post.datePublished, post.date)}
          </time>
        </div>
        <HeadingTag className="mt-3 font-display text-[19px] font-semibold leading-[1.3] text-foreground">
          <a
            href={href}
            onClick={(e) => {
              e.preventDefault();
              onOpen(post.id);
            }}
            className="transition-colors hover:text-primary"
          >
            {post.title}
          </a>
        </HeadingTag>
        <p className="mt-3 flex-1 text-[14px] leading-[1.7] text-muted-foreground">
          {post.excerpt}
        </p>
        <div className="mt-6 flex items-center justify-between border-t border-white/10 pt-4 text-[12.5px]">
          <span className="text-muted-foreground">{post.readTime}</span>
          <a
            href={href}
            onClick={(e) => {
              e.preventDefault();
              onOpen(post.id);
            }}
            className="inline-flex items-center gap-1.5 font-medium text-primary transition-colors hover:text-foreground"
          >
            <span>Read article</span>
            <ArrowRight className="h-3.5 w-3.5" />
          </a>
        </div>
      </div>
    </article>
  );
}
