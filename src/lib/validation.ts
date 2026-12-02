export interface InquiryFormInput {
  name: string;
  email: string;
  company: string;
  retainer: string;
  brief: string;
}

export interface InquiryValidationResult {
  valid: boolean;
  errors: Partial<Record<keyof InquiryFormInput, string>>;
}

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

export function validateInquiryForm(input: InquiryFormInput): InquiryValidationResult {
  const errors: Partial<Record<keyof InquiryFormInput, string>> = {};

  if (!input.name.trim() || input.name.trim().length < 2) {
    errors.name = 'Please enter your full name.';
  }

  if (!input.email.trim() || !EMAIL_PATTERN.test(input.email.trim())) {
    errors.email = 'Please enter a valid work email address.';
  }

  if (!input.company.trim() || input.company.trim().length < 2) {
    errors.company = 'Please include your brand or organization name.';
  }

  if (!input.retainer.trim()) {
    errors.retainer = 'Please select a studio retainer tier.';
  }

  if (!input.brief.trim() || input.brief.trim().length < 15) {
    errors.brief = 'Please share at least a brief overview of your goals (15+ characters).';
  }

  return {
    valid: Object.keys(errors).length === 0,
    errors,
  };
}

export function generateBriefReference(company: string, timestamp = Date.now()): string {
  const cleanPrefix = company
    .replace(/[^a-zA-Z0-9]/g, '')
    .toUpperCase()
    .slice(0, 3)
    .padEnd(3, 'V');
  const suffix = String(timestamp % 10000).padStart(4, '0');
  return `VGD-${cleanPrefix}-${suffix}`;
}
