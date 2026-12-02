import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowUpRight } from 'lucide-react';
import { CASE_STUDIES, type CaseStudy } from '../data/studioData';
import { CaseStudyArtwork } from './CaseStudyArtwork';

gsap.registerPlugin(ScrollTrigger);

interface SelectedWorkSectionProps {
  onSelectStudy: (study: CaseStudy) => void;
}

export function SelectedWorkSection({ onSelectStudy }: SelectedWorkSectionProps) {
  const sectionRef = useRef<HTMLElement | null>(null);
  const [hoveredId, setHoveredId] = useState<string | null>(null);

  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;

    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    const ctx = gsap.context(() => {
      // Strictly monotonic reveal (once: true) — never disappears when scrolling up or down
      gsap.fromTo(
        '.work-heading-reveal',
        { y: 28, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.8,
          ease: 'power3.out',
          clearProps: 'transform,opacity',
          scrollTrigger: {
            trigger: el,
            start: 'top 84%',
            once: true,
          },
        },
      );

      gsap.fromTo(
        '.work-card-item',
        { y: 36, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.85,
          stagger: 0.12,
          ease: 'power3.out',
          clearProps: 'transform,opacity',
          scrollTrigger: {
            trigger: '.work-cards-grid',
            start: 'top 85%',
            once: true,
          },
        },
      );
    }, el);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="work"
      ref={sectionRef}
      className="scroll-mt-16 border-b border-black/[0.08] py-20 sm:py-28 lg:py-32 dark:border-[#fafaf9]/[0.08]"
    >
      <div className="mx-auto max-w-[1380px] px-5 sm:px-8">
        <div className="work-heading-reveal mb-12 flex flex-col justify-between gap-6 md:mb-16 md:flex-row md:items-end">
          <div className="max-w-2xl">
            <p className="mb-3 font-mono text-xs tracking-[0.08em] text-[#9e7425] dark:text-[#e5c07b]">
              01 · Selected Work
            </p>
            <h2 className="font-display text-3xl leading-[1.06] font-bold tracking-tight text-[#0b0b0e] sm:text-5xl dark:text-[#fafaf9]">
              Flagships engineered for measurable authority.
            </h2>
          </div>
          <p className="max-w-md text-sm leading-relaxed text-[#57534e] sm:text-base dark:text-[#a8a29e]">
            Four recent architecture, mobility, luxury, and institutional engagements. Select any monograph to inspect deliverables and outcomes.
          </p>
        </div>

        <div className="work-cards-grid grid grid-cols-1 gap-8 md:grid-cols-2 lg:gap-10">
          {CASE_STUDIES.map((study, index) => {
            const isHovered = hoveredId === study.id;
            return (
              <article
                key={study.id}
                className={`work-card-item group flex flex-col border border-black/[0.09] bg-white/80 transition-colors duration-300 hover:border-[#9e7425]/60 dark:border-[#fafaf9]/[0.09] dark:bg-[#101015]/85 dark:hover:border-[#e5c07b]/50 ${
                  index % 2 === 1 ? 'md:mt-10' : ''
                }`}
              >
                <button
                  type="button"
                  onClick={() => onSelectStudy(study)}
                  onMouseEnter={() => setHoveredId(study.id)}
                  onMouseLeave={() => setHoveredId(null)}
                  onFocus={() => setHoveredId(study.id)}
                  onBlur={() => setHoveredId(null)}
                  aria-label={`Inspect ${study.title} case study`}
                  className="flex h-full w-full flex-col text-left focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#e5c07b]"
                >
                  {/* Generative Art Thumbnail */}
                  <div className="relative aspect-[16/10] w-full overflow-hidden border-b border-black/[0.08] dark:border-[#fafaf9]/[0.08]">
                    <CaseStudyArtwork
                      studyId={study.id}
                      active={isHovered}
                      className="h-full w-full transition-transform duration-500 ease-out group-hover:scale-[1.03]"
                    />
                    <div className="pointer-events-none absolute top-4 left-4 flex items-center gap-2 font-mono text-xs text-[#fafaf9]/90">
                      <span>{study.index}</span>
                      <span aria-hidden="true">/</span>
                      <span>{study.year}</span>
                    </div>
                  </div>

                  {/* Card Content */}
                  <div className="flex flex-1 flex-col justify-between p-6 sm:p-8">
                    <div>
                      <div className="mb-3 flex items-center justify-between gap-4">
                        <p className="font-mono text-xs text-[#57534e] dark:text-[#a8a29e]">
                          {study.category} <span aria-hidden="true">·</span> {study.location}
                        </p>
                        <ArrowUpRight
                          className="h-4 w-4 shrink-0 text-[#57534e] transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#9e7425] dark:text-[#a8a29e] dark:group-hover:text-[#e5c07b]"
                          aria-hidden="true"
                        />
                      </div>

                      <h3 className="font-display text-2xl font-bold tracking-tight text-[#0b0b0e] sm:text-[1.75rem] dark:text-[#fafaf9]">
                        {study.title}
                      </h3>

                      <p className="mt-3 text-sm leading-relaxed text-[#44403c] sm:text-[15px] dark:text-[#b8b4ad]">
                        {study.summary}
                      </p>
                    </div>

                    <div className="mt-6 flex items-center justify-between border-t border-black/[0.08] pt-4 dark:border-[#fafaf9]/[0.08]">
                      <span className="font-mono text-xs font-medium text-[#9e7425] tabular-nums dark:text-[#e5c07b]">
                        {study.headlineMetric}
                      </span>
                      <span className="text-xs font-medium text-[#292524] transition-colors group-hover:text-[#0b0b0e] whitespace-nowrap shrink-0 dark:text-[#d6d3ce] dark:group-hover:text-[#fafaf9]">
                        View monograph
                      </span>
                    </div>
                  </div>
                </button>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
