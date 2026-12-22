import { ChevronRight } from 'lucide-react';
import type { PageRoute } from '../data/atelierData';

interface BlogBreadcrumbsProps {
  articleTitle?: string;
  onNavigate: (page: PageRoute, sectionId?: string) => void;
  onBackToBlog?: () => void;
}

export function BlogBreadcrumbs({
  articleTitle,
  onNavigate,
  onBackToBlog,
}: BlogBreadcrumbsProps) {
  return (
    <nav aria-label="Breadcrumb" className="text-[12.5px] leading-[1.5] text-muted-foreground">
      <ol className="flex flex-wrap items-center gap-x-1.5 gap-y-1">
        <li className="inline-flex items-center gap-1.5">
          <a
            href="/"
            onClick={(e) => {
              e.preventDefault();
              onNavigate('home', '#top');
            }}
            className="transition-colors hover:text-primary"
          >
            Home
          </a>
        </li>

        <li className="inline-flex items-center gap-1.5">
          <ChevronRight className="h-3.5 w-3.5 shrink-0 text-muted-foreground/60" aria-hidden="true" />
          {articleTitle ? (
            <a
              href="/blog/"
              onClick={(e) => {
                e.preventDefault();
                if (onBackToBlog) {
                  onBackToBlog();
                } else {
                  onNavigate('blog');
                }
              }}
              className="transition-colors hover:text-primary"
            >
              Blog
            </a>
          ) : (
            <span aria-current="page" className="font-medium text-foreground">
              Blog
            </span>
          )}
        </li>

        {articleTitle && (
          <li className="inline-flex min-w-0 items-start gap-1.5">
            <ChevronRight className="mt-[3px] h-3.5 w-3.5 shrink-0 text-muted-foreground/60" aria-hidden="true" />
            <span
              aria-current="page"
              className="min-w-0 break-words font-medium text-foreground"
            >
              {articleTitle}
            </span>
          </li>
        )}
      </ol>
    </nav>
  );
}
