import { Plus } from 'lucide-react';
import { HOME_FAQS } from '../data/atelierData';

export function PageFaqSection() {
  return (
    <section className="bg-secondary px-5 py-16 md:px-8 md:py-24">
      <div className="mx-auto max-w-[1040px]">
        <p className="eyebrow text-primary/70">FAQ</p>
        <h2 className="mt-5 max-w-[560px] font-display text-[30px] font-semibold leading-[1.14] tracking-[-0.02em] text-foreground md:text-[40px]">
          A few things you might be wondering.
        </h2>
        <div className="mt-10">
          {HOME_FAQS.map((item) => (
            <details key={item.q} className="group border-b border-primary/20">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-6 py-6 text-left font-display text-[18px] font-normal text-foreground md:text-[21px]">
                <span>{item.q}</span>
                <Plus className="h-4 w-4 shrink-0 text-primary transition-transform duration-300 group-open:rotate-45" />
              </summary>
              <div className="max-w-[760px] pb-6 text-[14px] leading-[1.8] text-muted-foreground">
                {item.a}
              </div>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
