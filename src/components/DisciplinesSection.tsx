import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowUpRight, Minus, Plus } from 'lucide-react';
import { DISCIPLINES } from '../data/studioData';

gsap.registerPlugin(ScrollTrigger);

interface DisciplinesSectionProps {
  onAskConcierge: (prompt: string) => void;
}

export function DisciplinesSection({ onAskConcierge }: DisciplinesSectionProps) {
  const sectionRef = useRef<HTMLElement | null>(null);
  const progressBarRef = useRef<HTMLDivElement | null>(null);
  const [expandedId, setExpandedId] = useState<string>(DISCIPLINES[0].id);
  const [scrollFocusIndex, setScrollFocusIndex] = useState<number>(0);

  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;

    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    const ctx = gsap.context(() => {
      // Strictly monotonic row reveal
      gsap.fromTo(
        '.discipline-row-reveal',
        { y: 28, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.75,
          stagger: 0.1,
          ease: 'power3.out',
          clearProps: 'transform,opacity',
          scrollTrigger: {
            trigger: el,
            start: 'top 80%',
            once: true,
          },
        },
      );

      // Scroll-linked horizontal rail progress & discipline highlight
      if (progressBarRef.current) {
        gsap.fromTo(
          progressBarRef.current,
          { scaleX: 0.12 },
          {
            scaleX: 1,
            ease: 'none',
            scrollTrigger: {
              trigger: el,
              start: 'top 65%',
              end: 'bottom 55%',
              scrub: 0.4,
              onUpdate: (self) => {
                const idx = Math.min(
                  DISCIPLINES.length - 1,
                  Math.floor(self.progress * DISCIPLINES.length),
                );
                setScrollFocusIndex(idx);
              },
            },
          },
        );
      }
    }, el);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="disciplines"
      ref={sectionRef}
      className="scroll-mt-16 border-b border-black/[0.08] py-20 sm:py-28 lg:py-32 dark:border-[#fafaf9]/[0.08]"
    >
      <div className="mx-auto max-w-[1380px] px-5 sm:px-8">
        <div className="mb-12 flex flex-col justify-between gap-6 md:mb-16 md:flex-row md:items-end">
          <div className="max-w-2xl">
            <p className="mb-3 font-mono text-xs tracking-[0.08em] text-[#9e7425] dark:text-[#e5c07b]">
              02 · Disciplines & Studio Capabilities
            </p>
            <h2 className="font-display text-3xl leading-[1.06] font-bold tracking-tight text-[#0b0b0e] sm:text-5xl dark:text-[#fafaf9]">
              Three core practices, unified under one roof.
            </h2>
          </div>

          <div className="w-full max-w-xs space-y-2">
            <div className="flex items-center justify-between font-mono text-xs text-[#57534e] tabular-nums dark:text-[#a8a29e]">
              <span>Discipline Index</span>
              <span>
                0{scrollFocusIndex + 1} / 0{DISCIPLINES.length}
              </span>
            </div>
            <div className="h-px w-full overflow-hidden bg-black/[0.12] dark:bg-[#fafaf9]/[0.14]">
              <div
                ref={progressBarRef}
                className="h-full w-full origin-left bg-[#6d28d9] dark:bg-[#e5c07b]"
                style={{ transform: 'scaleX(0.33)' }}
              />
            </div>
          </div>
        </div>

        <div className="divide-y divide-black/[0.1] border-y border-black/[0.1] dark:divide-[#fafaf9]/[0.1] dark:border-[#fafaf9]/[0.1]">
          {DISCIPLINES.map((discipline, idx) => {
            const isExpanded = expandedId === discipline.id;
            const isScrollHighlighted = scrollFocusIndex === idx;

            return (
              <div
                key={discipline.id}
                className={`discipline-row-reveal group transition-colors duration-300 ${
                  isExpanded
                    ? 'bg-white/65 dark:bg-[#101016]/80'
                    : 'hover:bg-white/40 dark:hover:bg-[#101016]/45'
                }`}
              >
                <button
                  type="button"
                  onClick={() =>
                    setExpandedId((current) =>
                      current === discipline.id ? '' : discipline.id,
                    )
                  }
                  aria-expanded={isExpanded}
                  aria-controls={`discipline-panel-${discipline.id}`}
                  className="flex w-full items-start justify-between gap-6 px-3 py-7 text-left sm:items-center sm:px-6 sm:py-9 focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-[#e5c07b]"
                >
                  <div className="flex flex-col gap-3 sm:flex-row sm:items-baseline sm:gap-8 lg:gap-12">
                    <span
                      className={`font-mono text-sm font-medium tabular-nums transition-colors ${
                        isExpanded || isScrollHighlighted
                          ? 'text-[#9e7425] dark:text-[#e5c07b]'
                          : 'text-[#57534e] dark:text-[#78716c]'
                      }`}
                    >
                      {discipline.index}.
                    </span>
                    <div>
                      <h3 className="font-display text-2xl font-bold tracking-tight text-[#0b0b0e] transition-colors group-hover:text-[#9e7425] sm:text-3xl lg:text-[2.15rem] dark:text-[#fafaf9] dark:group-hover:text-[#e5c07b]">
                        {discipline.title}
                      </h3>
                      <p className="mt-1.5 text-sm text-[#57534e] sm:text-base dark:text-[#a8a29e]">
                        {discipline.tagline}
                      </p>
                    </div>
                  </div>

                  <span
                    className={`mt-1 inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full border transition-colors sm:mt-0 ${
                      isExpanded
                        ? 'border-[#9e7425] bg-[#0b0b0e] text-[#fafaf9] dark:border-[#e5c07b] dark:bg-[#e5c07b] dark:text-[#070709]'
                        : 'border-black/[0.14] text-[#292524] group-hover:border-[#9e7425] dark:border-[#fafaf9]/[0.16] dark:text-[#e7e5e4] dark:group-hover:border-[#e5c07b]'
                    }`}
                    aria-hidden="true"
                  >
                    {isExpanded ? (
                      <Minus className="h-4 w-4" />
                    ) : (
                      <Plus className="h-4 w-4" />
                    )}
                  </span>
                </button>

                {isExpanded && (
                  <div
                    id={`discipline-panel-${discipline.id}`}
                    className="grid grid-cols-1 gap-8 px-3 pt-1 pb-9 sm:px-6 lg:grid-cols-12 lg:pl-[6.2rem]"
                  >
                    <div className="space-y-4 lg:col-span-6">
                      <p className="text-sm leading-relaxed text-[#292524] sm:text-base dark:text-[#d6d3ce]">
                        {discipline.description}
                      </p>
                      <p className="font-mono text-xs text-[#6d28d9] dark:text-[#c4b5fd]">
                        {discipline.sprintAllocation}
                      </p>
                      <p className="text-xs text-[#57534e] dark:text-[#8c8882]">
                        {discipline.featuredOutcome}
                      </p>
                    </div>

                    <div className="flex flex-col justify-between gap-6 lg:col-span-6">
                      <div>
                        <p className="mb-3 font-mono text-xs text-[#57534e] dark:text-[#a8a29e]">
                          Architectural Deliverables
                        </p>
                        <ul className="grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                          {discipline.deliverables.map((item) => (
                            <li
                              key={item}
                              className="border-b border-black/[0.06] pb-2 text-sm text-[#1c1917] dark:border-[#fafaf9]/[0.07] dark:text-[#e7e5e4]"
                            >
                              {item}
                            </li>
                          ))}
                        </ul>
                      </div>

                      <div>
                        <button
                          type="button"
                          onClick={() => onAskConcierge(discipline.conciergePrompt)}
                          className="inline-flex items-center gap-2 text-sm font-semibold text-[#9e7425] transition-colors hover:text-[#0b0b0e] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#e5c07b] dark:text-[#e5c07b] dark:hover:text-[#fafaf9]"
                        >
                          <span>Consult Concierge on {discipline.title}</span>
                          <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                        </button>
                      </div>
                    </div>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
