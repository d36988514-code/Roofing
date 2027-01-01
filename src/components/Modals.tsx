import { FormEvent, useEffect, useState } from 'react';
import { CheckCircle2, Clock, ShieldCheck, X } from 'lucide-react';
import { BlogPost, ServiceItem } from '../data/roofingData';
import { ActionButton, SafeImage } from './Primitives';

interface ContactModalProps {
  open: boolean;
  initialService?: string;
  onClose: () => void;
}

export function ContactModal({ open, initialService = 'Free Roof Inspection', onClose }: ContactModalProps) {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [service, setService] = useState(initialService);
  const [notes, setNotes] = useState('');
  const [error, setError] = useState('');
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    setService(initialService);
  }, [initialService]);

  useEffect(() => {
    if (!open) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKey);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', handleKey);
    };
  }, [open, onClose]);

  if (!open) return null;

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !email.trim()) {
      setError('Please enter your full name and email address.');
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      setError('Please enter a valid email address.');
      return;
    }
    setError('');
    setSubmitted(true);
  };

  const resetAndClose = () => {
    setSubmitted(false);
    setError('');
    setName('');
    setEmail('');
    setPhone('');
    setNotes('');
    onClose();
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#0D0D0D]/80 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-labelledby="contact-modal-title"
      onClick={resetAndClose}
    >
      <div
        className="w-full max-w-xl bg-[#0D0D0D] text-white border border-white/15 rounded-none p-7 sm:p-9 relative max-h-[90vh] overflow-y-auto"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={resetAndClose}
          aria-label="Close modal"
          className="absolute top-5 right-5 w-10 h-10 flex items-center justify-center bg-[#262626] text-white hover:bg-[#2BD47D] hover:text-[#0D0D0D] transition-colors cursor-pointer"
        >
          <X className="w-4 h-4" />
        </button>

        {submitted ? (
          <div className="py-8 text-center">
            <div className="w-12 h-12 mx-auto mb-5 bg-[#2BD47D]/15 border border-[#2BD47D]/40 flex items-center justify-center text-[#2BD47D]">
              <CheckCircle2 className="w-6 h-6" />
            </div>
            <p className="font-mono text-[12px] uppercase tracking-[0.08em] text-[#2BD47D] mb-2">
              Request received
            </p>
            <h3 id="contact-modal-title" className="text-[28px] font-semibold tracking-[-0.02em] mb-3">
              Inspection scheduled for review
            </h3>
            <p className="text-[15px] text-[#D9D9D9] max-w-md mx-auto mb-8 leading-relaxed">
              Thanks, {name}. A licensed Crestline estimator will contact you at {email} within one business day regarding {service.toLowerCase()}.
            </p>
            <ActionButton label="Return to site" variant="green" onClick={resetAndClose} />
          </div>
        ) : (
          <>
            <p className="font-mono text-[12px] uppercase tracking-[0.08em] text-[#2BD47D] mb-2">
              Free Roof Assessment
            </p>
            <h3 id="contact-modal-title" className="text-[28px] sm:text-[32px] font-semibold tracking-[-0.02em] leading-tight mb-2 pr-10">
              Schedule your inspection
            </h3>
            <p className="text-[15px] text-[#D9D9D9] mb-6 leading-relaxed">
              Tell us about your property and roofline. You will receive a written photo report with transparent pricing options.
            </p>

            <form onSubmit={handleSubmit} className="space-y-4" noValidate>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label htmlFor="lead-name" className="block font-mono text-[11px] uppercase tracking-[0.08em] text-[#D9D9D9] mb-1.5">
                    Full Name *
                  </label>
                  <input
                    id="lead-name"
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Jordan Alvarez"
                    className="w-full h-11 px-3.5 bg-[#1A1A1A] border border-white/15 rounded-none text-white text-[15px] placeholder:text-white/35 focus:border-[#2BD47D] focus:outline-none"
                  />
                </div>
                <div>
                  <label htmlFor="lead-phone" className="block font-mono text-[11px] uppercase tracking-[0.08em] text-[#D9D9D9] mb-1.5">
                    Phone Number
                  </label>
                  <input
                    id="lead-phone"
                    type="tel"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="(503) 555-0194"
                    className="w-full h-11 px-3.5 bg-[#1A1A1A] border border-white/15 rounded-none text-white text-[15px] placeholder:text-white/35 focus:border-[#2BD47D] focus:outline-none"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label htmlFor="lead-email" className="block font-mono text-[11px] uppercase tracking-[0.08em] text-[#D9D9D9] mb-1.5">
                    Email Address *
                  </label>
                  <input
                    id="lead-email"
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="you@domain.com"
                    className="w-full h-11 px-3.5 bg-[#1A1A1A] border border-white/15 rounded-none text-white text-[15px] placeholder:text-white/35 focus:border-[#2BD47D] focus:outline-none"
                  />
                </div>
                <div>
                  <label htmlFor="lead-service" className="block font-mono text-[11px] uppercase tracking-[0.08em] text-[#D9D9D9] mb-1.5">
                    Service Needed
                  </label>
                  <select
                    id="lead-service"
                    value={service}
                    onChange={(e) => setService(e.target.value)}
                    className="w-full h-11 px-3.5 bg-[#1A1A1A] border border-white/15 rounded-none text-white text-[15px] focus:border-[#2BD47D] focus:outline-none"
                  >
                    <option value="Free Roof Inspection">Free Roof Inspection</option>
                    <option value="Storm Damage & Insurance">Storm Damage & Insurance</option>
                    <option value="Roof Repair">Roof Repair</option>
                    <option value="Roof Replacement">Roof Replacement</option>
                    <option value="Flat & Commercial Roofing">Flat & Commercial Roofing</option>
                  </select>
                </div>
              </div>

              <div>
                <label htmlFor="lead-notes" className="block font-mono text-[11px] uppercase tracking-[0.08em] text-[#D9D9D9] mb-1.5">
                  Project Details
                </label>
                <textarea
                  id="lead-notes"
                  rows={3}
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  placeholder="Share roof age, leak location, or recent storm date..."
                  className="w-full p-3.5 bg-[#1A1A1A] border border-white/15 rounded-none text-white text-[15px] placeholder:text-white/35 focus:border-[#2BD47D] focus:outline-none resize-none"
                />
              </div>

              {error && (
                <p role="alert" className="text-[13px] font-medium text-[#34F491] bg-[#115532]/50 border border-[#2BD47D]/40 px-3.5 py-2.5">
                  {error}
                </p>
              )}

              <div className="pt-2 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
                <p className="font-mono text-[11px] uppercase tracking-[0.06em] text-white/55">
                  Response within 24 hours
                </p>
                <ActionButton type="submit" label="Request inspection" variant="green" />
              </div>
            </form>
          </>
        )}
      </div>
    </div>
  );
}

interface ServiceModalProps {
  service: ServiceItem | null;
  onClose: () => void;
  onBook: (serviceTitle: string) => void;
}

export function ServiceModal({ service, onClose, onBook }: ServiceModalProps) {
  useEffect(() => {
    if (!service) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKey);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', handleKey);
    };
  }, [service, onClose]);

  if (!service) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#0D0D0D]/80 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-labelledby="service-modal-title"
      onClick={onClose}
    >
      <div
        className="w-full max-w-3xl bg-[#0D0D0D] text-white border border-white/15 rounded-none overflow-hidden max-h-[90vh] overflow-y-auto relative"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="Close service details"
          className="absolute top-4 right-4 z-10 w-10 h-10 flex items-center justify-center bg-[#0D0D0D]/85 text-white border border-white/20 hover:bg-[#2BD47D] hover:text-[#0D0D0D] transition-colors cursor-pointer"
        >
          <X className="w-4 h-4" />
        </button>

        <div className="grid grid-cols-1 md:grid-cols-12">
          <div className="md:col-span-5 h-60 md:h-auto relative">
            <SafeImage
              src={service.image}
              alt={service.imageAlt}
              className="w-full h-full object-cover"
            />
          </div>

          <div className="md:col-span-7 p-7 sm:p-9">
            <p className="font-mono text-[12px] uppercase tracking-[0.08em] text-[#2BD47D] mb-2">
              {service.category}
            </p>
            <h3 id="service-modal-title" className="text-[26px] sm:text-[30px] font-semibold tracking-[-0.02em] leading-tight mb-4">
              {service.title}
            </h3>
            <p className="text-[15px] text-[#D9D9D9] leading-relaxed mb-6">
              {service.details.overview}
            </p>

            <h4 className="font-mono text-[11px] uppercase tracking-[0.08em] text-white/60 mb-3">
              Scope Included
            </h4>
            <ul className="space-y-2.5 mb-6">
              {service.details.deliverables.map((item) => (
                <li key={item} className="flex items-start gap-2.5 text-[14px] text-[#D9D9D9]">
                  <CheckCircle2 className="w-4 h-4 text-[#2BD47D] shrink-0 mt-0.5" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-5 border-t border-white/10 mb-7">
              <div className="flex items-start gap-2.5">
                <Clock className="w-4 h-4 text-[#2BD47D] shrink-0 mt-0.5" />
                <div>
                  <div className="font-mono text-[11px] uppercase tracking-[0.08em] text-white/60 mb-0.5">
                    Typical Timeline
                  </div>
                  <p className="text-[13px] text-[#D9D9D9]">{service.details.timeline}</p>
                </div>
              </div>
              <div className="flex items-start gap-2.5">
                <ShieldCheck className="w-4 h-4 text-[#2BD47D] shrink-0 mt-0.5" />
                <div>
                  <div className="font-mono text-[11px] uppercase tracking-[0.08em] text-white/60 mb-0.5">
                    Coverage
                  </div>
                  <p className="text-[13px] text-[#D9D9D9]">{service.details.warranty}</p>
                </div>
              </div>
            </div>

            <ActionButton
              label="Book free estimate"
              variant="green"
              onClick={() => {
                onClose();
                onBook(service.title);
              }}
            />
          </div>
        </div>
      </div>
    </div>
  );
}

interface BlogModalProps {
  post: BlogPost | null;
  onClose: () => void;
  onBook: () => void;
}

export function BlogModal({ post, onClose, onBook }: BlogModalProps) {
  useEffect(() => {
    if (!post) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKey);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', handleKey);
    };
  }, [post, onClose]);

  if (!post) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#0D0D0D]/80 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-labelledby="blog-modal-title"
      onClick={onClose}
    >
      <div
        className="w-full max-w-2xl bg-[#FAFAFA] text-[#0D0D0D] border border-black/15 rounded-none overflow-hidden max-h-[90vh] overflow-y-auto relative"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="Close article"
          className="absolute top-4 right-4 z-10 w-10 h-10 flex items-center justify-center bg-[#0D0D0D] text-white hover:bg-[#2BD47D] hover:text-[#0D0D0D] transition-colors cursor-pointer"
        >
          <X className="w-4 h-4" />
        </button>

        <div className="h-64 w-full bg-[#EDEDED]">
          <SafeImage
            src={post.image}
            alt={post.imageAlt}
            className={`w-full h-full object-cover ${post.objectPosition || 'object-center'}`}
          />
        </div>

        <article className="p-7 sm:p-10">
          <div className="flex items-center gap-3 mb-4">
            <span className="inline-block px-2.5 py-1 rounded-[10px] bg-[#EDEDED] font-mono text-[11px] uppercase tracking-[0.06em] text-[#0D0D0D]">
              {post.date}
            </span>
            <span className="font-mono text-[11px] uppercase tracking-[0.06em] text-[#4D4D4D]">
              {post.category} · {post.readTime}
            </span>
          </div>

          <h3 id="blog-modal-title" className="text-[26px] sm:text-[32px] font-semibold tracking-[-0.025em] leading-[1.18] mb-5">
            {post.title}
          </h3>

          <div className="space-y-4 text-[16px] leading-[1.68] text-[#2A2A2A] mb-8">
            {post.paragraphs.map((p, idx) => (
              <p key={idx}>{p}</p>
            ))}
          </div>

          <div className="pt-6 border-t border-black/10 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
            <span className="text-[14px] text-[#4D4D4D]">Have questions about your own roofline?</span>
            <ActionButton
              label="Schedule inspection"
              variant="black"
              onClick={() => {
                onClose();
                onBook();
              }}
            />
          </div>
        </article>
      </div>
    </div>
  );
}
