import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowUpRight, Check } from 'lucide-react';
import { RETAINER_TIERS, type RetainerTier } from '../data/studioData';
import { MagneticButton } from './MagneticButton';

gsap.registerPlugin(ScrollTrigger);

interface RetainersSectionProps {
  onSelectRetainer: (tier: RetainerTier) => void;
  onAskConcierge: (prompt: string) => void;
}

export function RetainersSection({
  onSelectRetainer,
  onAskConcierge,
}: RetainersSectionProps) {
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
        '.retainer-card',
        { y: 32, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.8,
          stagger: 0.11,
          ease: 'power3.out',
          clearProps: 'transform,opacity',
          scrollTrigger: {
            trigger: '.retainers-grid',
            start: 'top 84%',
            once: true,
          },
        },
      );
    }, el);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="retainers"
      ref={sectionRef}
      className="scroll-mt-16 border-b border-black/[0.08] py-20 sm:py-28 lg:py-32 dark:border-[#fafaf9]/[0.08]"
    >
      <div className="mx-auto max-w-[1380px] px-5 sm:px-8">
        <div className="mb-12 flex flex-col justify-between gap-6 md:mb-16 md:flex-row md:items-end">
          <div className="max-w-2xl">
            <p className="mb-3 font-mono text-xs tracking-[0.08em] text-[#9e7425] dark:text-[#e5c07b]">
              03 · Transparent Studio Retainers
            </p>
            <h2 className="font-display text-3xl leading-[1.06] font-bold tracking-tight text-[#0b0b0e] sm:text-5xl dark:text-[#fafaf9]">
              Fixed-scope clarity, engineered without agency bloat.
            </h2>
          </div>

          <p className="max-w-md text-sm leading-relaxed text-[#57534e] sm:text-base dark:text-[#a8a29e]">
            Every engagement is led directly by our senior principals in London and Tokyo. No surprise overages, no handoffs to junior teams.
          </p>
        </div>

        <div className="retainers-grid grid grid-cols-1 gap-6 lg:grid-cols-3 lg:gap-8">
          {RETAINER_TIERS.map((tier, index) => (
            <article
              key={tier.id}
              className={`retainer-card relative flex flex-col justify-between border p-7 sm:p-9 ${
                tier.highlighted
                  ? 'border-[#9e7425]/70 bg-white dark:border-[#e5c07b]/60 dark:bg-[#131219]'
                  : 'border-black/[0.1] bg-white/75 dark:border-[#fafaf9]/[0.1] dark:bg-[#0e0e13]/85'
              }`}
            >
              {tier.highlighted && (
                <div
                  className="pointer-events-none absolute inset-x-0 top-0 h-0.5 bg-gradient-to-r from-[#e5c07b] via-[#8b5cf6] to-[#e5c07b]"
                  aria-hidden="true"
                />
              )}

              <div>
                <div className="mb-6 flex items-center justify-between gap-3 font-mono text-xs">
                  <span className="text-[#57534e] tabular-nums dark:text-[#a8a29e]">
                    Tier 0{index + 1} <span aria-hidden="true">·</span> {tier.cadence}
                  </span>
                  {tier.highlightLabel && (
                    <span className="font-medium text-[#9e7425] dark:text-[#e5c07b]">
                      {tier.highlightLabel}
                    </span>
                  )}
                </div>

                <h3 className="font-display text-2xl font-bold tracking-tight text-[#0b0b0e] dark:text-[#fafaf9]">
                  {tier.name}
                </h3>

                <div className="mt-4 flex items-baseline gap-3">
                  <span className="font-mono text-4xl font-medium tracking-tight text-[#0b0b0e] tabular-nums dark:text-[#fafaf9]">
                    {tier.price}
                  </span>
                  <span className="font-mono text-xs text-[#57534e] dark:text-[#a8a29e]">
                    / {tier.cadence}
                  </span>
                </div>

                <p className="mt-5 text-sm leading-relaxed text-[#44403c] dark:text-[#b8b4ad]">
                  {tier.summary}
                </p>

                <p className="mt-4 border-y border-black/[0.07] py-3 text-xs text-[#57534e] dark:border-[#fafaf9]/[0.08] dark:text-[#9c9891]">
                  <span className="font-medium text-[#1c1917] dark:text-[#e7e5e4]">
                    Ideal for:{' '}
                  </span>
                  {tier.idealFor}
                </p>

                <ul className="mt-6 space-y-3">
                  {tier.inclusions.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-3 text-sm text-[#1c1917] dark:text-[#e7e5e4]"
                    >
                      <Check
                        className="mt-0.5 h-4 w-4 shrink-0 text-[#9e7425] dark:text-[#e5c07b]"
                        aria-hidden="true"
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-9 space-y-3 pt-4">
                <MagneticButton
                  onClick={() => onSelectRetainer(tier)}
                  strength={0.18}
                  className={`h-12 w-full gap-2 rounded-full px-6 text-sm font-semibold transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#e5c07b] ${
                    tier.highlighted
                      ? 'bg-[#0b0b0e] text-[#fafaf9] hover:bg-[#222028] dark:bg-[#e5c07b] dark:text-[#070709] dark:hover:bg-[#efd092]'
                      : 'border border-black/[0.18] text-[#0b0b0e] hover:border-[#0b0b0e] hover:bg-[#0b0b0e] hover:text-[#fafaf9] dark:border-[#fafaf9]/[0.18] dark:text-[#fafaf9] dark:hover:border-[#e5c07b] dark:hover:text-[#e5c07b]'
                  }`}
                >
                  <span>{tier.ctaLabel}</span>
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </MagneticButton>

                <button
                  type="button"
                  onClick={() =>
                    onAskConcierge(
                      `Compare the ${tier.name} (${tier.price} · ${tier.cadence}) package with your other Vanguard Studio tiers for my brand.`,
                    )
                  }
                  className="block w-full py-1.5 text-center text-xs font-medium text-[#57534e] transition-colors hover:text-[#6d28d9] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#8b5cf6] dark:text-[#a8a29e] dark:hover:text-[#c4b5fd]"
                >
                  Ask Concierge if {tier.name} fits
                </button>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
