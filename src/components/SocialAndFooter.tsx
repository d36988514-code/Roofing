import { useState } from 'react';
import {
  ArrowRight,
  Check,
  Facebook,
  Instagram,
  Linkedin,
  Mail,
  MapPin,
  Phone,
  Plus,
  Star,
  X,
} from 'lucide-react';
import {
  BLOG_POSTS,
  BlogPost,
  FAQS,
  TESTIMONIALS_ROW_1,
  TESTIMONIALS_ROW_2,
  TestimonialItem,
} from '../data/roofingData';
import { ActionButton, Eyebrow, SafeImage, ScrollReveal } from './Primitives';

function ReviewCard({ item }: { item: TestimonialItem }) {
  return (
    <article className="w-[340px] sm:w-[400px] shrink-0 bg-[#0D0D0D] text-white rounded-none p-6 sm:p-7 border border-white/10 mx-2.5 flex flex-col justify-between">
      <div className="flex items-start justify-between gap-4 mb-5">
        <div className="flex items-center gap-3">
          <div
            aria-hidden="true"
            className="w-10 h-10 rounded-full flex items-center justify-center font-mono text-[12px] text-white shrink-0 border border-white/15"
            style={{ backgroundColor: item.avatarBg }}
          >
            {item.initials}
          </div>
          <div>
            <div className="text-[15px] font-semibold text-white leading-tight">{item.name}</div>
            <div className="font-mono text-[11px] uppercase tracking-[0.06em] text-[#2BD47D] mt-0.5">
              {item.role} · {item.location}
            </div>
          </div>
        </div>

        <div className="flex items-center gap-0.5 shrink-0" aria-label={`${item.rating} out of 5 stars`}>
          {Array.from({ length: item.rating }).map((_, i) => (
            <Star key={i} className="w-3.5 h-3.5 fill-[#2BD47D] text-[#2BD47D]" />
          ))}
        </div>
      </div>

      <p className="text-[15px] leading-[1.58] text-[#D9D9D9] line-clamp-3">“{item.quote}”</p>
    </article>
  );
}

export function ReviewsSection() {
  const row1 = [...TESTIMONIALS_ROW_1, ...TESTIMONIALS_ROW_1, ...TESTIMONIALS_ROW_1];
  const row2 = [...TESTIMONIALS_ROW_2, ...TESTIMONIALS_ROW_2, ...TESTIMONIALS_ROW_2];

  return (
    <section
      id="reviews"
      aria-label="Client reviews"
      className="w-full bg-[#EDEDED] py-20 sm:py-28 lg:py-[140px] overflow-hidden"
    >
      <div className="max-w-[1240px] mx-auto px-5 sm:px-8 mb-14 text-center">
        <ScrollReveal>
          <div className="mb-5 flex justify-center">
            <Eyebrow label="Reviews" />
          </div>
          <h2 className="text-[32px] sm:text-[40px] font-semibold tracking-[-0.03em] leading-[1.12] text-[#0D0D0D] [text-wrap:balance]">
            Trusted by homeowners
            <br />
            and property managers.
          </h2>
        </ScrollReveal>
      </div>

      {/* Tilted dual opposite-scrolling marquee rows bleeding off both edges */}
      <div className="w-[108%] -ml-[4%] -rotate-[3deg] py-4 space-y-5 marquee-container">
        <div className="marquee-track-left">
          {row1.map((item, idx) => (
            <ReviewCard key={`r1-${item.id}-${idx}`} item={item} />
          ))}
        </div>
        <div className="marquee-track-right">
          {row2.map((item, idx) => (
            <ReviewCard key={`r2-${item.id}-${idx}`} item={item} />
          ))}
        </div>
      </div>
    </section>
  );
}

interface BlogSectionProps {
  onSelectPost: (post: BlogPost) => void;
}

export function BlogSection({ onSelectPost }: BlogSectionProps) {
  const [featured, ...secondary] = BLOG_POSTS;

  return (
    <section id="blog" className="w-full bg-[#FAFAFA] py-20 sm:py-28 lg:py-[140px]">
      <div className="max-w-[1240px] mx-auto px-5 sm:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end mb-14">
          <ScrollReveal className="lg:col-span-7">
            <div className="mb-5">
              <Eyebrow label="Blog" />
            </div>
            <h2 className="text-[32px] sm:text-[40px] font-semibold tracking-[-0.03em] leading-[1.12] text-[#0D0D0D] [text-wrap:balance]">
              Field notes, guides &amp;
              <br />
              maintenance insights.
            </h2>
          </ScrollReveal>

          <ScrollReveal delay={1} className="lg:col-span-5 lg:pl-6 flex flex-col items-start gap-6">
            <p className="text-[16px] leading-[1.6] text-[#4D4D4D]">
              Straightforward technical breakdowns from our estimators to help you make informed
              decisions about repairs, claims, and roof lifecycles.
            </p>
            <ActionButton
              label="View all posts"
              variant="black"
              onClick={() => onSelectPost(featured)}
            />
          </ScrollReveal>
        </div>

        {/* Asymmetric 3-card layout: 1 large featured left + 2 stacked right */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
          {/* Featured card */}
          <ScrollReveal className="lg:col-span-7">
            <button
              type="button"
              onClick={() => onSelectPost(featured)}
              className="group w-full h-full text-left bg-[#FAFAFA] border border-black/12 rounded-none flex flex-col cursor-pointer hover:border-[#0D0D0D] transition-colors"
            >
              <div className="w-full h-72 sm:h-[380px] overflow-hidden bg-[#EDEDED]">
                <SafeImage
                  src={featured.image}
                  alt={featured.imageAlt}
                  className={`w-full h-full object-cover transition-transform duration-600 ease-out group-hover:scale-105 ${
                    featured.objectPosition || 'object-center'
                  }`}
                />
              </div>

              <div className="p-6 sm:p-8 flex-1 flex flex-col justify-between">
                <div>
                  <span className="inline-block px-2.5 py-1 rounded-[10px] bg-[#EDEDED] font-mono text-[11px] uppercase tracking-[0.06em] text-[#0D0D0D] mb-4">
                    {featured.date}
                  </span>
                  <h3 className="text-[22px] sm:text-[26px] font-semibold tracking-[-0.02em] leading-[1.22] text-[#0D0D0D] mb-3 group-hover:text-[#115532] transition-colors">
                    {featured.title}
                  </h3>
                  <p className="text-[15px] leading-[1.6] text-[#4D4D4D] mb-6">
                    {featured.excerpt}
                  </p>
                </div>

                <span className="inline-flex items-center gap-2 text-[14px] font-semibold text-[#0D0D0D]">
                  Read more
                  <ArrowRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-1.5" />
                </span>
              </div>
            </button>
          </ScrollReveal>

          {/* 2 stacked smaller cards on right */}
          <div className="lg:col-span-5 flex flex-col gap-6">
            {secondary.map((post, idx) => (
              <ScrollReveal key={post.id} delay={(idx + 1) as 1 | 2} className="flex-1">
                <button
                  type="button"
                  onClick={() => onSelectPost(post)}
                  className="group w-full h-full text-left bg-[#FAFAFA] border border-black/12 rounded-none flex flex-col cursor-pointer hover:border-[#0D0D0D] transition-colors"
                >
                  <div className="w-full h-44 overflow-hidden bg-[#EDEDED]">
                    <SafeImage
                      src={post.image}
                      alt={post.imageAlt}
                      className={`w-full h-full object-cover transition-transform duration-600 ease-out group-hover:scale-105 ${
                        post.objectPosition || 'object-center'
                      }`}
                    />
                  </div>
                  <div className="p-6 flex-1 flex flex-col justify-between">
                    <div>
                      <span className="inline-block px-2.5 py-1 rounded-[10px] bg-[#EDEDED] font-mono text-[11px] uppercase tracking-[0.06em] text-[#0D0D0D] mb-3">
                        {post.date}
                      </span>
                      <h3 className="text-[20px] font-semibold tracking-[-0.02em] leading-[1.28] text-[#0D0D0D] mb-4 group-hover:text-[#115532] transition-colors">
                        {post.title}
                      </h3>
                    </div>

                    <span className="inline-flex items-center gap-2 text-[14px] font-semibold text-[#0D0D0D]">
                      Read more
                      <ArrowRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-1.5" />
                    </span>
                  </div>
                </button>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

export function FaqSection() {
  const [openId, setOpenId] = useState<string>(FAQS[0].id);

  return (
    <section id="faq" className="w-full bg-[#EDEDED] py-20 sm:py-28 lg:py-[140px]">
      <div className="max-w-[920px] mx-auto px-5 sm:px-8">
        <ScrollReveal className="text-center mb-14">
          <div className="mb-5 flex justify-center">
            <Eyebrow label="FAQ" />
          </div>
          <h2 className="text-[32px] sm:text-[40px] font-semibold tracking-[-0.03em] leading-[1.12] text-[#0D0D0D]">
            Common questions
          </h2>
        </ScrollReveal>

        <div className="space-y-3">
          {FAQS.map((faq) => {
            const isOpen = openId === faq.id;
            return (
              <div key={faq.id} className="bg-[#0D0D0D] rounded-none border border-[#0D0D0D]">
                <button
                  type="button"
                  onClick={() => setOpenId(isOpen ? '' : faq.id)}
                  aria-expanded={isOpen}
                  aria-controls={`faq-panel-${faq.id}`}
                  className="w-full px-6 sm:px-8 py-6 flex items-center justify-between gap-6 text-left cursor-pointer focus-visible:outline-2 focus-visible:outline-[#2BD47D] focus-visible:outline-offset-[-2px]"
                >
                  <span className="text-[18px] sm:text-[20px] font-semibold tracking-[-0.01em] text-white">
                    {faq.question}
                  </span>
                  <span
                    aria-hidden="true"
                    className="w-8 h-8 shrink-0 flex items-center justify-center text-[#2BD47D]"
                  >
                    {isOpen ? (
                      <X className="w-5 h-5 stroke-[1.75]" />
                    ) : (
                      <Plus className="w-5 h-5 stroke-[1.75]" />
                    )}
                  </span>
                </button>

                <div
                  id={`faq-panel-${faq.id}`}
                  data-open={isOpen ? 'true' : 'false'}
                  className="accordion-panel"
                >
                  <div className="accordion-inner">
                    <p className="px-6 sm:px-8 pb-7 pt-1 text-[15px] sm:text-[16px] leading-[1.65] text-[#D9D9D9] max-w-[740px]">
                      {faq.answer}
                    </p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

interface FooterProps {
  onOpenContact: (service?: string) => void;
}

export function Footer({ onOpenContact }: FooterProps) {
  const [copiedField, setCopiedField] = useState<'phone' | 'email' | null>(null);

  const handleCopy = (value: string, field: 'phone' | 'email') => {
    navigator.clipboard?.writeText(value).catch(() => {});
    setCopiedField(field);
    setTimeout(() => setCopiedField(null), 2000);
  };

  return (
    <footer id="contact" className="w-full bg-[#0D0D0D] text-white pt-20 sm:pt-24 pb-10">
      <div className="max-w-[1240px] mx-auto px-5 sm:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-10 pb-16">
          {/* Left: oversized wordmark with green outlined © circle */}
          <div className="lg:col-span-5">
            <a
              href="#top"
              className="inline-flex items-baseline leading-none mb-5 group"
              aria-label="Crestline Roofing home"
            >
              <span className="text-[54px] sm:text-[76px] lg:text-[92px] font-semibold tracking-[-0.05em] text-white">
                crestline
              </span>
              <span
                aria-hidden="true"
                className="ml-1 inline-flex items-center justify-center w-[40px] h-[40px] sm:w-[56px] sm:h-[56px] rounded-full border-[3px] border-[#2BD47D] text-[#2BD47D] font-mono text-[22px] sm:text-[32px] leading-none -translate-y-1 sm:-translate-y-2 transition-transform duration-300 group-hover:rotate-12"
              >
                c
              </span>
            </a>

            <p className="text-[15px] sm:text-[16px] leading-[1.6] text-[#D9D9D9] max-w-sm mb-7">
              Architectural residential roofs, storm claims restoration, and welded flat commercial
              systems built to last decades.
            </p>

            {/* Social chips */}
            <div className="flex flex-wrap gap-2.5 mb-8">
              {[
                { label: 'Instagram', icon: Instagram, href: '#contact' },
                { label: 'LinkedIn', icon: Linkedin, href: '#contact' },
                { label: 'Facebook', icon: Facebook, href: '#contact' },
              ].map(({ label, icon: Icon, href }) => (
                <a
                  key={label}
                  href={href}
                  onClick={(e) => {
                    e.preventDefault();
                    onOpenContact(`Connect via ${label}`);
                  }}
                  className="inline-flex items-center gap-2 px-3.5 py-2 rounded-[10px] bg-[#262626] border border-white/10 text-[13px] font-medium text-white hover:border-[#2BD47D] hover:text-[#2BD47D] transition-colors"
                >
                  <Icon className="w-3.5 h-3.5" />
                  {label}
                </a>
              ))}
            </div>

            <ActionButton
              label="Get in touch"
              variant="green"
              onClick={() => onOpenContact('Free Roof Inspection')}
            />
          </div>

          {/* Middle: Our Contact with 3 dark chips */}
          <div className="lg:col-span-4">
            <h3 className="font-mono text-[12px] uppercase tracking-[0.08em] text-[#2BD47D] mb-5">
              Our Contact
            </h3>
            <div className="flex flex-col gap-3">
              <div className="flex items-center gap-3 px-4 py-3.5 rounded-[10px] bg-[#262626] border border-white/10 text-[14px] text-[#D9D9D9]">
                <MapPin className="w-4 h-4 text-[#2BD47D] shrink-0" />
                <span>418 Industrial Way, Portland, OR</span>
              </div>

              <button
                type="button"
                onClick={() => handleCopy('(503) 555-0194', 'phone')}
                className="flex items-center justify-between gap-3 px-4 py-3.5 rounded-[10px] bg-[#262626] border border-white/10 text-[14px] text-[#D9D9D9] hover:border-[#2BD47D] transition-colors cursor-pointer text-left"
              >
                <span className="flex items-center gap-3">
                  <Phone className="w-4 h-4 text-[#2BD47D] shrink-0" />
                  <span className="tabular-nums">(503) 555-0194</span>
                </span>
                {copiedField === 'phone' && (
                  <span className="inline-flex items-center gap-1 font-mono text-[10px] uppercase text-[#2BD47D]">
                    <Check className="w-3 h-3" /> Copied
                  </span>
                )}
              </button>

              <button
                type="button"
                onClick={() => handleCopy('estimates@crestlineroof.com', 'email')}
                className="flex items-center justify-between gap-3 px-4 py-3.5 rounded-[10px] bg-[#262626] border border-white/10 text-[14px] text-[#D9D9D9] hover:border-[#2BD47D] transition-colors cursor-pointer text-left"
              >
                <span className="flex items-center gap-3 truncate">
                  <Mail className="w-4 h-4 text-[#2BD47D] shrink-0" />
                  <span className="truncate">estimates@crestlineroof.com</span>
                </span>
                {copiedField === 'email' && (
                  <span className="inline-flex items-center gap-1 font-mono text-[10px] uppercase text-[#2BD47D] shrink-0">
                    <Check className="w-3 h-3" /> Copied
                  </span>
                )}
              </button>
            </div>
          </div>

          {/* Right: Pages in two sub-columns */}
          <div className="lg:col-span-3">
            <h3 className="font-mono text-[12px] uppercase tracking-[0.08em] text-[#2BD47D] mb-5">
              Pages
            </h3>
            <div className="grid grid-cols-2 gap-x-6 gap-y-3.5 text-[15px] text-[#D9D9D9]">
              <a href="#top" className="hover:text-[#2BD47D] transition-colors">
                Home
              </a>
              <a href="#reviews" className="hover:text-[#2BD47D] transition-colors">
                Reviews
              </a>
              <a href="#about" className="hover:text-[#2BD47D] transition-colors">
                About
              </a>
              <a href="#blog" className="hover:text-[#2BD47D] transition-colors">
                Blog
              </a>
              <a href="#services" className="hover:text-[#2BD47D] transition-colors">
                Services
              </a>
              <a href="#faq" className="hover:text-[#2BD47D] transition-colors">
                FAQ
              </a>
              <a href="#why-us" className="hover:text-[#2BD47D] transition-colors">
                Why Us
              </a>
              <button
                type="button"
                onClick={() => onOpenContact('Free Roof Inspection')}
                className="text-left hover:text-[#2BD47D] transition-colors cursor-pointer"
              >
                Inspection
              </button>
            </div>
          </div>
        </div>

        {/* Bottom hairline divider + bar */}
        <div className="pt-8 border-t border-white/10 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 text-[13px] text-white/50 font-mono">
          <span>© {new Date().getFullYear()} Crestline Roofing LLC. Licensed &amp; Insured.</span>
          <span>CCB #214892 · Structural Exterior Specialists</span>
        </div>
      </div>
    </footer>
  );
}
