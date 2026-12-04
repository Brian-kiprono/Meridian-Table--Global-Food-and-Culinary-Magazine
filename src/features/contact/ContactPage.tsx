import { CheckCircle2, Mail } from 'lucide-react';
import { useEffect, useState } from 'react';
import { applyPageSeo } from '../../lib/seo';
import { submitEditorialContact, type ContactSubmitResult } from '../../services/email/contactService';

export function ContactPage() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [inquiryType, setInquiryType] = useState<
    'Recipe Proposal' | 'Culinary Article' | 'Photography' | 'Collaboration' | 'Editorial Enquiry'
  >('Culinary Article');
  const [regionFocus, setRegionFocus] = useState('International');
  const [subject, setSubject] = useState('');
  const [message, setMessage] = useState('');
  const [honeypot, setHoneypot] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [result, setResult] = useState<ContactSubmitResult | null>(null);

  useEffect(() => {
    applyPageSeo({
      title: 'Contact & Contributor Submissions – Meridian Table',
      description:
        'Pitch a regional culinary story, recipe proposal, or photographic essay to Meridian Table.',
      path: '/contact',
    });
  }, []);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitting(true);
    const res = await submitEditorialContact({
      name,
      email,
      inquiryType,
      regionFocus,
      subject,
      message,
      honeypot,
    });
    setSubmitting(false);
    setResult(res);
    if (res.ok) {
      setSubject('');
      setMessage('');
    }
  };

  return (
    <div className="max-w-[1000px] mx-auto px-4 sm:px-8 py-12 space-y-10">
      <header className="pb-8 border-b border-[#e4ded3] space-y-3">
        <p className="text-xs uppercase tracking-widest text-[#6e6a63]">Editorial Correspondence</p>
        <h1 className="font-editorial text-4xl sm:text-5xl font-semibold text-[#171614]">
          Contact &amp; Contributor Submissions
        </h1>
        <p className="text-base text-[#4a4741] max-w-2xl leading-relaxed">
          We welcome pitches from culinary historians, recipe testers, regional cooks, and documentary
          food photographers.
        </p>
      </header>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
        <form onSubmit={handleSubmit} className="lg:col-span-8 space-y-5" noValidate>
          {/* Anti-spam honeypot */}
          <div className="hidden" aria-hidden="true">
            <label htmlFor="contact-website">Leave blank</label>
            <input
              id="contact-website"
              type="text"
              tabIndex={-1}
              autoComplete="off"
              value={honeypot}
              onChange={(e) => setHoneypot(e.target.value)}
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label htmlFor="contact-name" className="block text-xs font-medium text-[#171614] mb-1.5">
                Full Name
              </label>
              <input
                id="contact-name"
                type="text"
                required
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="w-full bg-[#ffffff] border border-[#d6cebe] px-3.5 py-2.5 text-sm text-[#171614]"
              />
            </div>

            <div>
              <label htmlFor="contact-email" className="block text-xs font-medium text-[#171614] mb-1.5">
                Email Address
              </label>
              <input
                id="contact-email"
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full bg-[#ffffff] border border-[#d6cebe] px-3.5 py-2.5 text-sm text-[#171614]"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label htmlFor="contact-type" className="block text-xs font-medium text-[#171614] mb-1.5">
                Submission Category
              </label>
              <select
                id="contact-type"
                value={inquiryType}
                onChange={(e) =>
                  setInquiryType(
                    e.target.value as
                      | 'Recipe Proposal'
                      | 'Culinary Article'
                      | 'Photography'
                      | 'Collaboration'
                      | 'Editorial Enquiry',
                  )
                }
                className="w-full bg-[#ffffff] border border-[#d6cebe] px-3.5 py-2.5 text-sm text-[#171614]"
              >
                <option value="Culinary Article">Culinary Article</option>
                <option value="Recipe Proposal">Recipe Proposal</option>
                <option value="Photography">Photography</option>
                <option value="Collaboration">Collaboration</option>
                <option value="Editorial Enquiry">Editorial Enquiry</option>
              </select>
            </div>

            <div>
              <label htmlFor="contact-region" className="block text-xs font-medium text-[#171614] mb-1.5">
                Geographic / Cultural Focus
              </label>
              <input
                id="contact-region"
                type="text"
                value={regionFocus}
                onChange={(e) => setRegionFocus(e.target.value)}
                className="w-full bg-[#ffffff] border border-[#d6cebe] px-3.5 py-2.5 text-sm text-[#171614]"
              />
            </div>
          </div>

          <div>
            <label htmlFor="contact-subject" className="block text-xs font-medium text-[#171614] mb-1.5">
              Subject or Pitch Headline
            </label>
            <input
              id="contact-subject"
              type="text"
              required
              value={subject}
              onChange={(e) => setSubject(e.target.value)}
              placeholder="e.g., Wild-fermented sorghum flatbreads of northern Ghana"
              className="w-full bg-[#ffffff] border border-[#d6cebe] px-3.5 py-2.5 text-sm text-[#171614]"
            />
          </div>

          <div>
            <label htmlFor="contact-message" className="block text-xs font-medium text-[#171614] mb-1.5">
              Proposal / Message
            </label>
            <textarea
              id="contact-message"
              rows={6}
              required
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              placeholder="Outline your angle, regional provenance, or culinary notes..."
              className="w-full bg-[#ffffff] border border-[#d6cebe] px-3.5 py-2.5 text-sm text-[#171614]"
            />
          </div>

          {result && !result.ok && (
            <p role="alert" className="text-sm text-[#9a2e1a] bg-[#fdf2ef] border border-[#f2cfc5] px-4 py-3">
              {result.error}
            </p>
          )}

          {result && result.ok && (
            <div
              role="status"
              className="bg-[#f0f5f1] border border-[#bfd3c5] p-4 space-y-2.5 text-sm text-[#171614]"
            >
              <p className="font-medium flex items-center gap-2 text-[#244032]">
                <CheckCircle2 className="w-4 h-4" />
                <span>
                  {result.submission?.deliveryMethod === 'endpoint'
                    ? 'Submission delivered to configured editorial endpoint.'
                    : 'Submission validated locally. Use your email client below to dispatch it directly.'}
                </span>
              </p>
              {result.mailtoHref && (
                <a
                  href={result.mailtoHref}
                  className="inline-flex items-center gap-2 px-4 py-2 bg-[#244032] text-[#faf8f4] text-xs font-medium"
                >
                  <Mail className="w-3.5 h-3.5" />
                  <span>Open Prepared Email in Mail Client</span>
                </a>
              )}
            </div>
          )}

          <button
            type="submit"
            disabled={submitting}
            className="px-6 py-3 bg-[#171614] text-[#faf8f4] text-sm font-medium hover:bg-[#244032] transition-colors disabled:opacity-50 cursor-pointer"
          >
            {submitting ? 'Validating...' : 'Prepare & Submit Pitch'}
          </button>
        </form>

        <aside className="lg:col-span-4 space-y-6">
          <div className="bg-[#f3efe7] border border-[#e4ded3] p-6 space-y-3">
            <h2 className="font-editorial text-2xl font-semibold text-[#171614]">
              Backend Delivery Setup
            </h2>
            <p className="text-xs text-[#4a4741] leading-relaxed">
              No email API secret is exposed in browser code. When{' '}
              <code className="font-mono-num">VITE_CONTACT_ENDPOINT</code> is unset, validated pitches
              generate a pre-filled <code className="font-mono-num">mailto:</code> dispatch. To enable
              automated delivery, point <code className="font-mono-num">VITE_CONTACT_ENDPOINT</code> to
              a serverless form route backed by Resend, Postmark, or Supabase Edge Functions.
            </p>
          </div>
        </aside>
      </div>
    </div>
  );
}
