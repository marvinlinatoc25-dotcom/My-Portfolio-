import { useEffect } from 'react';
import { X, CheckCircle2, ArrowRight, FileCheck2 } from 'lucide-react';
import type { FeaturedCaseStudy } from '../data/portfolioData';
import { SafeImage } from './SafeImage';

interface FeaturedCaseStudyModalProps {
  caseStudy: FeaturedCaseStudy | null;
  onClose: () => void;
  onInquire: (assistanceType: string) => void;
}

export function FeaturedCaseStudyModal({
  caseStudy,
  onClose,
  onInquire,
}: FeaturedCaseStudyModalProps) {
  useEffect(() => {
    if (!caseStudy) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);

    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [caseStudy, onClose]);

  if (!caseStudy) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="featured-case-study-title"
      onClick={onClose}
      className="animate-modal-backdrop fixed inset-0 z-50 flex items-center justify-center bg-light-primary/75 p-4 sm:p-6"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="animate-modal-panel flex max-h-[90vh] w-full max-w-4xl flex-col overflow-hidden rounded-lg border border-light-outline-variant bg-light-surface-container-lowest shadow-2xl"
      >
        {/* Top Header */}
        <div className="flex items-start justify-between gap-4 border-b border-light-primary-container bg-light-primary px-6 py-5 text-light-on-primary sm:px-8">
          <div className="flex flex-col gap-1.5">
            <span className="font-mono text-[12px] font-medium tracking-wide text-light-inverse-primary">
              {caseStudy.label} · {caseStudy.note}
            </span>
            <h2
              id="featured-case-study-title"
              className="font-headline text-[22px] font-bold leading-snug text-balance sm:text-[26px]"
            >
              {caseStudy.title}
            </h2>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close case study"
            className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded border border-accent bg-light-primary-container text-light-on-primary transition-colors duration-150 hover:bg-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-inverse-primary"
          >
            <X className="h-5 w-5" aria-hidden="true" />
          </button>
        </div>

        {/* Scrollable Case Study Content */}
        <div className="flex-1 overflow-y-auto px-6 py-6 sm:px-8 sm:py-8">
          <div className="flex flex-col gap-8">
            {/* Hero Summary & Visual */}
            <div className="grid grid-cols-1 gap-6 md:grid-cols-12 md:items-stretch">
              <div className="flex flex-col justify-between gap-4 rounded-md border border-light-outline-variant bg-light-surface p-5 md:col-span-6">
                <div className="flex flex-col gap-1.5">
                  <span className="text-[12px] font-semibold tracking-wide text-accent">
                    Primary Outcome
                  </span>
                  <span className="font-display text-[28px] font-bold leading-tight text-light-primary tabular-nums">
                    {caseStudy.heroMetric}
                  </span>
                  <p className="text-[14px] leading-relaxed text-light-on-surface-variant">
                    {caseStudy.heroSubtext}
                  </p>
                </div>

                <div className="border-t border-light-outline-variant pt-4 text-[13px] text-light-on-surface-variant">
                  <div className="flex flex-wrap gap-x-3 gap-y-1">
                    <span className="font-semibold text-light-on-surface">Role:</span>
                    <span>{caseStudy.overview.role}</span>
                  </div>
                  <div className="mt-1 flex flex-wrap gap-x-3 gap-y-1">
                    <span className="font-semibold text-light-on-surface">Platforms:</span>
                    <span>{caseStudy.overview.platform}</span>
                  </div>
                </div>
              </div>

              <div className="overflow-hidden rounded-md border border-light-outline-variant bg-light-primary md:col-span-6">
                <SafeImage
                  src={caseStudy.image}
                  alt={caseStudy.imageAlt}
                  fallbackTitle={caseStudy.imageFallbackTitle}
                  darkSurface
                  className="aspect-video h-full w-full object-cover"
                />
              </div>
            </div>

            {/* Outcome Metrics Row */}
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
              {caseStudy.metrics.map((metric) => (
                <div
                  key={metric.label}
                  className="flex flex-col gap-1 rounded-md border border-light-outline-variant bg-light-surface-container-lowest p-4"
                >
                  <span className="text-[12px] font-semibold text-accent">{metric.label}</span>
                  <span className="font-headline text-[22px] font-bold text-light-primary tabular-nums">
                    {metric.value}
                  </span>
                  <span className="text-[13px] leading-snug text-light-on-surface-variant">
                    {metric.detail}
                  </span>
                </div>
              ))}
            </div>

            {/* Context & Challenge */}
            <div className="grid grid-cols-1 gap-6 border-t border-light-outline-variant pt-6 md:grid-cols-2">
              <div className="flex flex-col gap-2">
                <h3 className="font-title text-[16px] font-semibold text-light-primary">
                  Operational Context
                </h3>
                <p className="text-[15px] leading-relaxed text-light-on-surface-variant">
                  {caseStudy.overview.context}
                </p>
              </div>
              <div className="flex flex-col gap-2">
                <h3 className="font-title text-[16px] font-semibold text-light-primary">
                  Core Challenge
                </h3>
                <p className="text-[15px] leading-relaxed text-light-on-surface-variant">
                  {caseStudy.overview.challenge}
                </p>
              </div>
            </div>

            {/* Execution Timeline */}
            <div className="flex flex-col gap-4 border-t border-light-outline-variant pt-6">
              <h3 className="font-title text-[17px] font-semibold text-light-primary">
                Investigation &amp; Execution Timeline
              </h3>
              <ol className="flex flex-col gap-3">
                {caseStudy.timeline.map((item) => (
                  <li
                    key={item.step}
                    className="grid grid-cols-1 gap-2 rounded-md border border-light-outline-variant bg-light-surface p-4 sm:grid-cols-12 sm:items-start sm:gap-4"
                  >
                    <div className="flex items-baseline gap-2.5 sm:col-span-4">
                      <span className="font-mono text-[12px] font-medium text-accent tabular-nums">
                        {item.step}.
                      </span>
                      <span className="text-[14px] font-semibold text-light-primary">
                        {item.title}
                      </span>
                    </div>
                    <p className="text-[14px] leading-relaxed text-light-on-surface-variant sm:col-span-8">
                      {item.detail}
                    </p>
                  </li>
                ))}
              </ol>
            </div>

            {/* Evidence & Preventative Safeguards */}
            <div className="grid grid-cols-1 gap-6 border-t border-light-outline-variant pt-6 md:grid-cols-2">
              <div className="flex flex-col gap-3">
                <h3 className="flex items-center gap-2 font-title text-[16px] font-semibold text-light-primary">
                  <FileCheck2 className="h-4 w-4 text-accent" aria-hidden="true" />
                  Documentation &amp; Evidence Compiled
                </h3>
                <ul className="flex flex-col gap-2.5">
                  {caseStudy.evidenceUsed.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-2.5 text-[14px] leading-relaxed text-light-on-surface-variant"
                    >
                      <CheckCircle2
                        className="mt-0.5 h-4 w-4 shrink-0 text-accent"
                        aria-hidden="true"
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="flex flex-col gap-3">
                <h3 className="flex items-center gap-2 font-title text-[16px] font-semibold text-light-primary">
                  <CheckCircle2 className="h-4 w-4 text-success" aria-hidden="true" />
                  Preventative Controls Added
                </h3>
                <ul className="flex flex-col gap-2.5">
                  {caseStudy.preventativeActions.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-2.5 text-[14px] leading-relaxed text-light-on-surface-variant"
                    >
                      <CheckCircle2
                        className="mt-0.5 h-4 w-4 shrink-0 text-success"
                        aria-hidden="true"
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {/* Final Outcome */}
            <div className="rounded-md bg-accent-soft px-5 py-4 text-on-accent-soft">
              <span className="text-[12px] font-semibold tracking-wide text-accent">
                Verified Resolution
              </span>
              <p className="mt-1 text-[15px] leading-relaxed">{caseStudy.outcome}</p>
            </div>
          </div>
        </div>

        {/* Footer Actions */}
        <div className="flex flex-wrap items-center justify-between gap-4 border-t border-light-outline-variant bg-light-surface-container-low px-6 py-4 sm:px-8">
          <button
            type="button"
            onClick={onClose}
            className="inline-flex items-center justify-center rounded border border-light-outline-variant bg-light-surface-container-lowest px-5 py-2.5 text-[14px] font-semibold text-light-on-surface transition-colors duration-150 hover:border-accent hover:bg-light-surface"
          >
            Back to Portfolio
          </button>

          <button
            type="button"
            onClick={() => onInquire(caseStudy.assistanceValue)}
            className="inline-flex items-center justify-center gap-2 rounded bg-light-primary px-6 py-2.5 text-[14px] font-semibold text-light-on-primary transition-colors duration-150 hover:bg-light-primary-container focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2"
          >
            <span>Discuss Similar Support</span>
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>
      </div>
    </div>
  );
}
