import type { BlogPost } from './blogData';

/**
 * Reusable starter template for publishing future Cinecore blog articles.
 *
 * Publishing checklist:
 * 1. Copy the template object below into `BLOG_POSTS` in `src/data/blogData.ts`.
 * 2. Keep `id` lowercase, hyphenated, and keyword-clear (never rename after publishing).
 * 3. Use a real `1600x900` (16:9) WebP hero image in `public/images/<folder>/`
 *    plus descriptive `imageAlt` text describing what is visibly in the image.
 *    If adding a new hero image, add its path to `HERO_PRESERVE_PATHS` in
 *    `scripts/convert-to-webp.mjs` so it stays at 1600px wide.
 * 4. Run `node scripts/generate-image-variants.mjs` (or your image variant step)
 *    so `-sm.webp` exists and `src/data/imageVariants.ts` has exact dimensions.
 * 5. Set real ISO `datePublished` and `dateModified` values (`YYYY-MM-DD`).
 *    Update `dateModified` only after meaningful content revisions.
 * 6. Add inline internal links anywhere in paragraphs or list items using
 *    standard markdown syntax: `[anchor text](/services/)`.
 * 7. Write H2 headings (`level: 2`) for major sections — the Table of Contents
 *    and anchor IDs are generated automatically from H2 headings.
 * 8. Add article-specific FAQs to `faqs` (never duplicate them inside `content`).
 *    The visible accordion UI and `FAQPage` JSON-LD are generated automatically.
 * 9. Add the full canonical URL to `public/sitemap.xml`.
 * 10. Run `npm run build` — Vite + `scripts/prerender-home.mjs` automatically
 *     generate static HTML, hero preload, `article:published_time`,
 *     `article:modified_time`, `BlogPosting`, `BreadcrumbList`, and `FAQPage`.
 */
export const BLOG_POST_TEMPLATE: BlogPost = {
  id: 'your-article-slug-here',
  title: 'Clear, Helpful H1 Title for Indian Homeowners',
  metaTitle: 'SEO Meta Title (50-60 chars) | Target Topic',
  metaDescription:
    'Write a clear 140-160 character summary explaining who this guide helps and what readers will learn.',
  excerpt:
    'A concise 1-2 sentence summary shown on the /blog/ listing card and article preview.',
  category: 'Living Room Design',
  date: 'December 2026',
  datePublished: '2026-12-22',
  dateModified: '2026-12-22',
  author: 'Ajay Verma',
  readTime: '6 min read',
  image: '/images/your-folder/hero-image-1600x900.webp',
  imageAlt:
    'Describe the actual room, colours, lighting, furniture, and key materials shown in the hero photo.',
  heroCaption: 'Short factual caption describing what the image illustrates.',
  featured: false,
  content: [
    {
      type: 'paragraph',
      text: 'Open with a direct, practical intro answering the reader’s core question. Include a helpful internal link like [interior design services](/services/) where relevant.',
    },
    {
      type: 'heading',
      level: 2,
      text: 'Main Section Heading (Auto-Added to Table of Contents)',
    },
    {
      type: 'paragraph',
      text: 'Share concrete, real-world advice suited to Indian homes. Avoid filler, fake pricing, or unverified claims.',
    },
    {
      type: 'heading',
      level: 3,
      text: '1. First Specific Idea or Option',
    },
    {
      type: 'paragraph',
      text: 'Explain where this option works best, what lighting or room size suits it, and one common mistake to watch for.',
    },
    {
      type: 'image',
      src: '/images/your-folder/01-example-image.webp',
      alt: 'Specific, honest description of the image for accessibility and search.',
      caption: 'Optional caption explaining the takeaway from the image.',
      aspectClass: 'aspect-[16/9]',
    },
    {
      type: 'heading',
      level: 2,
      text: 'Practical Checklist Before You Finalise',
    },
    {
      type: 'list',
      items: [
        'Check material and colour samples in both daylight and evening lighting.',
        'Measure fixed furniture, windows, and clearances before placing an order.',
        'Coordinate finishes with [your related room guide](/blog/).',
      ],
    },
  ],
  faqs: [
    {
      q: 'Write a real question homeowners search for?',
      a: 'Give a direct, clear answer matching the visible accordion text. Schema is generated automatically from this list.',
    },
  ],
};
