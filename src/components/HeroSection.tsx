import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ArrowDownRight, MessageSquare } from 'lucide-react';
import { STUDIO_METRICS } from '../data/studioData';
import { MagneticButton } from './MagneticButton';

interface HeroSectionProps {
  onViewWork: () => void;
  onOpenConcierge: () => void;
}

const HEADLINE_LINES = [
  'Crafting Digital',
  'Flagships for',
  'Ambitious Brands.',
];

export function HeroSection({ onViewWork, onOpenConcierge }: HeroSectionProps) {
  const sectionRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;

    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        '.hero-line-inner',
        { yPercent: 105, opacity: 0 },
        {
          yPercent: 0,
          opacity: 1,
          duration: 0.95,
          stagger: 0.11,
          ease: 'power4.out',
          clearProps: 'transform,opacity',
        },
      );

      gsap.fromTo(
        '.hero-fade-in',
        { y: 22, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.8,
          stagger: 0.08,
          delay: 0.25,
          ease: 'power3.out',
          clearProps: 'transform,opacity',
        },
      );
    }, el);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="top"
      ref={sectionRef}
      className="vanguard-hero-mesh relative overflow-hidden border-b border-black/[0.08] dark:border-[#fafaf9]/[0.08]"
    >
      <div
        className="vanguard-grid-lines pointer-events-none absolute inset-0"
        aria-hidden="true"
      />

      <div className="relative mx-auto flex min-h-[calc(100vh-4rem)] max-w-[1380px] flex-col justify-between px-5 pt-10 pb-10 sm:px-8 sm:pt-14 lg:pt-16 lg:pb-12">
        <div className="w-full">
          {/* Studio status line — clean editorial mono metadata */}
          <div className="hero-fade-in mb-6 flex items-center gap-2.5 text-[11px] font-mono tracking-[0.06em] text-[#57534e] whitespace-nowrap sm:text-xs sm:tracking-[0.08em] dark:text-[#b8b4ad]">
            <span className="h-px w-6 shrink-0 bg-[#9e7425] sm:w-8 dark:bg-[#e5c07b]" aria-hidden="true" />
            <span className="font-medium text-[#0b0b0e] dark:text-[#e5c07b]">
              Accepting Q1 Projects
            </span>
            <span aria-hidden="true">·</span>
            <span>London / Tokyo</span>
          </div>

          {/* Oversized split-line editorial headline */}
          <h1 className="font-display text-[clamp(2rem,7.8vw,4.75rem)] leading-[1.02] font-bold tracking-[-0.03em] text-[#0b0b0e] sm:text-[clamp(2.5rem,5vw,4.85rem)] dark:text-[#fafaf9]">
            {HEADLINE_LINES.map((line, idx) => (
              <span key={line} className="block overflow-hidden pb-1">
                <span
                  className={`hero-line-inner block ${
                    idx === 2
                      ? 'text-[#9e7425] dark:text-[#e5c07b]'
                      : ''
                  }`}
                >
                  {line}
                </span>
              </span>
            ))}
          </h1>

          {/* Editorial value proposition & dual magnetic CTAs */}
          <div className="hero-fade-in mt-8 flex flex-col items-start justify-between gap-7 lg:mt-10 lg:flex-row lg:items-end">
            <p className="max-w-xl text-[15px] leading-relaxed text-[#44403c] sm:text-base lg:text-lg dark:text-[#b8b4ad]">
              Vanguard Studio is a digital architecture practice partnering with
              founders and design-led institutions to ship brand systems,
              high-craft web platforms, and bespoke AI concierges in 2–4 weeks.
            </p>

            <div className="flex flex-wrap items-center gap-3.5 sm:flex-nowrap shrink-0">
              <MagneticButton
                onClick={onViewWork}
                className="h-12 gap-2.5 rounded-full bg-[#0b0b0e] px-6 text-sm font-semibold text-[#fafaf9] transition-colors hover:bg-[#1f1d24] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#e5c07b] sm:px-7 dark:bg-[#e5c07b] dark:text-[#070709] dark:hover:bg-[#efd092]"
              >
                <span>View Selected Work</span>
                <ArrowDownRight className="h-4 w-4" aria-hidden="true" />
              </MagneticButton>

              <MagneticButton
                onClick={onOpenConcierge}
                className="h-12 gap-2.5 rounded-full border border-black/[0.18] bg-white/60 px-6 text-sm font-semibold text-[#0b0b0e] backdrop-blur-md transition-colors hover:border-[#6d28d9] hover:text-[#6d28d9] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#8b5cf6] sm:px-7 dark:border-[#fafaf9]/[0.18] dark:bg-[#111116]/70 dark:text-[#fafaf9] dark:hover:border-[#8b5cf6] dark:hover:text-[#c4b5fd]"
              >
                <MessageSquare className="h-4 w-4" aria-hidden="true" />
                <span>Ask AI Concierge</span>
              </MagneticButton>
            </div>
          </div>
        </div>

        {/* Full-width studio proof strip below hero split */}
        <div className="hero-fade-in mt-12 grid grid-cols-2 gap-6 border-t border-black/[0.08] pt-7 sm:grid-cols-4 lg:mt-14 dark:border-[#fafaf9]/[0.09]">
          {STUDIO_METRICS.map((item) => (
            <div key={item.label} className="space-y-1">
              <p className="font-mono text-2xl font-medium tracking-tight text-[#0b0b0e] tabular-nums sm:text-[1.75rem] dark:text-[#fafaf9]">
                {item.value}
              </p>
              <p className="text-sm font-medium text-[#292524] dark:text-[#d6d3ce]">
                {item.label}
              </p>
              <p className="font-mono text-xs text-[#57534e] dark:text-[#8c8882]">
                {item.detail}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
