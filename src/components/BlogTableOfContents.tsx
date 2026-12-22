import { List } from 'lucide-react';
import type { TocItem } from '../lib/blogSeo';

interface BlogTableOfContentsProps {
  items: TocItem[];
}

export function BlogTableOfContents({ items }: BlogTableOfContentsProps) {
  if (items.length < 2) return null;

  const handleClick = (e: React.MouseEvent<HTMLAnchorElement>, id: string) => {
    const target = document.getElementById(id);
    if (!target) return;
    e.preventDefault();
    target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    if (window.history.replaceState) {
      window.history.replaceState(null, '', `#${id}`);
    }
  };

  return (
    <nav
      aria-label="Table of contents"
      className="mt-8 rounded-[16px] border border-white/15 bg-white/5 p-5 md:p-6"
    >
      <div className="flex items-center gap-2 text-[12px] font-semibold uppercase tracking-[0.14em] text-primary">
        <List className="h-4 w-4 shrink-0" aria-hidden="true" />
        <span>In this guide</span>
      </div>
      <ol className="mt-3.5 space-y-2 text-[14px] leading-[1.5]">
        {items.map((item, idx) => (
          <li key={item.id} className="flex items-baseline gap-2.5">
            <span className="shrink-0 font-mono text-[12px] text-muted-foreground/70">
              {String(idx + 1).padStart(2, '0')}
            </span>
            <a
              href={`#${item.id}`}
              onClick={(e) => handleClick(e, item.id)}
              className="text-foreground/85 underline-offset-4 transition-colors hover:text-primary hover:underline"
            >
              {item.text}
            </a>
          </li>
        ))}
      </ol>
    </nav>
  );
}
