import { ContactSubmissionSchema, type ContactSubmissionInput } from '../../schemas/editorial';
import type { ContactSubmission } from '../../types/editorial';

const EDITORIAL_EMAIL = 'editorial@meridiantable.example';
const RATE_LIMIT_KEY = 'meridian_contact_last_sent_v1';
const COOLDOWN_MS = 30_000;

export interface ContactSubmitResult {
  ok: boolean;
  submission?: ContactSubmission;
  mailtoHref?: string;
  error?: string;
}

export function buildEditorialMailto(input: ContactSubmissionInput): string {
  const subject = encodeURIComponent(`[Meridian Table · ${input.inquiryType}] ${input.subject}`);
  const body = encodeURIComponent(
    `Name: ${input.name}\nEmail: ${input.email}\nRegion Focus: ${input.regionFocus}\nInquiry Type: ${input.inquiryType}\n\n${input.message}`,
  );
  return `mailto:${EDITORIAL_EMAIL}?subject=${subject}&body=${body}`;
}

export async function submitEditorialContact(rawInput: ContactSubmissionInput): Promise<ContactSubmitResult> {
  const parsed = ContactSubmissionSchema.safeParse(rawInput);
  if (!parsed.success) {
    return {
      ok: false,
      error: parsed.error.issues[0]?.message ?? 'Please check the form fields and try again.',
    };
  }

  if (typeof window !== 'undefined') {
    const lastSent = Number(window.sessionStorage.getItem(RATE_LIMIT_KEY) ?? '0');
    if (Date.now() - lastSent < COOLDOWN_MS) {
      return {
        ok: false,
        error: 'Please wait 30 seconds between editorial submissions.',
      };
    }
  }

  const endpoint = import.meta.env.VITE_CONTACT_ENDPOINT;
  const submission: ContactSubmission = {
    id: `sub-${Date.now()}`,
    name: parsed.data.name,
    email: parsed.data.email,
    inquiryType: parsed.data.inquiryType,
    regionFocus: parsed.data.regionFocus,
    subject: parsed.data.subject,
    message: parsed.data.message,
    submittedAt: new Date().toISOString(),
    deliveryMethod: endpoint ? 'endpoint' : 'mailto-fallback',
  };

  if (endpoint) {
    try {
      const response = await fetch(endpoint, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(submission),
      });
      if (!response.ok) {
        throw new Error(`HTTP ${response.status}`);
      }
    } catch {
      const mailtoHref = buildEditorialMailto(parsed.data);
      return {
        ok: true,
        submission: { ...submission, deliveryMethod: 'mailto-fallback' },
        mailtoHref,
      };
    }
  }

  if (typeof window !== 'undefined') {
    window.sessionStorage.setItem(RATE_LIMIT_KEY, String(Date.now()));
  }

  return {
    ok: true,
    submission,
    mailtoHref: endpoint ? undefined : buildEditorialMailto(parsed.data),
  };
}
