import { useEffect } from 'react';
import { ArrowUpRight, MessageSquare, X } from 'lucide-react';
import type { CaseStudy } from '../data/studioData';
import { CaseStudyArtwork } from './CaseStudyArtwork';

interface ProjectDetailModalProps {
  study: CaseStudy | null;
  onClose: () => void;
  onDiscussInConcierge: (prompt: string) => void;
  onStartBrief: () => void;
}

export function ProjectDetailModal({
  study,
  onClose,
  onDiscussInConcierge,
  onStartBrief,
}: ProjectDetailModalProps) {
  useEffect(() => {
    if (!study) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [study, onClose]);

  if (!study) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4 backdrop-blur-md sm:p-6"
      role="dialog"
      aria-modal="true"
      aria-labelledby="case-study-modal-title"
      onClick={onClose}
    >
      <div
        data-lenis-prevent
        className="relative max-h-[90vh] w-full max-w-4xl overflow-y-auto border border-black/[0.12] bg-[#f7f6f2] text-[#0b0b0e] shadow-2xl dark:border-[#fafaf9]/[0.12] dark:bg-[#0d0d11] dark:text-[#fafaf9]"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Top Close Bar */}
        <div className="sticky top-0 z-10 flex items-center justify-between border-b border-black/[0.08] bg-[#f7f6f2]/95 px-6 py-4 backdrop-blur-md dark:border-[#fafaf9]/[0.09] dark:bg-[#0d0d11]/95">
          <div className="flex items-center gap-3 font-mono text-xs text-[#57534e] dark:text-[#a8a29e]">
            <span>Case Study {study.index}</span>
            <span aria-hidden="true">·</span>
            <span>{study.category}</span>
            <span aria-hidden="true">·</span>
            <span>{study.year}</span>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label={`Close ${study.title} case study`}
            className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-black/[0.14] text-[#0b0b0e] transition-colors hover:border-[#9e7425] hover:text-[#9e7425] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#e5c07b] dark:border-[#fafaf9]/[0.16] dark:text-[#fafaf9] dark:hover:border-[#e5c07b] dark:hover:text-[#e5c07b]"
          >
            <X className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>

        {/* Generative Artwork Hero */}
        <div className="aspect-[16/7] w-full border-b border-black/[0.08] dark:border-[#fafaf9]/[0.08]">
          <CaseStudyArtwork studyId={study.id} active className="h-full w-full" />
        </div>

        <div className="p-6 sm:p-8 lg:p-10">
          <div className="flex flex-col justify-between gap-4 border-b border-black/[0.08] pb-8 sm:flex-row sm:items-end dark:border-[#fafaf9]/[0.09]">
            <div>
              <p className="font-mono text-xs text-[#57534e] dark:text-[#a8a29e]">
                {study.client} <span aria-hidden="true">·</span> {study.location}
              </p>
              <h3
                id="case-study-modal-title"
                className="mt-2 font-display text-3xl font-extrabold tracking-tight sm:text-4xl"
              >
                {study.title}
              </h3>
            </div>
            <p className="font-mono text-xs font-medium text-[#9e7425] tabular-nums dark:text-[#e5c07b]">
              {study.headlineMetric}
            </p>
          </div>

          {/* Metrics Row */}
          <div className="grid grid-cols-1 gap-6 border-b border-black/[0.08] py-8 sm:grid-cols-3 dark:border-[#fafaf9]/[0.09]">
            {study.metrics.map((metric) => (
              <div key={metric.label} className="space-y-1">
                <p className="font-mono text-2xl font-medium tracking-tight text-[#0b0b0e] tabular-nums sm:text-3xl dark:text-[#fafaf9]">
                  {metric.value}
                </p>
                <p className="text-sm font-medium text-[#292524] dark:text-[#e7e5e4]">
                  {metric.label}
                </p>
                <p className="font-mono text-xs text-[#57534e] dark:text-[#8c8882]">
                  {metric.context}
                </p>
              </div>
            ))}
          </div>

          {/* Narrative Columns */}
          <div className="grid grid-cols-1 gap-8 border-b border-black/[0.08] py-8 md:grid-cols-3 dark:border-[#fafaf9]/[0.09]">
            <div>
              <h4 className="mb-2 font-mono text-xs font-medium text-[#9e7425] dark:text-[#e5c07b]">
                Challenge
              </h4>
              <p className="text-sm leading-relaxed text-[#44403c] dark:text-[#b8b4ad]">
                {study.challenge}
              </p>
            </div>
            <div>
              <h4 className="mb-2 font-mono text-xs font-medium text-[#9e7425] dark:text-[#e5c07b]">
                Architecture
              </h4>
              <p className="text-sm leading-relaxed text-[#44403c] dark:text-[#b8b4ad]">
                {study.approach}
              </p>
            </div>
            <div>
              <h4 className="mb-2 font-mono text-xs font-medium text-[#9e7425] dark:text-[#e5c07b]">
                Outcome
              </h4>
              <p className="text-sm leading-relaxed text-[#44403c] dark:text-[#b8b4ad]">
                {study.outcome}
              </p>
            </div>
          </div>

          {/* Deliverables */}
          <div className="py-8">
            <h4 className="mb-4 font-mono text-xs font-medium text-[#57534e] dark:text-[#a8a29e]">
              Key Deliverables
            </h4>
            <ul className="grid grid-cols-1 gap-3 sm:grid-cols-2">
              {study.deliverables.map((item, idx) => (
                <li
                  key={item}
                  className="flex items-baseline gap-3 border-b border-black/[0.06] pb-2.5 text-sm text-[#1c1917] dark:border-[#fafaf9]/[0.07] dark:text-[#e7e5e4]"
                >
                  <span className="font-mono text-xs text-[#9e7425] tabular-nums dark:text-[#e5c07b]">
                    0{idx + 1}
                  </span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Modal Actions */}
          <div className="flex flex-wrap items-center gap-4 pt-2">
            <button
              type="button"
              onClick={() => {
                onClose();
                onDiscussInConcierge(
                  `Tell me about the ${study.title} engagement and which Vanguard Studio package fits a similar project.`,
                );
              }}
              className="inline-flex h-11 items-center gap-2 rounded-full bg-[#0b0b0e] px-6 text-sm font-semibold text-[#fafaf9] transition-colors hover:bg-[#222028] whitespace-nowrap shrink-0 dark:bg-[#e5c07b] dark:text-[#070709] dark:hover:bg-[#efd092]"
            >
              <MessageSquare className="h-4 w-4" aria-hidden="true" />
              <span>Discuss a Similar Scope</span>
            </button>

            <button
              type="button"
              onClick={() => {
                onClose();
                onStartBrief();
              }}
              className="inline-flex h-11 items-center gap-2 rounded-full border border-black/[0.16] px-6 text-sm font-semibold text-[#0b0b0e] transition-colors hover:border-[#6d28d9] hover:text-[#6d28d9] whitespace-nowrap shrink-0 dark:border-[#fafaf9]/[0.18] dark:text-[#fafaf9] dark:hover:border-[#8b5cf6] dark:hover:text-[#c4b5fd]"
            >
              <span>Start a Project Brief</span>
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
