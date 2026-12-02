import { useEffect, useState } from 'react';
import { CheckCircle2, MessageSquare, X } from 'lucide-react';
import { RETAINER_TIERS } from '../data/studioData';
import {
  generateBriefReference,
  validateInquiryForm,
  type InquiryFormInput,
} from '../lib/validation';

export interface SubmittedInquiry extends InquiryFormInput {
  referenceId: string;
  submittedAt: string;
}

interface ProjectInquiryModalProps {
  open: boolean;
  defaultRetainer?: string;
  onClose: () => void;
  onSubmitted: (inquiry: SubmittedInquiry) => void;
  onOpenConciergeWithBrief: (summaryPrompt: string) => void;
}

const RETAINER_OPTIONS = RETAINER_TIERS.map(
  (tier) => `${tier.name} (${tier.price} · ${tier.cadence})`,
);

export function ProjectInquiryModal({
  open,
  defaultRetainer,
  onClose,
  onSubmitted,
  onOpenConciergeWithBrief,
}: ProjectInquiryModalProps) {
  const [form, setForm] = useState<InquiryFormInput>({
    name: '',
    email: '',
    company: '',
    retainer: defaultRetainer || RETAINER_OPTIONS[1],
    brief: '',
  });
  const [errors, setErrors] = useState<Partial<Record<keyof InquiryFormInput, string>>>({});
  const [submitted, setSubmitted] = useState<SubmittedInquiry | null>(null);

  useEffect(() => {
    if (open) {
      setSubmitted(null);
      setErrors({});
      setForm((prev) => ({
        ...prev,
        retainer: defaultRetainer || prev.retainer || RETAINER_OPTIONS[1],
      }));
    }
  }, [open, defaultRetainer]);

  useEffect(() => {
    if (!open) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [open, onClose]);

  if (!open) return null;

  const handleFieldChange = (field: keyof InquiryFormInput, value: string) => {
    setForm((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors((prev) => ({ ...prev, [field]: undefined }));
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const validation = validateInquiryForm(form);
    if (!validation.valid) {
      setErrors(validation.errors);
      return;
    }

    const record: SubmittedInquiry = {
      name: form.name.trim(),
      email: form.email.trim(),
      company: form.company.trim(),
      retainer: form.retainer,
      brief: form.brief.trim(),
      referenceId: generateBriefReference(form.company.trim()),
      submittedAt: new Date().toISOString(),
    };

    setSubmitted(record);
    onSubmitted(record);
    setForm({
      name: '',
      email: '',
      company: '',
      retainer: defaultRetainer || RETAINER_OPTIONS[1],
      brief: '',
    });
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4 backdrop-blur-md sm:p-6"
      role="dialog"
      aria-modal="true"
      aria-labelledby="inquiry-modal-title"
      onClick={onClose}
    >
      <div
        data-lenis-prevent
        className="relative max-h-[90vh] w-full max-w-2xl overflow-y-auto border border-black/[0.12] bg-[#f7f6f2] text-[#0b0b0e] shadow-2xl dark:border-[#fafaf9]/[0.12] dark:bg-[#0d0d11] dark:text-[#fafaf9]"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between border-b border-black/[0.08] px-6 py-4 dark:border-[#fafaf9]/[0.09]">
          <p className="font-mono text-xs text-[#9e7425] dark:text-[#e5c07b]">
            Vanguard Studio · Project Brief
          </p>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close project brief modal"
            className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-black/[0.14] text-[#0b0b0e] transition-colors hover:border-[#9e7425] hover:text-[#9e7425] dark:border-[#fafaf9]/[0.16] dark:text-[#fafaf9] dark:hover:border-[#e5c07b] dark:hover:text-[#e5c07b]"
          >
            <X className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>

        <div className="p-6 sm:p-8">
          {submitted ? (
            <div className="space-y-6 py-4">
              <div className="flex items-center gap-3 text-[#9e7425] dark:text-[#e5c07b]">
                <CheckCircle2 className="h-6 w-6 shrink-0" aria-hidden="true" />
                <span className="font-mono text-xs tracking-[0.06em]">
                  Brief Logged · Reference {submitted.referenceId}
                </span>
              </div>

              <div>
                <h3
                  id="inquiry-modal-title"
                  className="font-display text-3xl font-bold tracking-tight"
                >
                  Thank you, {submitted.name}.
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-[#44403c] dark:text-[#b8b4ad]">
                  Your inquiry for <span className="font-medium text-[#0b0b0e] dark:text-[#fafaf9]">{submitted.company}</span> has been routed to our London and Tokyo directors. Expect a scoped Q1 proposal at{' '}
                  <span className="font-mono text-xs">{submitted.email}</span> within one business day.
                </p>
              </div>

              <div className="space-y-2 border-y border-black/[0.08] py-4 text-sm dark:border-[#fafaf9]/[0.09]">
                <p>
                  <span className="font-mono text-xs text-[#57534e] dark:text-[#a8a29e]">
                    Selected Retainer:{' '}
                  </span>
                  <span className="font-medium">{submitted.retainer}</span>
                </p>
                <p>
                  <span className="font-mono text-xs text-[#57534e] dark:text-[#a8a29e]">
                    Summary:{' '}
                  </span>
                  <span className="text-[#44403c] dark:text-[#c7c4be]">{submitted.brief}</span>
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-3">
                <button
                  type="button"
                  onClick={() => {
                    const prompt = `We just submitted a brief for ${submitted.company} regarding ${submitted.retainer}. Here is our goal: ${submitted.brief}. What timeline and next steps should we expect?`;
                    onClose();
                    onOpenConciergeWithBrief(prompt);
                  }}
                  className="inline-flex h-11 items-center gap-2 rounded-full bg-[#0b0b0e] px-6 text-sm font-semibold text-[#fafaf9] transition-colors hover:bg-[#222028] dark:bg-[#e5c07b] dark:text-[#070709] dark:hover:bg-[#efd092]"
                >
                  <MessageSquare className="h-4 w-4" aria-hidden="true" />
                  <span>Review Scope with Concierge</span>
                </button>
                <button
                  type="button"
                  onClick={onClose}
                  className="inline-flex h-11 items-center rounded-full border border-black/[0.16] px-6 text-sm font-semibold text-[#0b0b0e] dark:border-[#fafaf9]/[0.18] dark:text-[#fafaf9]"
                >
                  Done
                </button>
              </div>
            </div>
          ) : (
            <>
              <div className="mb-7">
                <h3
                  id="inquiry-modal-title"
                  className="font-display text-3xl font-bold tracking-tight"
                >
                  Commission a Digital Flagship
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[#57534e] dark:text-[#a8a29e]">
                  Share your brand context and target launch window. Our principals respond within 24 hours.
                </p>
              </div>

              <form onSubmit={handleSubmit} noValidate className="space-y-5">
                <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="inquiry-name"
                      className="mb-1.5 block font-mono text-xs text-[#44403c] dark:text-[#c7c4be]"
                    >
                      Full Name
                    </label>
                    <input
                      id="inquiry-name"
                      type="text"
                      value={form.name}
                      onChange={(e) => handleFieldChange('name', e.target.value)}
                      placeholder="Elena Vance"
                      aria-invalid={Boolean(errors.name)}
                      className="h-11 w-full border border-black/[0.15] bg-white px-3.5 text-sm text-[#0b0b0e] outline-none transition-colors focus:border-[#9e7425] dark:border-[#fafaf9]/[0.14] dark:bg-[#14141a] dark:text-[#fafaf9] dark:focus:border-[#e5c07b]"
                    />
                    {errors.name && (
                      <p role="alert" className="mt-1.5 text-xs text-red-600 dark:text-red-400">
                        {errors.name}
                      </p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="inquiry-email"
                      className="mb-1.5 block font-mono text-xs text-[#44403c] dark:text-[#c7c4be]"
                    >
                      Work Email
                    </label>
                    <input
                      id="inquiry-email"
                      type="email"
                      value={form.email}
                      onChange={(e) => handleFieldChange('email', e.target.value)}
                      placeholder="elena@brand.com"
                      aria-invalid={Boolean(errors.email)}
                      className="h-11 w-full border border-black/[0.15] bg-white px-3.5 text-sm text-[#0b0b0e] outline-none transition-colors focus:border-[#9e7425] dark:border-[#fafaf9]/[0.14] dark:bg-[#14141a] dark:text-[#fafaf9] dark:focus:border-[#e5c07b]"
                    />
                    {errors.email && (
                      <p role="alert" className="mt-1.5 text-xs text-red-600 dark:text-red-400">
                        {errors.email}
                      </p>
                    )}
                  </div>
                </div>

                <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="inquiry-company"
                      className="mb-1.5 block font-mono text-xs text-[#44403c] dark:text-[#c7c4be]"
                    >
                      Brand / Organization
                    </label>
                    <input
                      id="inquiry-company"
                      type="text"
                      value={form.company}
                      onChange={(e) => handleFieldChange('company', e.target.value)}
                      placeholder="Maison Aura"
                      aria-invalid={Boolean(errors.company)}
                      className="h-11 w-full border border-black/[0.15] bg-white px-3.5 text-sm text-[#0b0b0e] outline-none transition-colors focus:border-[#9e7425] dark:border-[#fafaf9]/[0.14] dark:bg-[#14141a] dark:text-[#fafaf9] dark:focus:border-[#e5c07b]"
                    />
                    {errors.company && (
                      <p role="alert" className="mt-1.5 text-xs text-red-600 dark:text-red-400">
                        {errors.company}
                      </p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="inquiry-retainer"
                      className="mb-1.5 block font-mono text-xs text-[#44403c] dark:text-[#c7c4be]"
                    >
                      Engagement Tier
                    </label>
                    <select
                      id="inquiry-retainer"
                      value={form.retainer}
                      onChange={(e) => handleFieldChange('retainer', e.target.value)}
                      aria-invalid={Boolean(errors.retainer)}
                      className="h-11 w-full border border-black/[0.15] bg-white px-3.5 text-sm text-[#0b0b0e] outline-none transition-colors focus:border-[#9e7425] dark:border-[#fafaf9]/[0.14] dark:bg-[#14141a] dark:text-[#fafaf9] dark:focus:border-[#e5c07b]"
                    >
                      {RETAINER_OPTIONS.map((option) => (
                        <option key={option} value={option}>
                          {option}
                        </option>
                      ))}
                    </select>
                    {errors.retainer && (
                      <p role="alert" className="mt-1.5 text-xs text-red-600 dark:text-red-400">
                        {errors.retainer}
                      </p>
                    )}
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="inquiry-brief"
                    className="mb-1.5 block font-mono text-xs text-[#44403c] dark:text-[#c7c4be]"
                  >
                    Project Overview & Target Timeline
                  </label>
                  <textarea
                    id="inquiry-brief"
                    rows={4}
                    value={form.brief}
                    onChange={(e) => handleFieldChange('brief', e.target.value)}
                    placeholder="Tell us what you are launching, key deliverables, and your ideal Q1 milestone..."
                    aria-invalid={Boolean(errors.brief)}
                    className="w-full resize-none border border-black/[0.15] bg-white p-3.5 text-sm text-[#0b0b0e] outline-none transition-colors focus:border-[#9e7425] dark:border-[#fafaf9]/[0.14] dark:bg-[#14141a] dark:text-[#fafaf9] dark:focus:border-[#e5c07b]"
                  />
                  {errors.brief && (
                    <p role="alert" className="mt-1.5 text-xs text-red-600 dark:text-red-400">
                      {errors.brief}
                    </p>
                  )}
                </div>

                <div className="flex flex-wrap items-center justify-between gap-4 pt-2">
                  <p className="font-mono text-xs text-[#57534e] dark:text-[#8c8882]">
                    Direct to London & Tokyo principals
                  </p>
                  <button
                    type="submit"
                    className="inline-flex h-11 items-center justify-center rounded-full bg-[#0b0b0e] px-7 text-sm font-semibold text-[#fafaf9] transition-colors hover:bg-[#222028] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#e5c07b] dark:bg-[#e5c07b] dark:text-[#070709] dark:hover:bg-[#efd092]"
                  >
                    Send Project Brief
                  </button>
                </div>
              </form>
            </>
          )}
        </div>
      </div>
    </div>
  );
}
