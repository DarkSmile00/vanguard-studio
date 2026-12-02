import { ArrowUpRight, FileText, MessageSquare } from 'lucide-react';
import { MagneticButton } from './MagneticButton';

interface FooterSectionProps {
  onOpenConcierge: () => void;
  onOpenInquiry: () => void;
  onNavigate: (sectionId: string) => void;
  submittedBriefCount: number;
}

export function FooterSection({
  onOpenConcierge,
  onOpenInquiry,
  onNavigate,
  submittedBriefCount,
}: FooterSectionProps) {
  return (
    <footer
      id="contact"
      className="relative overflow-hidden bg-[#f0eee8] pt-20 pb-12 sm:pt-28 lg:pt-32 dark:bg-[#09090d]"
    >
      <div className="mx-auto max-w-[1380px] px-5 sm:px-8">
        <div className="border-b border-black/[0.1] pb-16 sm:pb-20 dark:border-[#fafaf9]/[0.1]">
          <p className="mb-4 font-mono text-xs tracking-[0.08em] text-[#9e7425] dark:text-[#e5c07b]">
            04 · New Commissions · Q1 Availability
          </p>

          <button
            type="button"
            onClick={onOpenInquiry}
            className="group inline-flex flex-wrap items-center gap-4 text-left focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#e5c07b]"
          >
            <span className="font-display text-[clamp(2.5rem,7vw,6.2rem)] leading-[0.95] font-extrabold tracking-[-0.035em] text-[#0b0b0e] transition-colors group-hover:text-[#9e7425] dark:text-[#fafaf9] dark:group-hover:text-[#e5c07b]">
              Start a Conversation
            </span>
            <ArrowUpRight
              className="h-10 w-10 text-[#9e7425] transition-transform duration-300 group-hover:translate-x-1.5 group-hover:-translate-y-1.5 sm:h-14 sm:w-14 dark:text-[#e5c07b]"
              aria-hidden="true"
            />
          </button>

          <p className="mt-6 max-w-xl text-base leading-relaxed text-[#44403c] dark:text-[#b8b4ad]">
            Speak directly with our AI Concierge to evaluate package fit and Q1 timelines, or submit a structured project brief for our London and Tokyo directors.
          </p>

          <div className="mt-9 flex flex-wrap items-center gap-4">
            <MagneticButton
              onClick={onOpenConcierge}
              className="h-12 gap-2.5 rounded-full bg-[#0b0b0e] px-7 text-sm font-semibold text-[#fafaf9] transition-colors hover:bg-[#222028] dark:bg-[#e5c07b] dark:text-[#070709] dark:hover:bg-[#efd092]"
            >
              <MessageSquare className="h-4 w-4" aria-hidden="true" />
              <span>Launch AI Concierge</span>
            </MagneticButton>

            <MagneticButton
              onClick={onOpenInquiry}
              className="h-12 gap-2.5 rounded-full border border-black/[0.18] bg-white/60 px-7 text-sm font-semibold text-[#0b0b0e] transition-colors hover:border-[#6d28d9] hover:text-[#6d28d9] dark:border-[#fafaf9]/[0.18] dark:bg-[#121218] dark:text-[#fafaf9] dark:hover:border-[#8b5cf6] dark:hover:text-[#c4b5fd]"
            >
              <FileText className="h-4 w-4" aria-hidden="true" />
              <span>Submit Project Brief</span>
            </MagneticButton>

            {submittedBriefCount > 0 && (
              <span className="font-mono text-xs text-[#9e7425] tabular-nums dark:text-[#e5c07b]">
                {submittedBriefCount} brief{submittedBriefCount === 1 ? '' : 's'} received this session
              </span>
            )}
          </div>
        </div>

        {/* Quiet Editorial Footer Bar */}
        <div className="mt-10 flex flex-col justify-between gap-8 text-sm text-[#57534e] md:flex-row md:items-center dark:text-[#9c9891]">
          <div className="space-y-1">
            <p className="font-display text-base font-extrabold tracking-[0.16em] text-[#0b0b0e] dark:text-[#fafaf9]">
              VANGUARD
            </p>
            <p className="font-mono text-xs">
              London (Shoreditch · GMT) <span aria-hidden="true">/</span> Tokyo (Minami-Aoyama · JST)
            </p>
          </div>

          <nav aria-label="Footer navigation" className="flex flex-wrap items-center gap-6">
            {[
              { id: 'work', label: 'Selected Work' },
              { id: 'disciplines', label: 'Disciplines' },
              { id: 'retainers', label: 'Retainers' },
              { id: 'top', label: 'Back to Top' },
            ].map((item) => (
              <a
                key={item.id}
                href={`#${item.id}`}
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate(item.id);
                }}
                className="text-xs font-medium text-[#44403c] transition-colors hover:text-[#0b0b0e] whitespace-nowrap shrink-0 dark:text-[#a8a29e] dark:hover:text-[#fafaf9]"
              >
                {item.label}
              </a>
            ))}
          </nav>

          <p className="font-mono text-xs">
            © 2026 Vanguard Studio. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
