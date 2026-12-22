import { ArrowRight } from 'lucide-react';
import type { PageRoute } from '../data/atelierData';
import { DEFAULT_BLOG_AUTHOR } from '../lib/blogSeo';

interface BlogAuthorCardProps {
  name?: string;
  role?: string;
  bio?: string;
  onNavigate: (page: PageRoute, sectionId?: string) => void;
}

function getInitials(name: string): string {
  return name
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0]?.toUpperCase() ?? '')
    .join('');
}

/**
 * Reusable author card using only verified studio details.
 * Optional owner-provided portrait photo and expanded bio can be added later
 * once approved; no placeholder stock image or invented credentials are shown.
 */
export function BlogAuthorCard({
  name = DEFAULT_BLOG_AUTHOR,
  role = 'Founder, Cinecore Interior Design · Jaipur, Rajasthan',
  bio = 'Writes practical home interior planning guides for Indian homeowners covering room layouts, wall colours, lighting, furnishings, and material selection.',
  onNavigate,
}: BlogAuthorCardProps) {
  const initials = getInitials(name);

  return (
    <aside
      aria-label="About the author"
      className="mt-12 rounded-[18px] border border-white/15 bg-white/5 p-6 md:p-7"
    >
      <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:gap-5">
        <div
          aria-hidden="true"
          className="flex h-14 w-14 shrink-0 items-center justify-center rounded-full border border-primary/30 bg-primary/15 font-display text-[17px] font-semibold tracking-[0.04em] text-primary"
        >
          {initials}
        </div>
        <div className="min-w-0 flex-1">
          <p className="text-[11px] font-medium uppercase tracking-[0.16em] text-primary/80">
            Written by
          </p>
          <p className="mt-1 font-display text-[19px] font-semibold leading-[1.25] text-foreground">
            {name}
          </p>
          <p className="mt-0.5 text-[13px] text-muted-foreground">{role}</p>
          <p className="mt-3 text-[14px] leading-[1.75] text-muted-foreground">
            {bio}
          </p>
          <a
            href="/about/"
            onClick={(e) => {
              e.preventDefault();
              onNavigate('about');
            }}
            className="mt-4 inline-flex items-center gap-1.5 text-[13px] font-medium text-primary transition-colors hover:text-foreground"
          >
            <span>More about Cinecore</span>
            <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
          </a>
        </div>
      </div>
    </aside>
  );
}
