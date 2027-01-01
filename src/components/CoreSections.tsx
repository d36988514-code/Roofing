import {
  Award,
  Building2,
  CheckCircle2,
  CloudRain,
  Home,
  ShieldCheck,
  Wrench,
} from 'lucide-react';
import { IMAGES, SERVICES, ServiceItem } from '../data/roofingData';
import { ActionButton, CountUp, Eyebrow, SafeImage, ScrollReveal } from './Primitives';

interface AboutSectionProps {
  onOpenContact: (service?: string) => void;
}

export function AboutSection({ onOpenContact }: AboutSectionProps) {
  return (
    <section id="about" className="w-full bg-[#FAFAFA] py-20 sm:py-28 lg:py-[140px]">
      <div className="max-w-[1240px] mx-auto px-5 sm:px-8 grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
        {/* Left: architectural photo + 2 dark translucent stat blocks */}
        <ScrollReveal className="lg:col-span-6">
          <div className="relative w-full aspect-[4/3] bg-[#0D0D0D] overflow-hidden rounded-none">
            <SafeImage
              src={IMAGES.about}
              alt="Modern dark slate roofline with crisp black steel fascia and architectural skylight"
              className="w-full h-full object-cover"
            />
            <div
              aria-hidden="true"
              className="absolute inset-0 bg-gradient-to-t from-[#0D0D0D]/75 via-transparent to-transparent"
            />

            {/* Two translucent stat blocks overlaid on photo */}
            <div className="absolute bottom-4 left-4 right-4 sm:bottom-6 sm:left-6 sm:right-6 grid grid-cols-2 gap-3 sm:gap-4">
              <div className="bg-[#0D0D0D]/82 backdrop-blur-md border border-white/15 rounded-none p-4 sm:p-5 text-white">
                <div className="text-[36px] sm:text-[46px] font-semibold tracking-[-0.04em] leading-none mb-2">
                  <CountUp target={15} />
                  <span className="text-[#2BD47D]">+</span>
                </div>
                <p className="text-[13px] sm:text-[14px] leading-[1.35] text-[#D9D9D9]">
                  Years of field
                  <br />
                  roofing experience
                </p>
              </div>

              <div className="bg-[#0D0D0D]/82 backdrop-blur-md border border-white/15 rounded-none p-4 sm:p-5 text-white">
                <div className="text-[36px] sm:text-[46px] font-semibold tracking-[-0.04em] leading-none mb-2">
                  <CountUp target={900} />
                  <span className="text-[#2BD47D]">+</span>
                </div>
                <p className="text-[13px] sm:text-[14px] leading-[1.35] text-[#D9D9D9]">
                  Roofs repaired
                  <br />
                  &amp; fully replaced
                </p>
              </div>
            </div>
          </div>
        </ScrollReveal>

        {/* Right: Eyebrow, 40px heading, paragraph, black CTA */}
        <ScrollReveal delay={1} className="lg:col-span-6 lg:pl-4">
          <div className="mb-5">
            <Eyebrow label="About" />
          </div>
          <h2 className="text-[32px] sm:text-[40px] font-semibold tracking-[-0.03em] leading-[1.12] text-[#0D0D0D] mb-6 [text-wrap:balance]">
            Roofing craft built on
            <br />
            precision, not shortcuts.
          </h2>
          <p className="text-[16px] leading-[1.68] text-[#4D4D4D] max-w-[520px] mb-9">
            Since 2011, Crestline has protected family homes, multi-unit townhomes, and regional
            warehouses with transparent scopes, dedicated W-2 installation leads, and zero
            high-pressure sales scripts. We strip to bare decking, photograph every flashing
            detail, and leave every driveway magnet-swept.
          </p>
          <ActionButton
            label="About us"
            variant="black"
            onClick={() => onOpenContact('About / Company Consultation')}
          />
        </ScrollReveal>
      </div>
    </section>
  );
}

interface ServicesSectionProps {
  onSelectService: (service: ServiceItem) => void;
  onOpenContact: (service?: string) => void;
}

const SERVICE_ICONS = {
  storm: CloudRain,
  repair: Wrench,
  replace: Home,
  commercial: Building2,
};

export function ServicesSection({ onSelectService, onOpenContact }: ServicesSectionProps) {
  return (
    <section id="services" className="w-full bg-[#EDEDED] py-20 sm:py-28 lg:py-[140px]">
      <div className="max-w-[1240px] mx-auto px-5 sm:px-8">
        {/* Split header */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end mb-14">
          <ScrollReveal className="lg:col-span-7">
            <div className="mb-5">
              <Eyebrow label="Services" />
            </div>
            <h2 className="text-[32px] sm:text-[40px] font-semibold tracking-[-0.03em] leading-[1.12] text-[#0D0D0D] [text-wrap:balance]">
              Complete roofing systems
              <br />
              for homes and industry.
            </h2>
          </ScrollReveal>

          <ScrollReveal delay={1} className="lg:col-span-5 lg:pl-6 flex flex-col items-start gap-6">
            <p className="text-[16px] leading-[1.6] text-[#4D4D4D]">
              Whether containing an active storm leak or re-roofing a commercial distribution
              center, every scope comes backed by photo documentation and ironclad warranties.
            </p>
            <ActionButton
              label="All services"
              variant="black"
              onClick={() => onOpenContact('General Roofing Estimate')}
            />
          </ScrollReveal>
        </div>

        {/* 2x2 grid of horizontal-split black cards */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {SERVICES.map((service, idx) => {
            const Icon = SERVICE_ICONS[service.iconKey];
            return (
              <ScrollReveal key={service.id} delay={((idx % 2) + 1) as 1 | 2}>
                <button
                  type="button"
                  onClick={() => onSelectService(service)}
                  className="group w-full h-full text-left bg-[#0D0D0D] rounded-none overflow-hidden grid grid-cols-1 sm:grid-cols-12 cursor-pointer focus-visible:outline-2 focus-visible:outline-[#2BD47D] focus-visible:outline-offset-2 border border-[#0D0D0D]"
                >
                  {/* Left half image */}
                  <div className="sm:col-span-5 relative h-56 sm:h-auto min-h-[240px] overflow-hidden bg-[#1A1A1A]">
                    <SafeImage
                      src={service.image}
                      alt={service.imageAlt}
                      className="w-full h-full object-cover transition-transform duration-600 ease-out group-hover:scale-105"
                    />
                    <div
                      aria-hidden="true"
                      className="absolute bottom-3 left-3 w-10 h-10 bg-[#0D0D0D]/72 backdrop-blur-md border border-white/15 flex items-center justify-center text-[#2BD47D]"
                    >
                      <Icon className="w-4 h-4" />
                    </div>
                  </div>

                  {/* Right half content */}
                  <div className="sm:col-span-7 p-6 sm:p-7 flex flex-col justify-between">
                    <div>
                      <h3 className="text-[20px] font-semibold tracking-[-0.02em] text-white mb-3 group-hover:text-[#2BD47D] transition-colors">
                        {service.title}
                      </h3>
                      <p className="text-[15px] leading-[1.55] text-[#D9D9D9] line-clamp-3 mb-6">
                        {service.description}
                      </p>
                    </div>

                    <div className="pt-4 border-t border-white/10 flex items-center justify-between">
                      <span className="font-mono text-[12px] uppercase tracking-[0.08em] text-[#2BD47D]">
                        {service.category}
                      </span>
                      <span className="font-mono text-[11px] uppercase tracking-[0.06em] text-white/50 group-hover:text-white transition-colors">
                        Details →
                      </span>
                    </div>
                  </div>
                </button>
              </ScrollReveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}

interface WhyUsSectionProps {
  onOpenContact: (service?: string) => void;
}

export function WhyUsSection({ onOpenContact }: WhyUsSectionProps) {
  return (
    <section id="why-us" className="w-full bg-[#FAFAFA] py-20 sm:py-28 lg:py-[140px]">
      <div className="max-w-[1240px] mx-auto px-5 sm:px-8">
        {/* Centered header */}
        <ScrollReveal className="text-center max-w-2xl mx-auto mb-14">
          <div className="mb-5 flex justify-center">
            <Eyebrow label="Why Us" />
          </div>
          <h2 className="text-[32px] sm:text-[40px] font-semibold tracking-[-0.03em] leading-[1.12] text-[#0D0D0D] [text-wrap:balance]">
            Engineered accountability
            <br />
            on every single slope.
          </h2>
        </ScrollReveal>

        {/* 4-tile asymmetric bento grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
          {/* Tile 1: Tall-ish green diagonal gradient tile */}
          <ScrollReveal className="lg:col-span-5">
            <div
              className="relative h-full min-h-[380px] rounded-none overflow-hidden p-8 flex flex-col justify-between text-white"
              style={{
                background: 'linear-gradient(135deg, #082B19 0%, #115532 34%, #2BD47D 78%, #34F491 100%)',
              }}
            >
              {/* Floating warranty certificate graphic angled in top-right corner */}
              <div
                aria-hidden="true"
                className="hidden sm:block absolute -top-4 -right-6 w-48 bg-[#0D0D0D]/90 border border-white/25 p-4 rotate-6 text-white shadow-2xl"
              >
                <div className="flex items-center justify-between mb-3 pb-2 border-b border-white/15">
                  <span className="font-mono text-[9px] uppercase tracking-[0.12em] text-[#2BD47D]">
                    Certificate
                  </span>
                  <ShieldCheck className="w-3.5 h-3.5 text-[#2BD47D]" />
                </div>
                <div className="text-[11px] font-semibold mb-1">Workmanship Shield</div>
                <div className="space-y-1.5 mb-3">
                  <div className="h-1.5 w-full bg-white/20" />
                  <div className="h-1.5 w-4/5 bg-white/15" />
                </div>
                <div className="flex items-center justify-between text-[9px] font-mono text-white/60 uppercase">
                  <span>10-Year Term</span>
                  <span className="text-[#34F491]">Transferable</span>
                </div>
              </div>

              <div className="relative z-10 text-[96px] sm:text-[116px] font-semibold tracking-[-0.06em] leading-none text-white">
                10y
              </div>

              <div className="relative z-10 pt-8">
                <h3 className="text-[24px] font-semibold tracking-[-0.02em] text-white mb-2">
                  Workmanship Warranty
                </h3>
                <p className="text-[15px] leading-[1.55] text-white/90 max-w-sm">
                  Every full residential replacement carries a written, transferable 10-year
                  installation guarantee against leaks and flashing failures.
                </p>
              </div>
            </div>
          </ScrollReveal>

          {/* Tile 2: Black tile with photo left + 3 green bullets + CTA right */}
          <ScrollReveal delay={1} className="lg:col-span-7">
            <div className="h-full min-h-[380px] bg-[#0D0D0D] rounded-none overflow-hidden grid grid-cols-1 sm:grid-cols-12">
              <div className="sm:col-span-5 relative h-60 sm:h-auto overflow-hidden">
                <SafeImage
                  src={IMAGES.repair}
                  alt="Craftsman detailing flashing and ridge shingles on residential roof"
                  className="w-full h-full object-cover object-center"
                />
              </div>

              <div className="sm:col-span-7 p-7 sm:p-9 flex flex-col justify-between text-white">
                <div>
                  <p className="font-mono text-[12px] uppercase tracking-[0.08em] text-[#2BD47D] mb-4">
                    Verified Credentials
                  </p>
                  <h3 className="text-[24px] sm:text-[26px] font-semibold tracking-[-0.02em] leading-tight mb-6">
                    Built by certified crews you can trust overhead.
                  </h3>
                  <ul className="space-y-4 mb-8">
                    {[
                      'Fully licensed, bonded & $2M insured',
                      '15+ years across storm & structural roofing',
                      '900+ residential & commercial roofs delivered',
                    ].map((bullet) => (
                      <li key={bullet} className="flex items-start gap-3 text-[15px] text-[#D9D9D9]">
                        <CheckCircle2 className="w-5 h-5 text-[#2BD47D] shrink-0 mt-0.5" />
                        <span>{bullet}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div>
                  <ActionButton
                    label="Get in touch"
                    variant="green"
                    onClick={() => onOpenContact('Free Roof Inspection')}
                  />
                </div>
              </div>
            </div>
          </ScrollReveal>

          {/* Tile 3: Black tile with huge 98% and green striped gradient from right */}
          <ScrollReveal delay={1} className="lg:col-span-7">
            <div className="relative h-full min-h-[260px] bg-[#0D0D0D] rounded-none overflow-hidden p-8 sm:p-10 flex flex-col justify-between text-white">
              <div aria-hidden="true" className="absolute inset-y-0 right-0 w-3/4 striped-green-glow pointer-events-none" />

              <div className="relative z-10 text-[76px] sm:text-[96px] font-semibold tracking-[-0.05em] leading-none tabular-nums">
                98<span className="text-[#2BD47D]">%</span>
              </div>

              <div className="relative z-10 pt-6 max-w-md">
                <h3 className="text-[22px] font-semibold tracking-[-0.02em] mb-2">
                  On-Schedule Completion Rate
                </h3>
                <p className="text-[15px] leading-[1.55] text-[#D9D9D9]">
                  Clear weather staging, pre-ordered decking, and full daily cleanup mean your
                  project finishes inside the promised build window.
                </p>
              </div>
            </div>
          </ScrollReveal>

          {/* Tile 4: Black tile with circular certification badge emblem */}
          <ScrollReveal delay={2} className="lg:col-span-5">
            <div className="h-full min-h-[260px] bg-[#0D0D0D] rounded-none p-8 sm:p-10 flex flex-col justify-between text-white">
              <div className="flex items-center gap-5">
                <div className="w-20 h-20 rounded-full border-2 border-[#2BD47D] bg-[#115532]/30 flex flex-col items-center justify-center shrink-0 relative">
                  <div className="w-16 h-16 rounded-full border border-dashed border-[#2BD47D]/60 flex items-center justify-center">
                    <Award className="w-7 h-7 text-[#2BD47D]" />
                  </div>
                </div>
                <div className="font-mono text-[11px] uppercase tracking-[0.08em] text-[#D9D9D9] leading-relaxed">
                  Master Certified
                  <br />
                  <span className="text-[#2BD47D]">Roofing Contractor</span>
                </div>
              </div>

              <div className="pt-8">
                <h3 className="text-[22px] font-semibold tracking-[-0.02em] mb-2">
                  Factory-Audited Quality
                </h3>
                <p className="text-[15px] leading-[1.55] text-[#D9D9D9]">
                  Authorized to install premium extended-warranty architectural shingles, steel
                  standing seam, and welded TPO membranes.
                </p>
              </div>
            </div>
          </ScrollReveal>
        </div>
      </div>
    </section>
  );
}
