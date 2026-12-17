import { type ReactNode, useEffect, useRef, useState } from 'react';

interface RevealProps {
  children: ReactNode;
  delay?: number;
  y?: number;
  className?: string;
}

type ObserverCallback = () => void;

const callbacks = new WeakMap<Element, ObserverCallback>();
let sharedObserver: IntersectionObserver | null = null;

function getObserver(): IntersectionObserver | null {
  if (typeof window === 'undefined' || !('IntersectionObserver' in window)) {
    return null;
  }
  if (!sharedObserver) {
    sharedObserver = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            const cb = callbacks.get(entry.target);
            if (cb) {
              cb();
              callbacks.delete(entry.target);
            }
            sharedObserver?.unobserve(entry.target);
          }
        }
      },
      { rootMargin: '180px 0px 180px 0px', threshold: 0 },
    );
  }
  return sharedObserver;
}

export function Reveal({
  children,
  delay = 0,
  y = 16,
  className = '',
}: RevealProps) {
  const ref = useRef<HTMLDivElement | null>(null);
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    if (
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches
    ) {
      setVisible(true);
      return;
    }

    const isNearOrAboveViewport = () => {
      const rect = el.getBoundingClientRect();
      return rect.top < window.innerHeight + 140;
    };

    if (isNearOrAboveViewport()) {
      setVisible(true);
      return;
    }

    const observer = getObserver();
    if (!observer) {
      setVisible(true);
      return;
    }

    let revealed = false;
    let rafId = 0;
    const show = () => {
      if (revealed) return;
      revealed = true;
      setVisible(true);
      callbacks.delete(el);
      observer.unobserve(el);
      window.removeEventListener('scroll', onScrollOrResize);
      window.removeEventListener('resize', onScrollOrResize);
    };

    const onScrollOrResize = () => {
      if (revealed || rafId) return;
      rafId = window.requestAnimationFrame(() => {
        rafId = 0;
        if (isNearOrAboveViewport()) {
          show();
        }
      });
    };

    setVisible(false);
    callbacks.set(el, show);
    observer.observe(el);
    window.addEventListener('scroll', onScrollOrResize, { passive: true });
    window.addEventListener('resize', onScrollOrResize, { passive: true });

    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
      callbacks.delete(el);
      observer.unobserve(el);
      window.removeEventListener('scroll', onScrollOrResize);
      window.removeEventListener('resize', onScrollOrResize);
    };
  }, []);

  return (
    <div
      ref={ref}
      className={className}
      style={{
        opacity: visible ? 1 : 0,
        transform: visible ? 'translate3d(0, 0, 0)' : `translate3d(0, ${y}px, 0)`,
        transitionProperty: 'opacity, transform',
        transitionDuration: '480ms',
        transitionTimingFunction: 'cubic-bezier(0.16, 1, 0.3, 1)',
        transitionDelay: delay ? `${Math.round(delay * 1000)}ms` : '0ms',
        willChange: visible ? 'auto' : 'opacity, transform',
      }}
    >
      {children}
    </div>
  );
}

