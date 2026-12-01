import { useState } from 'react';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import { IMAGES, type PageRoute } from '../data/atelierData';
import { SiteImage } from './SiteImage';

interface BlogPageProps {
  onNavigate: (page: PageRoute, sectionId?: string) => void;
}

const BLOG_POSTS = [
  {
    id: 'light-before-furniture',
    date: 'October 2026',
    category: 'Design Notes',
    title: 'Why daylight plans come before furniture',
    excerpt:
      'How mapping morning and afternoon sun shapes room proportions, wall finishes and window dressing across residential schemes.',
    image: IMAGES.casa,
    imageAlt: 'Sunlit apartment living area in Casa Sol',
    body: [
      'Before a single sofa or dining table is chosen, we trace how natural light moves through a floor plan from seven in the morning until dusk. North-facing rooms ask for warmer mineral plasters and brushed oak, while bright coastal orientations can hold cooler stone and crisp linen.',
      'In multi-unit developments, small shifts in partition placement or glazed sightlines often add more perceived space than increasing square footage. When architecture and interior finish work together early, apartments photograph cleanly and feel immediately welcoming.',
    ],
  },
  {
    id: 'materials-that-age',
    date: 'September 2026',
    category: 'Materials',
    title: 'Choosing surfaces that wear well over ten years',
    excerpt:
      'A practical look at lime plaster, honed travertine, oiled timber and bouclé in high-traffic show homes and family residences.',
    image: IMAGES.processMaterial,
    imageAlt: 'Natural stone and timber kitchen material palette',
    body: [
      'Show homes have a short sales window, yet the buyers who move in live with those surfaces for a decade or more. Selecting honest, repairable materials protects both the developer’s reputation and the homeowner’s daily comfort.',
      'We specify matte oiled timbers that can be spot-renewed, natural stone with subtle veining that hides everyday wear, and woven upholstery fabrics rated for residential longevity.',
    ],
  },
  {
    id: 'show-home-brief',
    date: 'August 2026',
    category: 'Developers',
    title: 'Writing a clear brief for a multi-unit launch',
    excerpt:
      'The four decisions that keep interior design, procurement and installation on schedule ahead of your marketing launch.',
    image: IMAGES.still,
    imageAlt: 'Finished residential interior with timber joinery',
    body: [
      'Most programme delays happen before site access even begins — usually around late sign-off on kitchen elevations, electrical points or bespoke joinery lead times.',
      'By locking the target buyer profile, unit mix and key long-lead items in week two, our team can coordinate procurement in parallel with construction so handover happens smoothly ahead of photography day.',
    ],
  },
] as const;

export function BlogPage({ onNavigate }: BlogPageProps) {
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const activePost = BLOG_POSTS.find((p) => p.id === selectedId) ?? null;

  return (
    <div className="bg-secondary">
      <main className="mx-auto max-w-[1240px] px-5 pb-24 pt-10 md:px-8 md:pt-16 lg:px-0">
        {activePost ? (
          <article className="mx-auto max-w-[780px]">
            <button
              type="button"
              onClick={() => setSelectedId(null)}
              className="inline-flex items-center gap-2 text-[13px] font-medium text-primary transition-colors hover:text-deep"
            >
              <ArrowLeft className="h-4 w-4" />
              <span>All articles</span>
            </button>

            <p className="mt-8 text-[12px] uppercase tracking-[0.14em] text-muted-foreground">
              {activePost.category} · {activePost.date}
            </p>
            <h1 className="mt-4 font-display text-[34px] font-light leading-[1.12] tracking-[-0.02em] text-foreground md:text-[48px]">
              {activePost.title}
            </h1>

            <div className="mt-8 overflow-hidden rounded-[18px] bg-accent">
              <SiteImage
                src={activePost.image}
                alt={activePost.imageAlt}
                eager
                className="aspect-[16/9] w-full"
              />
            </div>

            <div className="mt-8 space-y-5 text-[15.5px] leading-[1.85] text-foreground/85">
              {activePost.body.map((para) => (
                <p key={para}>{para}</p>
              ))}
            </div>
          </article>
        ) : (
          <>
            <button
              type="button"
              onClick={() => onNavigate('home', '#top')}
              className="inline-flex items-center gap-2 text-[13px] font-medium text-primary transition-colors hover:text-deep"
            >
              <ArrowLeft className="h-4 w-4" />
              <span>Back to home</span>
            </button>

            <p className="eyebrow mt-8 text-primary/70">Blog</p>
            <h1 className="mt-4 max-w-[600px] font-display text-[38px] font-light leading-[1.08] tracking-[-0.02em] text-foreground md:text-[52px]">
              Studio notes &amp; articles.
            </h1>
            <p className="mt-4 max-w-[480px] text-[15px] leading-[1.75] text-muted-foreground">
              Short essays on interior architecture, material choices and
              preparing residential developments for handover.
            </p>

            <div className="mt-12 grid gap-8 md:grid-cols-3">
              {BLOG_POSTS.map((post) => (
                <article
                  key={post.id}
                  className="group flex flex-col overflow-hidden rounded-[18px] bg-white transition-transform duration-300 hover:-translate-y-1"
                >
                  <div className="overflow-hidden bg-accent">
                    <SiteImage
                      src={post.image}
                      alt={post.imageAlt}
                      className="aspect-[16/10] w-full transition-transform duration-700 group-hover:scale-[1.03]"
                    />
                  </div>
                  <div className="flex flex-1 flex-col p-6">
                    <p className="text-[11.5px] uppercase tracking-[0.14em] text-muted-foreground">
                      {post.category} · {post.date}
                    </p>
                    <h2 className="mt-3 font-display text-[22px] font-semibold leading-snug text-foreground">
                      {post.title}
                    </h2>
                    <p className="mt-3 flex-1 text-[13.5px] leading-[1.75] text-muted-foreground">
                      {post.excerpt}
                    </p>
                    <button
                      type="button"
                      onClick={() => {
                        setSelectedId(post.id);
                        window.scrollTo({ top: 0, behavior: 'smooth' });
                      }}
                      className="mt-6 inline-flex items-center gap-2 text-[13px] font-medium text-primary transition-colors hover:text-deep"
                    >
                      <span>Read article</span>
                      <ArrowRight className="h-4 w-4" />
                    </button>
                  </div>
                </article>
              ))}
            </div>
          </>
        )}
      </main>
    </div>
  );
}
