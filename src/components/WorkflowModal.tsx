import { useEffect } from 'react';
import { X, ArrowRight } from 'lucide-react';
import type { DemoWorkflow } from '../data/portfolioData';

interface WorkflowModalProps {
  workflow: DemoWorkflow | null;
  onClose: () => void;
  onDiscuss: (assistanceType: string) => void;
}

export function WorkflowModal({ workflow, onClose, onDiscuss }: WorkflowModalProps) {
  useEffect(() => {
    if (!workflow) return;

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
  }, [workflow, onClose]);

  if (!workflow) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="workflow-modal-title"
      onClick={onClose}
      className="animate-modal-backdrop fixed inset-0 z-50 flex items-center justify-center bg-light-primary/75 p-4"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="animate-modal-panel flex w-full max-w-xl flex-col gap-6 rounded-lg border border-light-outline-variant bg-light-surface-container-lowest p-6 shadow-2xl sm:p-8"
      >
        <div className="flex items-start justify-between gap-4">
          <div className="flex flex-col gap-1">
            <span className="font-mono text-[12px] font-medium tracking-wide text-accent">
              Sample Demonstration · {workflow.code}
            </span>
            <h3
              id="workflow-modal-title"
              className="font-headline text-[22px] font-semibold leading-snug text-light-primary sm:text-[24px]"
            >
              {workflow.title}
            </h3>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close workflow details"
            className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded border border-light-outline-variant bg-light-surface-container-lowest text-light-on-surface transition-colors duration-150 hover:border-accent hover:bg-light-surface-container-low focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
          >
            <X className="h-5 w-5" aria-hidden="true" />
          </button>
        </div>

        <div className="flex flex-col gap-5">
          <div className="flex flex-col gap-1.5">
            <span className="text-[12px] font-semibold tracking-wide text-light-on-surface">
              Operational Scenario
            </span>
            <p className="text-[15px] leading-relaxed text-light-on-surface-variant">
              {workflow.scenario}
            </p>
          </div>

          <div className="flex flex-col gap-2">
            <span className="text-[12px] font-semibold tracking-wide text-light-on-surface">
              Structured Process
            </span>
            <ol className="flex flex-col gap-2">
              {workflow.steps.map((step, index) => (
                <li
                  key={step}
                  className="flex items-start gap-2.5 text-[15px] leading-relaxed text-light-on-surface-variant"
                >
                  <span className="mt-0.5 font-mono text-[12px] font-medium text-accent tabular-nums">
                    {index + 1}.
                  </span>
                  <span>{step}</span>
                </li>
              ))}
            </ol>
          </div>

          <div className="flex flex-col gap-1.5">
            <span className="text-[12px] font-semibold tracking-wide text-light-on-surface">
              Key Deliverable
            </span>
            <p className="text-[14px] text-light-on-surface-variant">{workflow.deliverable}</p>
          </div>

          <div className="flex flex-col gap-1.5">
            <span className="text-[12px] font-semibold tracking-wide text-light-on-surface">
              Tools Applied
            </span>
            <p className="font-mono text-[12px] font-medium tracking-wide text-accent">
              {workflow.tools.join(' · ')}
            </p>
          </div>
        </div>

        <div className="flex flex-wrap items-center justify-end gap-3 border-t border-light-outline-variant pt-4">
          <button
            type="button"
            onClick={onClose}
            className="inline-flex items-center justify-center rounded border border-light-outline-variant bg-light-surface-container-lowest px-4 py-2.5 text-[14px] font-semibold text-light-on-surface transition-colors duration-150 hover:bg-light-surface-container-low"
          >
            Close
          </button>
          <button
            type="button"
            onClick={() => onDiscuss(workflow.assistanceValue)}
            className="inline-flex items-center justify-center gap-2 rounded bg-light-primary px-6 py-2.5 text-[14px] font-semibold text-light-on-primary transition-colors duration-150 hover:bg-light-primary-container focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2"
          >
            <span>Discuss This Workflow</span>
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>
      </div>
    </div>
  );
}
