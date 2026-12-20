import { useEffect, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  Check,
  ChevronRight,
  Plus,
  ShieldCheck,
} from 'lucide-react';
import {
  FOOTER_SERVICE_LINKS,
  type PageRoute,
} from '../data/atelierData';
import { BHK_IDS, BHK_PAGES, type BhkId } from '../data/bhkPagesData';
import { Reveal } from './Reveal';
import { SiteImage } from './SiteImage';
import { BhkWrittenGuide } from './BhkWrittenGuide';
import { BhkTwoWrittenGuide } from './BhkTwoWrittenGuide';
import { BhkThreeWrittenGuide } from './BhkThreeWrittenGuide';
import { BhkFourWrittenGuide } from './BhkFourWrittenGuide';

interface BhkDetailPageProps {
  bhkId: BhkId;
  onNavigate: (page: PageRoute, sectionId?: string) => void;
}

const PROPERTY_STAGES = [
  'New Handover / Bare Shell',
  'Full Home Renovation',
  'Developer Show Flat',
] as const;

export function BhkDetailPage({ bhkId, onNavigate }: BhkDetailPageProps) {
  const page = BHK_PAGES[bhkId];
  const [activeRoomId, setActiveRoomId] = useState(page.rooms[0].id);
  const [selectedPackageId, setSelectedPackageId] = useState(
    page.packages.find((p) => p.recommended)?.id ?? page.packages[0].id,
  );
  const [propertyStage, setPropertyStage] = useState<string>(PROPERTY_STAGES[0]);
  const [openFaq, setOpenFaq] = useState<string | null>(page.faqs[0].q);

  // Reset interactive defaults when switching between 1 BHK / 2 BHK / 3 BHK / 4 BHK
  useEffect(() => {
    const next = BHK_PAGES[bhkId];
    setActiveRoomId(next.rooms[0].id);
    setSelectedPackageId(
      next.packages.find((p) => p.recommended)?.id ?? next.packages[0].id,
    );
    setOpenFaq(next.faqs[0].q);
  }, [bhkId]);

  const activeRoom =
    page.rooms.find((room) => room.id === activeRoomId) ?? page.rooms[0];
  const selectedPackage =
    page.packages.find((pkg) => pkg.id === selectedPackageId) ??
    page.packages[0];

  const scrollToSection = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleChoosePackage = (packageId: string) => {
    setSelectedPackageId(packageId);
    onNavigate('contact');
  };

  return (
    <div className="bg-secondary pb-16 md:pb-0">
      <main>
        {/* Top Breadcrumb + Direct 1-4 BHK Sibling Switcher */}
        <div className="border-b border-primary/10 bg-[#E0F2F7]">
          <div className="mx-auto flex max-w-[1240px] flex-wrap items-center justify-between gap-4 px-5 py-4 md:px-8 lg:px-0">
            <div className="flex items-center gap-3 text-[13px]">
              <button
                type="button"
                onClick={() => onNavigate('services')}
                className="inline-flex items-center gap-1.5 font-medium text-primary transition-colors hover:text-deep"
              >
                <ArrowLeft className="h-3.5 w-3.5" />
                <span>All Services</span>
              </button>
              <ChevronRight className="h-3.5 w-3.5 text-muted-foreground" />
              <span className="font-medium text-foreground">
                {page.shortName} Interiors
              </span>
            </div>

            <nav
              aria-label="Home size configurations"
              className="flex flex-wrap items-center gap-1.5"
            >
              {BHK_IDS.map((id) => {
                const isCurrent = id === bhkId;
                return (
                  <button
                    key={id}
                    type="button"
                    onClick={() => onNavigate(id)}
                    className={`rounded-full px-3.5 py-1.5 text-[12px] font-medium transition-colors ${
                      isCurrent
                        ? 'bg-primary text-primary-foreground'
                        : 'bg-white/80 text-foreground hover:bg-white'
                    }`}
                  >
                    {BHK_PAGES[id].shortName}
                  </button>
                );
              })}
            </nav>
          </div>
        </div>

        {/* 1. Asymmetric High-CRO Hero */}
        <section className="bg-[#E0F2F7]">
          <div className="mx-auto max-w-[1240px] px-5 pb-16 pt-10 md:px-8 md:pb-24 md:pt-14 lg:px-0">
            <div className="grid items-center gap-10 lg:grid-cols-[1.02fr_1fr] lg:gap-14">
              <div>
                <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-primary">
                  {page.badge}
                </p>
                <h1 className="mt-4 font-display text-[34px] font-semibold leading-[1.08] tracking-[-0.025em] text-foreground sm:text-[44px] lg:text-[50px]">
                  {page.heroTitle}
                </h1>
                <p className="mt-5 max-w-[520px] text-[15px] leading-[1.75] text-muted-foreground">
                  {page.heroSubtitle}
                </p>

                {/* Primary + Secondary CTAs */}
                <div className="mt-8 flex flex-wrap items-center gap-3.5">
                  <button
                    type="button"
                    onClick={() => onNavigate('contact')}
                    className="inline-flex h-[52px] items-center justify-center gap-2 rounded-full bg-primary px-7 text-[13.5px] font-medium text-primary-foreground transition-colors hover:bg-deep"
                  >
                    <span>{page.primaryCta}</span>
                    <ArrowRight className="h-4 w-4" />
                  </button>
                  <button
                    type="button"
                    onClick={() => scrollToSection('bhk-rooms')}
                    className="inline-flex h-[52px] items-center justify-center rounded-full border border-primary/25 bg-white/75 px-6 text-[13.5px] font-medium text-primary transition-colors hover:border-primary hover:bg-white"
                  >
                    Explore room scope
                  </button>
                </div>

                {/* Scannable 3-Metric Proof Ledger */}
                <dl className="mt-10 grid grid-cols-3 gap-4 border-t border-primary/15 pt-6 sm:gap-6">
                  {page.metrics.map((metric) => (
                    <div key={metric.label}>
                      <dt className="text-[11px] uppercase tracking-[0.12em] text-muted-foreground">
                        {metric.label}
                      </dt>
                      <dd className="mt-1.5 font-display text-[17px] font-semibold leading-snug text-foreground sm:text-[21px]">
                        {metric.value}
                      </dd>
                    </div>
                  ))}
                </dl>
              </div>

              {/* Editorial Asymmetric Dual Image + Trust Strip */}
              <div className="relative pb-6 lg:pb-8">
                <div className="grid grid-cols-[1.25fr_0.85fr] items-end gap-3.5 sm:gap-4">
                  <div className="overflow-hidden rounded-[18px] bg-accent">
                    <SiteImage
                      src={page.heroImage}
                      alt={page.heroImageAlt}
                      eager
                      priority="high"
                      sizes="(max-width: 767px) 58vw, 400px"
                      className="aspect-[4/4.6] w-full"
                    />
                  </div>
                  <div className="overflow-hidden rounded-[18px] bg-accent">
                    <SiteImage
                      src={page.detailImage}
                      alt={page.detailImageAlt}
                      eager
                      priority="auto"
                      sizes="(max-width: 767px) 36vw, 260px"
                      className="aspect-[4/5.2] w-full"
                    />
                  </div>
                </div>

                <div className="mt-4 flex items-center gap-3 rounded-[14px] bg-deep px-5 py-3.5 text-primary-foreground shadow-[0_18px_40px_-24px_rgba(5,56,80,0.65)]">
                  <ShieldCheck className="h-4 w-4 shrink-0 text-secondary" />
                  <p className="text-[12.5px] font-medium leading-snug text-primary-foreground/95">
                    {page.trustCaption}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* 2. High-CRO Pain-to-Solution Architectural Comparison */}
        <section className="bg-white">
          <div className="mx-auto max-w-[1240px] px-5 py-14 md:px-8 md:py-20 lg:px-0">
            <Reveal>
              <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
                <div>
                  <p className="eyebrow text-primary/70">
                    {bhkId === '1bhk' ? 'Designed around real-life needs' : bhkId === '3bhk' ? 'Why structured design matters' : bhkId === '4bhk' ? 'Plan each room around your family' : 'Why structured design pays for itself'}
                  </p>
                  <h2 className="mt-3 max-w-[600px] font-display text-[28px] font-semibold leading-[1.14] tracking-[-0.02em] text-foreground md:text-[38px]">
                    {bhkId === '1bhk' ? 'Common 1BHK Design Mistakes and How We Avoid Them' : bhkId === '3bhk' ? 'What Typically Goes Wrong in a 3BHK and How We Prevent It' : bhkId === '4bhk' ? 'Common 4 BHK planning mistakes and how to avoid them.' : `What typically goes wrong in a ${page.shortName} — and how we prevent it.`}
                  </h2>
                </div>
                <button
                  type="button"
                  onClick={() => scrollToSection('bhk-packages')}
                  className="inline-flex items-center gap-1.5 self-start text-[13px] font-medium text-primary transition-colors hover:text-deep md:self-auto"
                >
                  <span>{bhkId === '1bhk' ? 'Compare 1BHK packages' : `Compare ${page.shortName} packages`}</span>
                  <ArrowRight className="h-3.5 w-3.5" />
                </button>
              </div>
            </Reveal>

            <div className="mt-10 divide-y divide-primary/12 rounded-[18px] border border-primary/15 bg-secondary/45">
              {page.painPoints.map((row, idx) => (
                <div
                  key={row.mistake}
                  className="grid gap-4 p-6 md:grid-cols-[72px_1fr_1fr] md:items-center md:gap-8 md:px-8 md:py-7"
                >
                  <span className="font-display text-[13px] font-semibold tracking-[0.14em] text-primary/60">
                    0{idx + 1}
                  </span>
                  <div>
                    {row.title && (
                      <h3 className="mb-4 font-display text-[18px] font-semibold leading-[1.25] text-foreground">
                        {row.title}
                      </h3>
                    )}
                    <p className="text-[14.5px] leading-[1.65] text-foreground/85">
                      {row.mistake}
                    </p>
                  </div>
                  <div className="border-t border-primary/10 pt-4 md:border-l md:border-t-0 md:pl-8 md:pt-0">
                    <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-primary">
                      {bhkId === '1bhk' || bhkId === '3bhk' || bhkId === '4bhk' ? 'Our design approach' : 'Atelier Verde fix'}
                    </p>
                    <p className="mt-1.5 text-[14.5px] font-semibold leading-[1.65] text-foreground">
                      {row.solution}
                    </p>
                    {row.detail && (
                      <p className="mt-1.5 text-[14.5px] leading-[1.65] text-foreground">
                        {row.detail}
                      </p>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* 3. Interactive Room-by-Room Scope Explorer */}
        <section id="bhk-rooms" className="bg-secondary">
          <div className="mx-auto max-w-[1240px] px-5 py-16 md:px-8 md:py-24 lg:px-0">
            <Reveal>
              <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
                <div>
                  <p className="eyebrow text-primary/70">
                    Room-by-room breakdown
                  </p>
                  <h2 className="mt-3 max-w-[560px] font-display text-[30px] font-semibold leading-[1.12] tracking-[-0.02em] text-foreground md:text-[42px]">
                    {bhkId === '4bhk' ? '4 BHK design, room by room.' : `Inspect every room inside your ${page.shortName} scheme.`}
                  </h2>
                </div>
                <p className="max-w-[340px] text-[13.5px] leading-[1.7] text-muted-foreground">
                  {bhkId === '4bhk' ? 'See how layouts, furniture and storage can work in each room.' : <>Select a space below to inspect joinery inclusions, spatial
                    focus and our recommended finish palette.</>}
                </p>
              </div>
            </Reveal>

            {/* Interactive Room Selector Tabs */}
            <div
              role="tablist"
              aria-label={`${page.shortName} room breakdown`}
              className="mt-9 flex flex-wrap gap-2.5"
            >
              {page.rooms.map((room) => {
                const active = room.id === activeRoom.id;
                return (
                  <button
                    key={room.id}
                    role="tab"
                    type="button"
                    aria-selected={active}
                    onClick={() => setActiveRoomId(room.id)}
                    className={`rounded-full px-5 py-2.5 text-[13px] font-medium transition-colors ${
                      active
                        ? 'bg-primary text-primary-foreground shadow-[0_8px_20px_-10px_rgba(11,85,117,0.65)]'
                        : 'bg-white text-foreground hover:bg-primary/10'
                    }`}
                  >
                    {room.label}
                  </button>
                );
              })}
            </div>

            {/* Active Room Panel */}
            <div className="mt-7 grid items-stretch overflow-hidden rounded-[22px] bg-white lg:grid-cols-[1.02fr_1fr]">
              <div className="relative aspect-[4/3] w-full bg-accent lg:aspect-auto lg:min-h-[460px]">
                <SiteImage
                  src={activeRoom.image}
                  alt={activeRoom.imageAlt}
                  sizes="(max-width: 1023px) 92vw, 560px"
                  className="h-full w-full"
                />
                <div className="absolute bottom-4 left-4 rounded-full bg-white/95 px-4 py-1.5 text-[11.5px] font-semibold uppercase tracking-[0.12em] text-primary">
                  {activeRoom.areaFocus}
                </div>
              </div>

              <div className="flex flex-col justify-between p-7 md:p-10">
                <div>
                  <p className="eyebrow text-primary/70">{activeRoom.label}</p>
                  <h3 className="mt-3 font-display text-[24px] font-semibold leading-[1.2] text-foreground md:text-[28px]">
                    {activeRoom.title}
                  </h3>
                  <p className="mt-3 text-[14.5px] leading-[1.75] text-muted-foreground">
                    {activeRoom.summary}
                  </p>

                  <p className="mt-6 text-[11px] font-semibold uppercase tracking-[0.14em] text-muted-foreground">
                    {bhkId === '1bhk' && ['living', 'bedroom', 'kitchen', 'bath'].includes(activeRoom.id) ? 'Design features' : 'Included in this room'}
                  </p>
                  <ul className="mt-3 space-y-2.5">
                    {activeRoom.deliverables.map((item) => {
                      const [feature, ...description] = item.split(': ');
                      const showFeature = bhkId === '1bhk' && ['living', 'bedroom', 'kitchen', 'bath'].includes(activeRoom.id);
                      return (
                        <li
                          key={item}
                          className="flex items-start gap-2.5 text-[13.5px] leading-[1.6] text-foreground"
                        >
                          <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-secondary text-primary">
                            <Check className="h-3 w-3 stroke-[2.25]" />
                          </span>
                          <span>
                            {showFeature && <strong>{feature}: </strong>}
                            {showFeature ? description.join(': ') : item}
                          </span>
                        </li>
                      );
                    })}
                  </ul>

                  {/* Tactile Finish Swatches */}
                  <div className="mt-7 border-t border-primary/10 pt-5">
                    <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-muted-foreground">
                      Suggested finish palette
                    </p>
                    <div className="mt-3 flex flex-wrap gap-3">
                      {activeRoom.materials.map((mat) => (
                        <div
                          key={mat.name}
                          className="inline-flex items-center gap-2 rounded-full border border-primary/15 bg-secondary/45 px-3 py-1.5 text-[12px] font-medium text-foreground"
                        >
                          <span
                            aria-hidden="true"
                            className="h-3.5 w-3.5 rounded-full border border-black/10"
                            style={{ backgroundColor: mat.hex }}
                          />
                          <span>{mat.name}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>

                <div className="mt-8 flex flex-wrap items-center justify-between gap-4 border-t border-primary/10 pt-5">
                  <button
                    type="button"
                    onClick={() => onNavigate('contact')}
                    className="inline-flex items-center gap-2 text-[13.5px] font-semibold text-primary transition-colors hover:text-deep"
                  >
                    <span>{bhkId === '1bhk' && activeRoom.id === 'living' ? 'Discuss Your Living Room Design' : bhkId === '1bhk' && activeRoom.id === 'bedroom' ? 'Discuss Your Bedroom Design' : bhkId === '1bhk' && activeRoom.id === 'kitchen' ? 'Discuss Your Kitchen Design' : bhkId === '1bhk' && activeRoom.id === 'bath' ? 'Discuss Your Bathroom Design' : `Discuss ${activeRoom.label} in your ${page.shortName}`}</span>
                    <ArrowRight className="h-4 w-4" />
                  </button>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* 4. Transparent Package Comparison */}
        <section id="bhk-packages" className="bg-[#EAF6F9]">
          <div className="mx-auto max-w-[1240px] px-5 py-16 md:px-8 md:py-24 lg:px-0">
            <Reveal>
              <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
                <div>
                  <p className="eyebrow text-primary/70">Scope &amp; Packages</p>
                  <h2 className="mt-3 max-w-[560px] font-display text-[30px] font-semibold leading-[1.12] tracking-[-0.02em] text-foreground md:text-[42px]">
                    {bhkId === '4bhk' ? 'Choose full-home or selected-room design.' : `Two clear ways to execute your ${page.shortName}.`}
                  </h2>
                </div>
                <p className="max-w-[350px] text-[13.5px] leading-[1.7] text-muted-foreground">
                  {bhkId === '4bhk' ? 'We confirm the rooms, drawings and fee in your written proposal before work begins.' : <>Every commission receives an itemised written Bill of
                  Quantities before any site work or fabrication begins.</>}
                </p>
              </div>
            </Reveal>

            <div className="mt-10 grid gap-6 md:grid-cols-2">
              {page.packages.map((pkg) => {
                const isSelected = pkg.id === selectedPackage.id;
                return (
                  <div
                    key={pkg.id}
                    className={`flex flex-col justify-between rounded-[20px] bg-white p-7 transition-shadow md:p-9 ${
                      pkg.recommended
                        ? 'ring-2 ring-primary shadow-[0_24px_60px_-34px_rgba(11,85,117,0.45)]'
                        : 'border border-primary/15'
                    }`}
                  >
                    <div>
                      <div className="flex items-center justify-between gap-3">
                        <span className="text-[11px] font-semibold uppercase tracking-[0.16em] text-primary">
                          {bhkId === '4bhk' ? (pkg.recommended ? 'Full Home Design' : 'Selected Rooms') : (pkg.recommended ? 'Most chosen · Complete' : 'Fixed Scope')}
                        </span>
                        <span className="rounded-full bg-secondary px-3 py-1 text-[11.5px] font-medium text-primary">
                          {pkg.timeline}
                        </span>
                      </div>

                      <h3 className="mt-4 font-display text-[26px] font-semibold leading-tight text-foreground">
                        {pkg.name}
                      </h3>
                      <p className="mt-2 text-[14px] leading-[1.7] text-muted-foreground">
                        {pkg.tagline}
                      </p>

                      <p className="mt-4 rounded-[10px] bg-secondary/60 px-4 py-2.5 text-[12.5px] text-foreground/85">
                        <span className="font-semibold text-primary">
                          Best for:{' '}
                        </span>
                        {pkg.idealFor}
                      </p>

                      <ul className="mt-6 space-y-3 border-t border-primary/10 pt-6">
                        {pkg.inclusions.map((inc) => (
                          <li
                            key={inc}
                            className="flex items-start gap-2.5 text-[13.5px] leading-[1.6] text-foreground"
                          >
                            <Check className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
                            <span>{inc}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <button
                      type="button"
                      onClick={() => handleChoosePackage(pkg.id)}
                      className={`mt-8 inline-flex h-[48px] w-full items-center justify-center gap-2 rounded-full text-[13.5px] font-medium transition-colors ${
                        isSelected || pkg.recommended
                          ? 'bg-primary text-primary-foreground hover:bg-deep'
                          : 'border border-primary/25 bg-white text-primary hover:border-primary hover:bg-secondary'
                      }`}
                    >
                      <span>{bhkId === '1bhk' ? `Choose ${pkg.name}` : `Select ${pkg.name}`}</span>
                      <ArrowRight className="h-4 w-4" />
                    </button>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* 5. Delivery Timeline Breakdown (Quote Card Removed) */}
        <section
          id="bhk-quote"
          className="bg-primary text-primary-foreground"
        >
          <div className="mx-auto max-w-[1240px] px-5 py-16 md:px-8 md:py-24 lg:px-0">
            <div>
              <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
                <div>
                  <p className="eyebrow text-primary-foreground/65">
                    {bhkId === '1bhk' ? 'A clear plan from start to finish' : bhkId === '3bhk' ? 'A clear design and execution process' : bhkId === '4bhk' ? 'From first conversation to final drawings' : 'Predictable execution'}
                  </p>
                  <h2 className="mt-4 max-w-[620px] font-display text-[30px] font-semibold leading-[1.12] tracking-[-0.02em] text-white md:text-[42px]">
                    {bhkId === '1bhk' ? 'Your 1 BHK Interior Journey, From First Measurements to Final Handover' : bhkId === '3bhk' ? 'Plan Your 3BHK Interior Design from Concept to Handover' : bhkId === '4bhk' ? 'Your 4 BHK design, from first conversation to final drawings.' : `Plan your ${page.shortName} timeline from concept to handover.`}
                  </h2>
                  {bhkId === '1bhk' && (
                    <p className="mt-4 max-w-[620px] text-[14px] leading-[1.7] text-primary-foreground/80">
                      Whether you're starting with a newly handed-over apartment or renovating an existing home, we plan the work around your property's condition and requirements.
                    </p>
                  )}
                </div>

                <div>
                  <p className="text-[11.5px] font-medium uppercase tracking-[0.14em] text-primary-foreground/75">
                    {bhkId === '1bhk' ? 'Your property stage' : 'Your property stage'}
                  </p>
                  <div className="mt-3 flex flex-wrap gap-2">
                    {PROPERTY_STAGES.map((stage) => {
                      const active = stage === propertyStage;
                      return (
                        <button
                          key={stage}
                          type="button"
                          onClick={() => setPropertyStage(stage)}
                          className={`rounded-full px-4 py-2 text-[12.5px] font-medium transition-colors ${
                            active
                              ? 'bg-white text-primary'
                              : 'border border-primary-foreground/25 bg-transparent text-primary-foreground/85 hover:border-white'
                          }`}
                        >
                          {stage}
                        </button>
                      );
                    })}
                  </div>
                  {bhkId === '1bhk' && (
                    <div className="mt-5 grid gap-3 sm:grid-cols-3">
                      <p className="text-[12px] leading-[1.6] text-primary-foreground/80"><strong>New Handover / Bare Shell:</strong> Layout planning and modular interior installation</p>
                      <p className="text-[12px] leading-[1.6] text-primary-foreground/80"><strong>Full Home Renovation:</strong> Dismantling, civil updates and complete redesign</p>
                      <p className="text-[12px] leading-[1.6] text-primary-foreground/80"><strong>Developer Show Flat:</strong> Turnkey styling and furnishing for property presentation</p>
                    </div>
                  )}
                </div>
              </div>

              {/* 3-Phase Delivery Timeline */}
              <div className="mt-10 grid gap-5 md:grid-cols-3">
                {page.phases.map((phase) => (
                  <div
                    key={phase.step}
                    className="rounded-[16px] border border-primary-foreground/15 bg-deep/55 p-6"
                  >
                    <div className="flex items-center justify-between text-[11.5px] uppercase tracking-[0.14em] text-primary-foreground/70">
                      <span>{phase.step}</span>
                      <span className="font-semibold text-secondary">
                        {phase.weeks}
                      </span>
                    </div>
                    <h3 className="mt-3 font-display text-[20px] font-semibold text-white">
                      {phase.title}
                    </h3>
                    <p className="mt-2 text-[13.5px] leading-[1.7] text-primary-foreground/75">
                      {phase.detail}
                    </p>
                  </div>
                ))}
              </div>
              {bhkId === '1bhk' && (
                <button
                  type="button"
                  onClick={() => onNavigate('contact')}
                  className="mt-8 inline-flex h-12 items-center gap-2 rounded-full bg-white px-6 text-[13px] font-semibold text-primary transition-colors hover:bg-white/90"
                >
                  <span>Book Your Free Site Visit &amp; Measurement</span>
                  <ArrowRight className="h-4 w-4" />
                </button>
              )}
              {bhkId === '3bhk' && (
                <div className="mt-10 flex flex-col gap-5 rounded-[18px] border border-primary-foreground/15 bg-deep/55 p-6 md:flex-row md:items-center md:justify-between md:p-8">
                  <div>
                    <h3 className="font-display text-[22px] font-semibold text-white md:text-[26px]">
                      Ready to Plan Your 3BHK Interior in Jaipur?
                    </h3>
                    <p className="mt-2 max-w-[600px] text-[14.5px] leading-[1.7] text-primary-foreground/80">
                      Tell us about your home, design preferences and budget. Let&apos;s plan an interior that works for your everyday life.
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => onNavigate('contact')}
                    className="inline-flex h-12 shrink-0 items-center justify-center gap-2 rounded-full bg-primary px-7 text-[13.5px] font-semibold text-primary-foreground transition-colors hover:bg-deep"
                  >
                    <span>Discuss Your 3BHK Project</span>
                    <ArrowRight className="h-4 w-4" />
                  </button>
                </div>
              )}
            </div>
          </div>
        </section>

        {/* 6. Tier-Matched Social Proof + Specific FAQs */}
        <section className="bg-secondary">
          <div className="mx-auto max-w-[1240px] px-5 py-16 md:px-8 md:py-24 lg:px-0">
            {bhkId !== '3bhk' && (
              <div className={page.proofQuote ? "grid gap-10 lg:grid-cols-[0.92fr_1.08fr] lg:gap-14" : "grid gap-10"}>
              {/* Client Proof Card */}
              {page.proofQuote && <Reveal>
                <div className="flex h-full flex-col justify-between rounded-[20px] bg-white p-7 md:p-9">
                  <div>
                    <p className="eyebrow text-primary/70">Client outcome</p>
                    <p className="mt-3 inline-block rounded-full bg-secondary px-3.5 py-1 text-[11.5px] font-semibold text-primary">
                      {page.proofQuote.result}
                    </p>
                    <blockquote className="mt-6 font-display text-[20px] font-normal leading-[1.5] text-foreground md:text-[22px]">
                      “{page.proofQuote.quote}”
                    </blockquote>
                  </div>

                  <div className="mt-8 flex items-center gap-3.5 border-t border-primary/10 pt-5">
                    <SiteImage
                      src={page.proofQuote.image}
                      alt={page.proofQuote.imageAlt}
                      variant="avatar"
                      imgClassName="object-top"
                      className="h-11 w-11 shrink-0 overflow-hidden rounded-full"
                    />
                    <div>
                      <p className="text-[13.5px] font-semibold text-foreground">
                        {page.proofQuote.author}
                      </p>
                      <p className="text-[12px] text-muted-foreground">
                        {page.proofQuote.role}
                      </p>
                    </div>
                  </div>
                </div>
              </Reveal>}

              {/* Tier-Specific FAQs */}
              <div>
                <p className="eyebrow text-primary/70">
                  {page.shortName} Questions
                </p>
                <h2 className="mt-3 font-display text-[28px] font-semibold leading-tight text-foreground md:text-[34px]">
                  {bhkId === '1bhk' ? 'Before You Book Your Call.' : 'Before you book your call.'}
                </h2>

                <div className="mt-6 divide-y divide-primary/15 rounded-[20px] bg-white px-6 md:px-8">
                  {page.faqs.map((faq) => {
                    const isOpen = openFaq === faq.q;
                    return (
                      <div key={faq.q}>
                        <h3>
                          <button
                            type="button"
                            aria-expanded={isOpen}
                            onClick={() =>
                              setOpenFaq((prev) =>
                                prev === faq.q ? null : faq.q,
                              )
                            }
                            className="flex w-full items-center justify-between gap-4 py-5 text-left font-display text-[17px] font-medium text-foreground md:text-[18.5px]"
                          >
                            <span>{faq.q}</span>
                            <Plus
                              className={`h-4 w-4 shrink-0 text-primary transition-transform duration-300 ${
                                isOpen ? 'rotate-45' : ''
                              }`}
                            />
                          </button>
                        </h3>
                        {isOpen && (
                          <p className="pb-5 text-[13.5px] leading-[1.75] text-muted-foreground">
                            {faq.a}
                          </p>
                        )}
                      </div>
                    );
                  })}
                </div>
                {bhkId === '1bhk' && (
                  <button
                    type="button"
                    onClick={() => onNavigate('contact')}
                    className="mt-6 inline-flex h-12 items-center gap-2 rounded-full bg-primary px-6 text-[13px] font-semibold text-primary-foreground"
                  >
                    <span>Book Your Call</span>
                    <ArrowRight className="h-4 w-4" />
                  </button>
                )}
              </div>
              </div>
            )}

            {/* Other Spaces Switcher */}
            <div className={bhkId === '3bhk' ? '' : 'mt-14 border-t border-primary/15 pt-10'}>
              <div className="flex flex-wrap items-center justify-between gap-4">
                <p className="eyebrow text-primary/70">
                  Compare other configurations &amp; rooms
                </p>
                <button
                  type="button"
                  onClick={() => onNavigate('portfolio')}
                  className="text-[13px] font-medium text-primary transition-colors hover:text-deep"
                >
                  View completed portfolio →
                </button>
              </div>
              <div className="mt-5 flex flex-wrap gap-2.5">
                {FOOTER_SERVICE_LINKS.map((link) => {
                  const active = link.page === bhkId;
                  return (
                    <button
                      key={link.page}
                      type="button"
                      onClick={() => onNavigate(link.page)}
                      className={`rounded-full px-5 py-2.5 text-[13px] font-medium transition-colors ${
                        active
                          ? 'bg-primary text-primary-foreground'
                          : 'bg-white text-foreground hover:bg-primary hover:text-primary-foreground'
                      }`}
                    >
                      {link.label}
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
        </section>

        {bhkId === '1bhk' && <BhkWrittenGuide onNavigate={onNavigate} />}
        {bhkId === '2bhk' && <BhkTwoWrittenGuide onNavigate={onNavigate} />}
        {bhkId === '3bhk' && <BhkThreeWrittenGuide onNavigate={onNavigate} />}
        {bhkId === '4bhk' && <BhkFourWrittenGuide onNavigate={onNavigate} />}
      </main>

      {/* Mobile Sticky Bottom CRO Bar */}
      <div className="fixed inset-x-0 bottom-0 z-40 flex items-center justify-between border-t border-primary/15 bg-white/95 px-4 py-3 backdrop-blur-md md:hidden">
        <div>
          <p className="text-[12px] font-semibold text-foreground">
            {page.shortName} Interiors
          </p>
          <p className="text-[11px] text-muted-foreground">
            {bhkId === '4bhk' ? page.metrics[1]?.value : `${page.metrics[1]?.value} · Free review`}
          </p>
        </div>
        <button
          type="button"
          onClick={() => onNavigate('contact')}
          className="inline-flex h-[40px] items-center gap-1.5 rounded-full bg-primary px-5 text-[12.5px] font-medium text-primary-foreground"
        >
          <span>Get Quote</span>
          <ArrowRight className="h-3.5 w-3.5" />
        </button>
      </div>
    </div>
  );
}
