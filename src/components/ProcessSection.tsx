import {
  ClipboardList,
  House,
  LayoutDashboard,
  MessageCircleMore,
  Palette,
  Ruler,
} from 'lucide-react';
import { Reveal } from './Reveal';

const processSteps = [
  {
    number: '01',
    title: 'Start with a conversation',
    body: 'We talk about your home, your family, and the changes you have in mind.',
    Icon: MessageCircleMore,
  },
  {
    number: '02',
    title: 'Understand your space',
    body: 'We look at your floor plan and room measurements to understand what will work.',
    Icon: Ruler,
  },
  {
    number: '03',
    title: 'Plan each room',
    body: 'We shape the layout around your needs and the way you use each room.',
    Icon: LayoutDashboard,
  },
  {
    number: '04',
    title: 'Choose the details',
    body: 'We bring together furniture, colours, materials, and finishes for your home.',
    Icon: Palette,
  },
  {
    number: '05',
    title: 'Review it together',
    body: 'You share what feels right. We make changes and finalise the design after your approval.',
    Icon: House,
  },
  {
    number: '06',
    title: 'Get your final drawings',
    body: 'We give you the approved design and drawings to share with your contractor. Construction is handled separately.',
    Icon: ClipboardList,
  },
];

export function ProcessSection() {
  return (
    <section id="process" className="cv-auto overflow-hidden bg-secondary">
      <div className="section-space mx-auto max-w-[1240px] px-5 md:px-8 xl:px-0">
        <Reveal className="mx-auto max-w-[980px] text-center">
          <p className="eyebrow text-primary/70">How we work</p>
          <h2 className="mt-4 font-display text-[34px] font-semibold leading-[1.12] tracking-[-0.02em] text-foreground md:text-[46px]">
            How We Plan Your Home Interiors in Jaipur
          </h2>
          <p className="mx-auto mt-4 max-w-[580px] text-[15px] leading-[1.8] text-muted-foreground md:text-[16px]">
            We start by understanding your space, budget and design preferences. Then we prepare the layouts, discuss furniture placement and work on the design drawings. You can review the plans and suggest changes at each stage before we finalise the design.
          </p>
        </Reveal>

        <div className="relative mt-8 grid gap-4 sm:grid-cols-2 md:mt-10 lg:grid-cols-3 lg:gap-x-6 lg:gap-y-6">
          {processSteps.map(({ number, title, body, Icon }, idx) => (
            <Reveal key={number} delay={(idx % 3) * 0.07} className="h-full">
              <article className="group relative flex h-full min-h-[244px] flex-col rounded-[18px] border border-primary/10 bg-background/75 p-6 transition-all duration-300 hover:-translate-y-1 hover:border-primary/25 hover:bg-background hover:shadow-[0_18px_50px_-34px_hsl(var(--primary)/0.45)] md:p-7">
                <div className="flex items-start justify-between gap-4">
                  <span className="font-display text-[34px] font-medium leading-none tracking-[-0.04em] text-primary/40 transition-colors group-hover:text-primary/70">
                    {number}
                  </span>
                  <span className="grid size-[72px] place-items-center rounded-full bg-accent text-primary">
                    <Icon aria-hidden="true" size={36} strokeWidth={1.5} />
                  </span>
                </div>
                <h3 className="mt-6 font-display text-[22px] font-medium leading-[1.2] text-foreground md:text-[24px]">
                  {title}
                </h3>
                <p className="mt-3 max-w-[340px] text-[14px] leading-[1.75] text-muted-foreground md:text-[15px]">
                  {body}
                </p>
                <span className="absolute bottom-0 left-6 right-6 h-px origin-left scale-x-0 bg-primary/35 transition-transform duration-500 group-hover:scale-x-100 md:left-7 md:right-7" />
              </article>
            </Reveal>
          ))}
        </div>

        <Reveal className="mt-6 flex items-start gap-3 rounded-xl border border-primary/10 bg-background/40 px-5 py-4 md:mx-auto md:mt-8 md:max-w-[760px] md:items-center">
          <span className="mt-0.5 size-2 shrink-0 rounded-full bg-primary/60 md:mt-0" />
          <p className="text-[13px] leading-[1.7] text-muted-foreground md:text-center md:text-[14px]">
            Our work covers the interior design and drawings. Construction is completed separately by your contractor.
          </p>
        </Reveal>
      </div>
    </section>
  );
}
