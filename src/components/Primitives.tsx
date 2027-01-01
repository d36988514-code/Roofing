import { ReactNode, useEffect, useRef, useState } from 'react';
import { ArrowUpRight } from 'lucide-react';

interface ActionButtonProps {
  label: string;
  variant?: 'green' | 'black';
  onClick?: () => void;
  href?: string;
  className?: string;
  type?: 'button' | 'submit';
  fullWidth?: boolean;
}

/**
 * Signature sharp-cornered (0px radius) CTA button with attached inverse square arrow tile.
 * On hover, the body and icon tile swap colors cleanly.
 */
export function ActionButton({
  label,
  variant = 'green',
  onClick,
  href,
  className = '',
  type = 'button',
  fullWidth = false,
}: ActionButtonProps) {
  const isGreen = variant === 'green';

  const bodyColors = isGreen
    ? 'bg-[#2BD47D] text-[#0D0D0D] group-hover:bg-[#0D0D0D] group-hover:text-white'
    : 'bg-[#0D0D0D] text-white group-hover:bg-[#2BD47D] group-hover:text-[#0D0D0D]';

  const tileColors = isGreen
    ? 'bg-[#0D0D0D] text-[#2BD47D] group-hover:bg-[#2BD47D] group-hover:text-[#0D0D0D]'
    : 'bg-[#2BD47D] text-[#0D0D0D] group-hover:bg-[#0D0D0D] group-hover:text-white';

  const borderClasses = isGreen
    ? 'border border-[#0D0D0D]/15 group-hover:border-[#2BD47D]/60'
    : 'border border-[#0D0D0D]';

  const content = (
    <>
      <span
        className={`flex items-center px-5 h-11 text-[14px] font-semibold tracking-[-0.01em] whitespace-nowrap transition-colors duration-200 ${bodyColors} ${
          fullWidth ? 'flex-1 justify-center' : ''
        }`}
      >
        {label}
      </span>
      <span
        aria-hidden="true"
        className={`flex items-center justify-center w-11 h-11 shrink-0 transition-colors duration-200 ${tileColors}`}
      >
        <ArrowUpRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
      </span>
    </>
  );

  const sharedClasses = `group inline-flex items-stretch rounded-none overflow-hidden cursor-pointer select-none focus-visible:outline-2 focus-visible:outline-[#2BD47D] focus-visible:outline-offset-2 transition-colors duration-200 ${borderClasses} ${
    fullWidth ? 'w-full' : ''
  } ${className}`;

  if (href) {
    return (
      <a href={href} onClick={onClick} className={sharedClasses}>
        {content}
      </a>
    );
  }

  return (
    <button type={type} onClick={onClick} className={sharedClasses}>
      {content}
    </button>
  );
}

interface EyebrowProps {
  label: string;
  tone?: 'light' | 'dark';
}

export function Eyebrow({ label, tone = 'light' }: EyebrowProps) {
  const styles =
    tone === 'dark'
      ? 'bg-white/10 text-white border border-white/15'
      : 'bg-[#EDEDED] text-[#0D0D0D] border border-black/8';
  const bullet = tone === 'dark' ? 'bg-[#2BD47D]' : 'bg-[#0D0D0D]';

  return (
    <span
      className={`inline-flex items-center gap-2 px-3 py-1.5 rounded-[10px] font-mono text-[12px] uppercase tracking-[0.08em] leading-none whitespace-nowrap ${styles}`}
    >
      <span className={`w-1.5 h-1.5 shrink-0 ${bullet}`} aria-hidden="true" />
      {label}
    </span>
  );
}

interface ScrollRevealProps {
  children: ReactNode;
  className?: string;
  delay?: 0 | 1 | 2 | 3 | 4;
}

export function ScrollReveal({ children, className = '', delay = 0 }: ScrollRevealProps) {
  const ref = useRef<HTMLDivElement | null>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const node = ref.current;
    if (!node) return;

    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) {
      setVisible(true);
      return;
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          observer.unobserve(node);
        }
      },
      { threshold: 0.12, rootMargin: '0px 0px -40px 0px' }
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  const delayClass = delay > 0 ? `reveal-delay-${delay}` : '';

  return (
    <div ref={ref} className={`reveal ${delayClass} ${visible ? 'is-visible' : ''} ${className}`}>
      {children}
    </div>
  );
}

interface CountUpProps {
  target: number;
  suffix?: string;
  durationMs?: number;
}

export function CountUp({ target, suffix = '', durationMs = 1400 }: CountUpProps) {
  const ref = useRef<HTMLSpanElement | null>(null);
  const [value, setValue] = useState(0);
  const hasStarted = useRef(false);

  useEffect(() => {
    const node = ref.current;
    if (!node) return;

    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) {
      setValue(target);
      return;
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !hasStarted.current) {
          hasStarted.current = true;
          const start = performance.now();

          const tick = (now: number) => {
            const elapsed = now - start;
            const progress = Math.min(elapsed / durationMs, 1);
            // Smooth ease-out cubic
            const eased = 1 - Math.pow(1 - progress, 3);
            setValue(Math.round(eased * target));
            if (progress < 1) {
              requestAnimationFrame(tick);
            }
          };

          requestAnimationFrame(tick);
          observer.unobserve(node);
        }
      },
      { threshold: 0.35 }
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, [target, durationMs]);

  return (
    <span ref={ref} className="tabular-nums">
      {value}
      {suffix}
    </span>
  );
}

interface SafeImageProps {
  src: string;
  alt: string;
  className?: string;
  loading?: 'eager' | 'lazy';
}

export function SafeImage({ src, alt, className = '', loading = 'lazy' }: SafeImageProps) {
  const [failed, setFailed] = useState(false);

  if (failed) {
    return (
      <div
        role="img"
        aria-label={alt}
        className={`flex items-center justify-center bg-gradient-to-br from-[#0D0D0D] via-[#1C1C1C] to-[#115532] text-white/40 font-mono text-[12px] uppercase tracking-[0.08em] ${className}`}
      >
        Crestline Architecture
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      loading={loading}
      referrerPolicy="no-referrer"
      onError={() => setFailed(true)}
      className={className}
    />
  );
}
