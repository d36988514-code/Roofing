import { useState } from 'react';
import { CloudLightning, Menu, ShieldCheck, Star, X } from 'lucide-react';
import { CLIENT_LOGOS, IMAGES } from '../data/roofingData';
import { ActionButton, SafeImage } from './Primitives';

interface NavbarProps {
  onOpenContact: (service?: string) => void;
}

const NAV_LINKS = [
  { label: 'About', href: '#about' },
  { label: 'Services', href: '#services' },
  { label: 'Blog', href: '#blog' },
  { label: 'Contact', href: '#contact' },
];

export function Navbar({ onOpenContact }: NavbarProps) {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 w-full bg-[#FAFAFA]/95 backdrop-blur-md border-b border-black/10">
      <div className="max-w-[1240px] mx-auto px-5 sm:px-8 h-[72px] flex items-center justify-between gap-8">
        {/* Zone 1: lowercase wordmark with stylized © glyph */}
        <a
          href="#top"
          className="text-[22px] font-semibold tracking-[-0.04em] text-[#0D0D0D] whitespace-nowrap shrink-0 inline-flex items-baseline leading-none"
        >
          <span>crestline</span>
          <span
            aria-hidden="true"
            className="ml-0.5 inline-flex items-center justify-center w-[18px] h-[18px] rounded-full border-[1.75px] border-[#0D0D0D] text-[10px] font-mono font-normal leading-none -translate-y-[1px]"
          >
            c
          </span>
        </a>

        {/* Zone 2: Center navigation links (visible >= 900px) */}
        <nav aria-label="Primary" className="hidden min-[900px]:flex items-center gap-8">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-[15px] font-medium text-[#4D4D4D] hover:text-[#0D0D0D] transition-colors whitespace-nowrap shrink-0"
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Zone 3: Primary CTA button (visible >= 900px) */}
        <div className="hidden min-[900px]:flex items-center shrink-0">
          <ActionButton
            label="Get in touch"
            variant="green"
            onClick={() => onOpenContact('Free Roof Inspection')}
          />
        </div>

        {/* Mobile hamburger (< 900px) */}
        <button
          type="button"
          onClick={() => setMenuOpen((prev) => !prev)}
          aria-expanded={menuOpen}
          aria-controls="mobile-nav-panel"
          aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
          className="min-[900px]:hidden w-11 h-11 flex items-center justify-center bg-[#0D0D0D] text-white cursor-pointer"
        >
          {menuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
        </button>
      </div>

      {/* Slide-down mobile panel (< 900px) */}
      <div
        id="mobile-nav-panel"
        className={`min-[900px]:hidden overflow-hidden transition-all duration-300 ease-out bg-[#FAFAFA] border-b border-black/10 ${
          menuOpen ? 'max-h-[420px] opacity-100' : 'max-h-0 opacity-0 border-b-0'
        }`}
      >
        <div className="px-5 py-6 space-y-5">
          <nav aria-label="Mobile" className="flex flex-col divide-y divide-black/10">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMenuOpen(false)}
                className="py-3.5 text-[17px] font-medium text-[#0D0D0D] hover:text-[#115532] transition-colors"
              >
                {link.label}
              </a>
            ))}
          </nav>
          <ActionButton
            label="Get in touch"
            variant="green"
            fullWidth
            onClick={() => {
              setMenuOpen(false);
              onOpenContact('Free Roof Inspection');
            }}
          />
        </div>
      </div>
    </header>
  );
}

interface HeroProps {
  onOpenContact: (service?: string) => void;
}

const HERO_FEATURES = [
  {
    icon: CloudLightning,
    title: 'Storm Damage Response',
    body: '24-hour emergency tarping, forensic photo reports, and direct insurance coordination.',
  },
  {
    icon: ShieldCheck,
    title: 'Licensed & Insured',
    body: 'Full general liability, workers’ compensation, and municipal code-compliant installs.',
  },
  {
    icon: Star,
    title: '5-Star Rated Service',
    body: 'Verified homeowner and commercial reviews across 900+ completed roof assemblies.',
  },
];

export function HeroSection({ onOpenContact }: HeroProps) {
  return (
    <section
      id="top"
      aria-label="Hero"
      className="relative w-full min-h-[88vh] flex flex-col justify-between bg-[#0D0D0D] overflow-hidden"
    >
      {/* Full-bleed background photograph */}
      <div className="absolute inset-0">
        <SafeImage
          src={IMAGES.hero}
          alt="Two professional roofers in safety harnesses working on a steep charcoal standing-seam metal roof against a clear blue sky"
          loading="eager"
          className="w-full h-full object-cover object-[72%_center]"
        />
        {/* Measured left-fading dark scrim for crisp text legibility */}
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-r from-[#0D0D0D]/90 via-[#0D0D0D]/62 to-[#0D0D0D]/28"
        />
        <div
          aria-hidden="true"
          className="absolute inset-x-0 bottom-0 h-44 bg-gradient-to-t from-[#0D0D0D]/90 via-[#0D0D0D]/40 to-transparent"
        />
      </div>

      {/* Main Hero Grid */}
      <div className="relative z-10 max-w-[1240px] w-full mx-auto px-5 sm:px-8 pt-16 pb-12 sm:pt-24 sm:pb-16 flex-1 flex items-center">
        <div className="w-full grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-end">
          {/* Left column: badge, 72px H1, supporting copy, CTA */}
          <div className="lg:col-span-7 text-white">
            <span className="inline-flex items-center gap-2.5 px-3.5 py-1.5 rounded-[10px] bg-[#0D0D0D]/70 backdrop-blur-sm border border-white/15 font-mono text-[12px] uppercase tracking-[0.08em] text-[#D9D9D9] mb-6">
              <span className="w-2 h-2 rounded-full bg-[#2BD47D]" aria-hidden="true" />
              Free roof inspections
            </span>

            <h1 className="text-[42px] sm:text-[58px] lg:text-[72px] font-medium leading-[1.05] tracking-[-0.04em] text-white mb-6 [text-wrap:balance]">
              Built to weather
              <br />
              every storm that
              <br />
              tests your roof.
            </h1>

            <p className="text-[16px] sm:text-[17px] leading-[1.6] font-medium text-[#D9D9D9] max-w-[520px] mb-9">
              Engineered residential replacements, rapid storm restoration, and flat commercial
              membrane systems installed by dedicated crews who treat every structure as permanent.
            </p>

            <ActionButton
              label="Book free inspection"
              variant="green"
              onClick={() => onOpenContact('Free Roof Inspection')}
            />
          </div>

          {/* Right column: 3 stacked frosted-glass cards */}
          <div className="lg:col-span-5 flex flex-col gap-3.5 w-full lg:max-w-[400px] lg:ml-auto">
            {HERO_FEATURES.map((item) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.title}
                  className="bg-[rgba(13,13,13,0.45)] backdrop-blur-md border border-white/10 rounded-none p-5 text-white flex items-start gap-4 transition-colors duration-200 hover:bg-[rgba(13,13,13,0.62)] hover:border-white/20"
                >
                  <div className="w-9 h-9 shrink-0 bg-[#2BD47D]/15 border border-[#2BD47D]/30 flex items-center justify-center text-[#2BD47D]">
                    <Icon className="w-4 h-4" />
                  </div>
                  <div>
                    <h2 className="text-[16px] font-semibold tracking-[-0.01em] text-white mb-1">
                      {item.title}
                    </h2>
                    <p className="text-[14px] leading-[1.48] text-[#D9D9D9]">
                      {item.body}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {/* Bottom edge infinite client logo marquee */}
      <div
        aria-label="Trusted property partners"
        className="relative z-10 w-full border-t border-white/10 bg-[#0D0D0D]/40 backdrop-blur-sm py-5 overflow-hidden marquee-container"
      >
        <div className="marquee-track-logos items-center">
          {[...CLIENT_LOGOS, ...CLIENT_LOGOS].map((logo, idx) => (
            <span
              key={`${logo}-${idx}`}
              className="mx-10 font-mono text-[13px] tracking-[0.16em] text-white/30 uppercase whitespace-nowrap select-none"
            >
              {logo}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
