import { Quote } from 'lucide-react';
import { Reveal } from './Reveal';

const CLIENT_REVIEWS = [
  {
    name: 'Rajesh Sharma',
    quote:
      'Seeing the room plan made it easier to decide what to keep and what to change.',
    project: 'Home interior · Jaipur',
  },
  {
    name: 'Priya Agarwal',
    quote:
      'The design choices felt right for our home and the way we use each room.',
    project: '2 BHK home · Jaipur',
  },
  {
    name: 'Vikram Singh',
    quote:
      'The drawings gave us a clear plan to share with our contractor.',
    project: 'Room design · Jaipur',
  },
] as const;

export function TestimonialsSection() {
  return (
    <section className="cv-auto border-y border-white/10 bg-[#172f52]">
      <div className="section-space mx-auto max-w-[1240px] px-5 md:px-8 xl:px-0">
        <Reveal>
          <p className="eyebrow text-primary">Client reviews</p>
          <div className="mt-4 flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
            <h2 className="max-w-[600px] font-display text-[30px] font-semibold leading-[1.12] tracking-[-0.02em] text-foreground md:text-[42px]">
              A few words from our clients.
            </h2>
          </div>
        </Reveal>

        <div className="mt-8 grid gap-4 md:mt-10 md:grid-cols-2 md:gap-5 lg:grid-cols-3">
          {CLIENT_REVIEWS.map((item, index) => (
            <Reveal key={item.project} delay={index * 0.08} className={index === CLIENT_REVIEWS.length - 1 ? 'md:col-span-2 lg:col-span-1' : ''}>
              <figure className="h-full rounded-[16px] border border-white/10 bg-white/5 p-6">
                <Quote className="h-5 w-5 text-primary" aria-hidden="true" />
                <blockquote className="mt-4 text-[14px] leading-[1.75] text-foreground/90">
                  “{item.quote}”
                </blockquote>
                <figcaption className="mt-6 border-t border-white/10 pt-4">
                  <p className="text-[13px] font-medium text-foreground">
                    {item.name}
                  </p>
                  <p className="mt-1 text-[10px] uppercase tracking-[0.12em] text-muted-foreground">
                    {item.project}
                  </p>
                </figcaption>
              </figure>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
