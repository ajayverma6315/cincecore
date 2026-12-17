import { useEffect, useRef, useState } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { IMAGES } from '../data/atelierData';
import { Reveal } from './Reveal';
import { SiteImage } from './SiteImage';

export function BeforeAfterSection() {
  const [position, setPosition] = useState(50);
  const [dragging, setDragging] = useState(false);
  const containerRef = useRef<HTMLDivElement | null>(null);
  const isDraggingRef = useRef(false);

  const updateFromClientX = (clientX: number) => {
    const el = containerRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    if (!rect.width) return;
    const next = ((clientX - rect.left) / rect.width) * 100;
    setPosition(Math.min(100, Math.max(0, next)));
  };

  useEffect(() => {
    const onMove = (e: PointerEvent) => {
      if (isDraggingRef.current) {
        updateFromClientX(e.clientX);
      }
    };
    const onUp = () => {
      if (isDraggingRef.current) {
        isDraggingRef.current = false;
        setDragging(false);
      }
    };

    window.addEventListener('pointermove', onMove, { passive: true });
    window.addEventListener('pointerup', onUp);
    window.addEventListener('pointercancel', onUp);
    return () => {
      window.removeEventListener('pointermove', onMove);
      window.removeEventListener('pointerup', onUp);
      window.removeEventListener('pointercancel', onUp);
    };
  }, []);

  return (
    <section id="transformations" className="cv-auto bg-secondary">
      <div className="section-space mx-auto max-w-[1240px] px-5 md:px-8 xl:px-0">
        <Reveal>
          <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
            <div>
              <p className="eyebrow text-primary/70">Transformations</p>
              <h2 className="mt-4 max-w-[560px] font-display text-[32px] font-semibold leading-[1.12] tracking-[-0.02em] text-foreground md:text-[46px]">
                Before &amp; After
              </h2>
            </div>
            <p className="max-w-[340px] text-[14px] leading-[1.75] text-muted-foreground">
              See how one room can change from a bare shell into a finished
              home. Drag the handle to compare the same space.
            </p>
          </div>
        </Reveal>

        <Reveal delay={0.08} className="mt-8 md:mt-10">
          <div
            ref={containerRef}
            role="slider"
            tabIndex={0}
            aria-label="Before and after comparison"
            aria-orientation="horizontal"
            aria-valuemin={0}
            aria-valuemax={100}
            aria-valuenow={Math.round(position)}
            onPointerDown={(e) => {
              isDraggingRef.current = true;
              setDragging(true);
              if (e.pointerType !== 'touch') {
                e.preventDefault();
                updateFromClientX(e.clientX);
              }
            }}
            onKeyDown={(e) => {
              if (e.key === 'ArrowLeft') {
                setPosition((p) => Math.max(0, p - 4));
                e.preventDefault();
              }
              if (e.key === 'ArrowRight') {
                setPosition((p) => Math.min(100, p + 4));
                e.preventDefault();
              }
            }}
            onDragStart={(e) => e.preventDefault()}
            className={`relative mx-auto aspect-[4/4.2] w-full max-w-[780px] touch-pan-y select-none overflow-hidden rounded-[18px] bg-accent md:aspect-[4/3.6] ${
              dragging ? 'cursor-grabbing' : 'cursor-ew-resize'
            }`}
          >
            <SiteImage
              src={IMAGES.afterRoomJaipur}
              alt="Illustrative finished Jaipur living room based on the same room layout"
              draggable={false}
              sizes="(max-width: 767px) 92vw, 780px"
              className="pointer-events-none absolute inset-0 h-full w-full"
            />
            <div
              className="pointer-events-none absolute inset-0"
              style={{ clipPath: `inset(0 ${100 - position}% 0 0)` }}
            >
              <SiteImage
                src={IMAGES.beforeRoom}
                alt="Unfinished room before interior work"
                draggable={false}
                sizes="(max-width: 767px) 92vw, 780px"
                className="absolute inset-0 h-full w-full"
              />
            </div>

            <span className="pointer-events-none absolute left-4 top-4 rounded-full bg-deep/80 px-3 py-1.5 text-[10px] font-medium uppercase tracking-[0.16em] text-primary-foreground">
              Before
            </span>
            <span className="pointer-events-none absolute right-4 top-4 rounded-full bg-white/90 px-3 py-1.5 text-[10px] font-medium uppercase tracking-[0.16em] text-primary">
              After
            </span>

            <div
              className="pointer-events-none absolute inset-y-0"
              style={{ left: `${position}%` }}
            >
              <div className="absolute inset-y-0 -left-px w-[2px] bg-white/90 shadow-[0_0_18px_rgba(11,85,117,0.35)]" />
              <div className="absolute left-0 top-1/2 flex h-12 w-12 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-white text-primary shadow-[0_10px_30px_-8px_rgba(11,85,117,0.6)]">
                <ChevronLeft className="h-4 w-4" />
                <ChevronRight className="h-4 w-4" />
              </div>
            </div>
          </div>

          <p className="mt-3 text-center text-[12px] uppercase tracking-[0.14em] text-muted-foreground">
            Illustrative design · Drag to compare
          </p>
        </Reveal>
      </div>
    </section>
  );
}
