import { useEffect, useState } from 'react';
import { Globe, Clock, Mail, Send, CheckCircle2, AlertCircle } from 'lucide-react';
import { ASSISTANCE_OPTIONS } from '../data/portfolioData';

interface ContactSectionProps {
  selectedAssistance: string;
  onAssistanceChange: (value: string) => void;
}

interface FormState {
  fullName: string;
  email: string;
  companyName: string;
  message: string;
}

interface FeedbackState {
  type: 'success' | 'error';
  text: string;
  summary?: {
    fullName: string;
    email: string;
    companyName: string;
    assistanceType: string;
    message: string;
  };
}

export function ContactSection({
  selectedAssistance,
  onAssistanceChange,
}: ContactSectionProps) {
  const [form, setForm] = useState<FormState>({
    fullName: '',
    email: '',
    companyName: '',
    message: '',
  });
  const [feedback, setFeedback] = useState<FeedbackState | null>(null);

  useEffect(() => {
    setFeedback((prev) => (prev?.type === 'error' ? null : prev));
  }, [form.fullName, form.email, form.message]);

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    const trimmedName = form.fullName.trim();
    const trimmedEmail = form.email.trim();
    const trimmedCompany = form.companyName.trim();
    const trimmedMessage = form.message.trim();

    if (!trimmedName || !trimmedEmail || !trimmedMessage) {
      setFeedback({
        type: 'error',
        text: 'Please complete your name, email address, and message before sending.',
      });
      return;
    }

    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailPattern.test(trimmedEmail)) {
      setFeedback({
        type: 'error',
        text: 'Please enter a valid email address so Marvin can follow up.',
      });
      return;
    }

    setFeedback({
      type: 'success',
      text: `Thank you, ${trimmedName}. Your inquiry regarding ${selectedAssistance} has been prepared for Marvin Linatoc.`,
      summary: {
        fullName: trimmedName,
        email: trimmedEmail,
        companyName: trimmedCompany,
        assistanceType: selectedAssistance,
        message: trimmedMessage,
      },
    });

    setForm({
      fullName: '',
      email: '',
      companyName: '',
      message: '',
    });
  };

  const buildMailtoHref = () => {
    if (!feedback?.summary) return 'mailto:marvin.linatoc25@gmail.com';
    const { fullName, email, companyName, assistanceType, message } = feedback.summary;
    const subject = encodeURIComponent(`Portfolio Inquiry: ${assistanceType} — ${fullName}`);
    const body = encodeURIComponent(
      [
        `Name: ${fullName}`,
        `Email: ${email}`,
        companyName ? `Company / Portfolio: ${companyName}` : null,
        `Service Needed: ${assistanceType}`,
        '',
        message,
      ]
        .filter((line) => line !== null)
        .join('\n'),
    );
    return `mailto:marvin.linatoc25@gmail.com?subject=${subject}&body=${body}`;
  };

  return (
    <section id="contact" className="bg-light-surface py-12 lg:py-20">
      <div className="mx-auto grid max-w-7xl grid-cols-1 items-start gap-8 px-6 lg:grid-cols-12">
        {/* Left Info Column */}
        <div className="flex flex-col gap-6 lg:col-span-5">
          <div className="flex flex-col gap-2">
            <span className="text-[12px] font-semibold tracking-wider text-accent uppercase">
              Contact
            </span>
            <h2 className="font-headline text-[28px] font-bold leading-tight text-light-primary text-balance md:text-[36px]">
              Let&apos;s Improve Your Property Operations.
            </h2>
            <p className="text-[15px] leading-relaxed text-light-on-surface-variant text-pretty">
              Whether you manage a growing short-term rental portfolio or need reliable remote
              operations support for guest escalations, disputes, and SOPs, share your operational
              priorities below.
            </p>
          </div>

          <div className="flex flex-col gap-4 rounded-md border border-light-outline-variant bg-light-surface-container-lowest p-6">
            <div className="flex items-start gap-4">
              <Globe className="mt-0.5 h-5 w-5 shrink-0 text-accent" aria-hidden="true" />
              <div className="flex flex-col gap-1">
                <span className="text-[14px] font-semibold text-light-on-surface">
                  Remote Coverage
                </span>
                <span className="text-[15px] leading-relaxed text-light-on-surface-variant">
                  Supporting US-based Airbnb hosts, North American PMCs, and international property
                  management businesses.
                </span>
              </div>
            </div>
            <div className="flex items-start gap-4">
              <Clock className="mt-0.5 h-5 w-5 shrink-0 text-accent" aria-hidden="true" />
              <div className="flex flex-col gap-1">
                <span className="text-[14px] font-semibold text-light-on-surface">
                  Engagement Focus
                </span>
                <span className="text-[15px] leading-relaxed text-light-on-surface-variant">
                  Independent Virtual Assistant &amp; Remote Operations Consulting.
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Right Form Column */}
        <div className="rounded-lg border border-light-outline-variant bg-light-surface-container-lowest p-6 md:p-8 lg:col-span-7">
          <form onSubmit={handleSubmit} className="flex flex-col gap-6" noValidate>
            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
              <label className="flex flex-col gap-1.5">
                <span className="text-[12px] font-semibold tracking-wide text-light-on-surface">
                  Full Name
                </span>
                <input
                  id="full-name"
                  name="fullName"
                  type="text"
                  required
                  value={form.fullName}
                  onChange={(e) => setForm((prev) => ({ ...prev, fullName: e.target.value }))}
                  placeholder="Your full name"
                  className="w-full rounded border border-light-outline-variant bg-light-surface-container-lowest px-4 py-2.5 text-[15px] text-light-on-surface placeholder:text-light-on-surface-variant/75 transition-colors duration-150 focus:border-light-primary focus:outline-none focus:ring-1 focus:ring-light-primary"
                />
              </label>

              <label className="flex flex-col gap-1.5">
                <span className="text-[12px] font-semibold tracking-wide text-light-on-surface">
                  Email Address
                </span>
                <div className="relative flex items-center">
                  <Mail
                    aria-hidden="true"
                    className="pointer-events-none absolute left-3 h-[18px] w-[18px] text-light-on-surface-variant"
                  />
                  <input
                    id="email-address"
                    name="email"
                    type="email"
                    required
                    inputMode="email"
                    value={form.email}
                    onChange={(e) => setForm((prev) => ({ ...prev, email: e.target.value }))}
                    placeholder="you@company.com"
                    className="w-full rounded border border-light-outline-variant bg-light-surface-container-lowest py-2.5 pl-10 pr-4 text-[15px] text-light-on-surface placeholder:text-light-on-surface-variant/75 transition-colors duration-150 focus:border-light-primary focus:outline-none focus:ring-1 focus:ring-light-primary"
                  />
                </div>
              </label>
            </div>

            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
              <label className="flex flex-col gap-1.5">
                <span className="text-[12px] font-semibold tracking-wide text-light-on-surface">
                  Company Name
                </span>
                <input
                  id="company-name"
                  name="companyName"
                  type="text"
                  value={form.companyName}
                  onChange={(e) => setForm((prev) => ({ ...prev, companyName: e.target.value }))}
                  placeholder="Property management company or portfolio"
                  className="w-full rounded border border-light-outline-variant bg-light-surface-container-lowest px-4 py-2.5 text-[15px] text-light-on-surface placeholder:text-light-on-surface-variant/75 transition-colors duration-150 focus:border-light-primary focus:outline-none focus:ring-1 focus:ring-light-primary"
                />
              </label>

              <label className="flex flex-col gap-1.5">
                <span className="text-[12px] font-semibold tracking-wide text-light-on-surface">
                  Type of Assistance Needed
                </span>
                <select
                  id="assistance-type"
                  name="assistanceType"
                  value={selectedAssistance}
                  onChange={(e) => onAssistanceChange(e.target.value)}
                  className="w-full rounded border border-light-outline-variant bg-light-surface-container-lowest px-4 py-2.5 text-[15px] text-light-on-surface transition-colors duration-150 focus:border-light-primary focus:outline-none focus:ring-1 focus:ring-light-primary"
                >
                  {ASSISTANCE_OPTIONS.map((option) => (
                    <option key={option} value={option}>
                      {option}
                    </option>
                  ))}
                </select>
              </label>
            </div>

            <label className="flex flex-col gap-1.5">
              <span className="text-[12px] font-semibold tracking-wide text-light-on-surface">
                Message
              </span>
              <textarea
                id="message"
                name="message"
                rows={4}
                required
                value={form.message}
                onChange={(e) => setForm((prev) => ({ ...prev, message: e.target.value }))}
                placeholder="Share your portfolio size, current operational bottlenecks, or areas where you need remote support..."
                className="w-full rounded border border-light-outline-variant bg-light-surface-container-lowest px-4 py-2.5 text-[15px] text-light-on-surface placeholder:text-light-on-surface-variant/75 transition-colors duration-150 focus:border-light-primary focus:outline-none focus:ring-1 focus:ring-light-primary"
              />
            </label>

            {feedback && (
              <div
                role="status"
                aria-live="polite"
                className={`flex flex-col gap-2 rounded px-4 py-4 text-[14px] leading-relaxed ${
                  feedback.type === 'error'
                    ? 'bg-light-error-container text-light-on-error-container'
                    : 'bg-accent-soft text-on-accent-soft'
                }`}
              >
                <div className="flex items-start gap-2.5">
                  {feedback.type === 'error' ? (
                    <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
                  ) : (
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-success" aria-hidden="true" />
                  )}
                  <span>{feedback.text}</span>
                </div>
                {feedback.type === 'success' && feedback.summary && (
                  <div className="pl-6">
                    <a
                      href={buildMailtoHref()}
                      className="inline-flex items-center gap-1.5 font-semibold text-light-primary underline underline-offset-4 hover:text-accent"
                    >
                      <Mail className="h-4 w-4" aria-hidden="true" />
                      Open directly in your email client
                    </a>
                  </div>
                )}
              </div>
            )}

            <div className="flex items-center justify-end">
              <button
                type="submit"
                className="inline-flex w-full items-center justify-center gap-2 rounded bg-light-primary px-8 py-3 text-[14px] font-semibold text-light-on-primary transition-colors duration-150 hover:bg-light-primary-container focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 sm:w-auto"
              >
                <span>Send Inquiry</span>
                <Send className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>
          </form>
        </div>
      </div>
    </section>
  );
}
