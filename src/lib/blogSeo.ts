import type { BlogContentBlock, BlogPost } from '../data/blogData';

export const SITE_ORIGIN = 'https://cinecoreinteriordesign.in';
export const DEFAULT_BLOG_AUTHOR = 'Ajay Verma';
export const DEFAULT_BLOG_AUTHOR_URL = `${SITE_ORIGIN}/about/`;
export const DEFAULT_HERO_WIDTH = 1600;
export const DEFAULT_HERO_HEIGHT = 900;

const SHORT_MONTHS = [
  'Jan',
  'Feb',
  'Mar',
  'Apr',
  'May',
  'Jun',
  'Jul',
  'Aug',
  'Sep',
  'Oct',
  'Nov',
  'Dec',
];

/**
 * Formats an ISO date string (YYYY-MM-DD) into a consistent human-readable date
 * such as "17 Dec 2026" without timezone shifting.
 */
export function formatBlogDate(isoDate?: string, fallback?: string): string {
  if (!isoDate) return fallback ?? '';
  const match = isoDate.match(/^(\d{4})-(\d{2})-(\d{2})/);
  if (!match) return fallback ?? isoDate;
  const year = match[1];
  const monthIndex = Number(match[2]) - 1;
  const day = Number(match[3]);
  const monthLabel = SHORT_MONTHS[monthIndex];
  if (!monthLabel || !Number.isFinite(day)) return fallback ?? isoDate;
  return `${day} ${monthLabel} ${year}`;
}

export function slugifyHeading(text: string): string {
  return text
    .toLowerCase()
    .replace(/&/g, ' and ')
    .replace(/[^a-z0-9\s-]/g, '')
    .trim()
    .replace(/\s+/g, '-')
    .replace(/-+/g, '-');
}

export interface TocItem {
  id: string;
  text: string;
}

/**
 * Extracts H2 headings from post content (plus optional FAQ section anchor)
 * with guaranteed-unique slug IDs.
 */
export function getTocItems(post: BlogPost): TocItem[] {
  const used = new Map<string, number>();
  const makeUniqueId = (rawText: string) => {
    const base = slugifyHeading(rawText) || 'section';
    const count = used.get(base) ?? 0;
    used.set(base, count + 1);
    return count === 0 ? base : `${base}-${count + 1}`;
  };

  const items: TocItem[] = [];
  for (const block of post.content) {
    if (block.type === 'heading' && (block.level ?? 2) === 2) {
      items.push({ id: makeUniqueId(block.text), text: block.text });
    }
  }
  if (post.faqs && post.faqs.length > 0) {
    items.push({
      id: 'frequently-asked-questions',
      text: 'Frequently Asked Questions',
    });
  }
  return items;
}

/**
 * Returns a map from block index to heading anchor ID for all H2 blocks.
 */
export function getHeadingIdMap(blocks: BlogContentBlock[]): Map<number, string> {
  const used = new Map<string, number>();
  const map = new Map<number, string>();
  blocks.forEach((block, index) => {
    if (block.type === 'heading' && (block.level ?? 2) === 2) {
      const base = slugifyHeading(block.text) || 'section';
      const count = used.get(base) ?? 0;
      used.set(base, count + 1);
      map.set(index, count === 0 ? base : `${base}-${count + 1}`);
    }
  });
  return map;
}

export function getBlogCanonicalUrl(slug: string, origin = SITE_ORIGIN): string {
  return `${origin}/blog/${slug}/`;
}

export function getBlogImageUrl(imagePath: string, origin = SITE_ORIGIN): string {
  if (/^https?:\/\//i.test(imagePath)) return imagePath;
  return `${origin}${imagePath.startsWith('/') ? '' : '/'}${imagePath}`;
}

export function buildBlogPostingSchema(
  post: BlogPost,
  canonicalUrl: string,
  imageUrl: string,
  imageWidth = DEFAULT_HERO_WIDTH,
  imageHeight = DEFAULT_HERO_HEIGHT,
  origin = SITE_ORIGIN,
): Record<string, unknown> {
  const authorName = post.author ?? DEFAULT_BLOG_AUTHOR;
  return {
    '@context': 'https://schema.org',
    '@type': 'BlogPosting',
    '@id': `${canonicalUrl}#article`,
    headline: post.title,
    description: post.metaDescription ?? post.excerpt,
    image: {
      '@type': 'ImageObject',
      url: imageUrl,
      width: imageWidth,
      height: imageHeight,
    },
    ...(post.datePublished ? { datePublished: post.datePublished } : {}),
    ...(post.dateModified ? { dateModified: post.dateModified } : {}),
    author: {
      '@type': 'Person',
      name: authorName,
      ...(authorName === DEFAULT_BLOG_AUTHOR ? { url: `${origin}/about/` } : {}),
    },
    mainEntityOfPage: {
      '@type': 'WebPage',
      '@id': canonicalUrl,
    },
    url: canonicalUrl,
    publisher: {
      '@type': 'Organization',
      '@id': `${origin}/#organization`,
      name: 'Cinecore Interior Design',
      url: `${origin}/`,
      logo: {
        '@type': 'ImageObject',
        url: `${origin}/images/cinecore-secondary.webp`,
        width: 1100,
        height: 733,
      },
    },
    inLanguage: 'en-IN',
  };
}

export function buildBlogBreadcrumbSchema(
  postTitle: string,
  canonicalUrl: string,
  origin = SITE_ORIGIN,
): Record<string, unknown> {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Home', item: `${origin}/` },
      { '@type': 'ListItem', position: 2, name: 'Blog', item: `${origin}/blog/` },
      { '@type': 'ListItem', position: 3, name: postTitle, item: canonicalUrl },
    ],
  };
}

export function buildBlogFaqSchema(
  faqs?: { q: string; a: string }[],
): Record<string, unknown> | null {
  if (!faqs || faqs.length === 0) return null;
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: faqs.map((item) => ({
      '@type': 'Question',
      name: item.q,
      acceptedAnswer: {
        '@type': 'Answer',
        text: item.a,
      },
    })),
  };
}
