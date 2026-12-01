import { TESTIMONIALS } from '../data/atelierData';
import { Reveal } from './Reveal';
import { SiteImage } from './SiteImage';

export function TestimonialsSection() {
  return (
    <section className="cv-auto bg-secondary">
      <div className="mx-auto max-w-[1240px] px-5 pb-20 pt-10 md:px-8 md:pt-12 lg:px-0">
        <Reveal>
          <p className="eyebrow text-primary/70">Client stories</p>
          <h2 className="mt-5 max-w-[560px] font-display text-[34px] font-semibold leading-[1.12] tracking-[-0.02em] text-foreground md:text-[46px]">
            What our clients say.
          </h2>
        </Reveal>

        <div className="mt-12 grid gap-5 md:grid-cols-3">
          {TESTIMONIALS.map((item, idx) => (
            <Reveal key={item.name} delay={idx * 0.08}>
              <figure className="flex h-full flex-col justify-between rounded-[16px] bg-white p-6 transition-all duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] hover:-translate-y-1.5 hover:shadow-[0_28px_60px_-32px_rgba(11,85,117,0.45)]">
                <blockquote className="text-[13.5px] leading-[1.75] text-foreground/85">
                  “{item.quote}”
                </blockquote>
                <figcaption className="mt-6 flex items-center gap-3 border-t border-primary/10 pt-4">
                  <SiteImage
                    src={item.image}
                    alt={item.imageAlt}
                    variant="avatar"
                    imgClassName="object-top"
                    className="h-10 w-10 shrink-0 overflow-hidden rounded-full"
                  />
                  <div>
                    <p className="text-[13px] font-medium text-foreground">
                      {item.name}
                    </p>
                    <p className="mt-0.5 text-[11px] uppercase tracking-[0.12em] text-muted-foreground">
                      {item.role}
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
