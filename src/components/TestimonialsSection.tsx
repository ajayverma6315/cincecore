import { Quote } from 'lucide-react';
import { IMAGES } from '../data/atelierData';
import { Reveal } from './Reveal';
import { SiteImage } from './SiteImage';

const PREVIEW_REVIEWS = [
  {
    quote:
      'Seeing the room plan made it easier to decide what to keep and what to change.',
    project: 'Home interior · Jaipur',
    image: IMAGES.clientMayaTom,
    imageAlt: 'Demo portrait of a couple at home, not a Cinecore client',
  },
  {
    quote:
      'The design choices felt right for our home and the way we use each room.',
    project: '2 BHK home · Jaipur',
    image: IMAGES.clientKelly,
    imageAlt: 'Demo portrait for testimonial layout, not a Cinecore client',
  },
  {
    quote:
      'The drawings gave us a clear plan to share with our contractor.',
    project: 'Room design · Jaipur',
    image: IMAGES.clientKerry,
    imageAlt: 'Demo portrait for testimonial layout, not a Cinecore client',
  },
] as const;

export function TestimonialsSection() {
  return (
    <section className="cv-auto border-y border-white/10 bg-[#172f52]">
      <div className="section-space mx-auto max-w-[1240px] px-5 md:px-8 xl:px-0">
        <Reveal>
          <p className="eyebrow text-primary">Client reviews · Demo preview</p>
          <div className="mt-4 flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
            <h2 className="max-w-[600px] font-display text-[30px] font-semibold leading-[1.12] tracking-[-0.02em] text-foreground md:text-[42px]">
              A few words from our clients.
            </h2>
            <p className="max-w-[420px] text-[13px] leading-[1.7] text-muted-foreground">
              Sample text for layout preview. We’ll replace it with approved client reviews.
            </p>
          </div>
        </Reveal>

        <div className="mt-8 grid gap-4 md:mt-10 md:grid-cols-2 md:gap-5 lg:grid-cols-3">
          {PREVIEW_REVIEWS.map((item, index) => (
            <Reveal key={item.project} delay={index * 0.08} className={index === PREVIEW_REVIEWS.length - 1 ? 'md:col-span-2 lg:col-span-1' : ''}>
              <figure className="h-full rounded-[16px] border border-white/10 bg-white/5 p-6">
                <div className="flex items-center justify-between">
                  <Quote className="h-5 w-5 text-primary" aria-hidden="true" />
                  <span className="rounded-full border border-white/15 px-2.5 py-1 text-[9px] font-medium uppercase tracking-[0.14em] text-muted-foreground">
                    Demo text
                  </span>
                </div>
                <blockquote className="mt-4 text-[14px] leading-[1.75] text-foreground/90">
                  “{item.quote}”
                </blockquote>
                <figcaption className="mt-6 flex items-center gap-3 border-t border-white/10 pt-4">
                  <SiteImage
                    src={item.image}
                    alt={item.imageAlt}
                    variant="avatar"
                    className="h-12 w-12 shrink-0 overflow-hidden rounded-full"
                    imgClassName="object-cover object-top"
                  />
                  <div>
                    <p className="text-[13px] font-medium text-foreground">
                      Client name
                    </p>
                    <p className="mt-1 text-[10px] uppercase tracking-[0.12em] text-muted-foreground">
                      {item.project}
                    </p>
                  </div>
                </figcaption>
              </figure>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
