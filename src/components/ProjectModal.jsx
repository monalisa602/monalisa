import { useEffect } from 'react';
import { ArrowLeft, ArrowRight, CheckCircle2, Layers, X } from 'lucide-react';
import { ProjectMockup } from './ProjectMockups';

export default function ProjectModal({ project, onClose, onSelectPrev, onSelectNext }) {
  useEffect(() => {
    if (!project) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const onKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowLeft') onSelectPrev();
      if (e.key === 'ArrowRight') onSelectNext();
    };
    window.addEventListener('keydown', onKeyDown);

    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [project, onClose, onSelectPrev, onSelectNext]);

  if (!project) return null;

  return (
    <div
      className="no-print fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-black/75 backdrop-blur-md"
      role="dialog"
      aria-modal="true"
      aria-labelledby="project-modal-title"
      onClick={onClose}
    >
      <div
        className="modal-in relative w-full max-w-2xl max-h-[90vh] overflow-y-auto rounded-2xl border border-violet-500/35 bg-[#0c0716]/95 shadow-[0_28px_80px_rgba(0,0,0,0.85),0_0_48px_rgba(124,58,237,0.28)] p-5 sm:p-7"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Top bar */}
        <div className="flex items-start justify-between gap-4 mb-5">
          <div>
            <div className="flex flex-wrap items-center gap-2 mb-2">
              <span className="font-mono text-xs font-semibold text-[var(--accent)]">
                PROJECT {project.number}
              </span>
              <span className="text-[var(--border-strong)]">•</span>
              <span className="font-mono text-xs text-[var(--ink-muted)]">
                {project.platform}
              </span>
            </div>
            <h2
              id="project-modal-title"
              className="text-xl sm:text-2xl font-extrabold tracking-tight text-[var(--ink)]"
            >
              {project.title}
            </h2>
            <p className="text-sm text-[var(--ink-muted)] mt-1">{project.organization}</p>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close project details"
            className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-[var(--border)] bg-[var(--bg-subtle)] text-[var(--ink-secondary)] hover:text-[var(--ink)] hover:border-[var(--border-strong)] transition-colors cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Mockup Preview */}
        <div className="mb-6">
          <ProjectMockup type={project.mockupType} />
        </div>

        {/* Summary */}
        <p className="text-sm sm:text-[15px] leading-relaxed text-[var(--ink-secondary)] mb-6">
          {project.summary}
        </p>

        {/* Role & Outcome */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-6">
          <div className="rounded-xl border border-[var(--border)] bg-[var(--bg-subtle)] p-3.5">
            <p className="font-mono text-[10px] uppercase tracking-wider text-[var(--ink-muted)] mb-1">
              Role
            </p>
            <p className="text-sm font-semibold text-[var(--ink)]">{project.role}</p>
          </div>
          <div className="rounded-xl border border-[var(--border)] bg-[var(--bg-subtle)] p-3.5">
            <p className="font-mono text-[10px] uppercase tracking-wider text-[var(--ink-muted)] mb-1">
              Key Focus
            </p>
            <p className="text-xs leading-relaxed text-[var(--ink-secondary)]">{project.outcome}</p>
          </div>
        </div>

        {/* Contributions */}
        <div className="mb-6">
          <h3 className="font-mono text-xs font-semibold uppercase tracking-wider text-[var(--ink-muted)] mb-3">
            Key Contributions
          </h3>
          <ul className="space-y-2.5">
            {project.highlights.map((bullet, idx) => (
              <li key={idx} className="flex items-start gap-2.5 text-sm text-[var(--ink-secondary)]">
                <CheckCircle2 className="w-4 h-4 text-[var(--accent)] shrink-0 mt-0.5" />
                <span>{bullet}</span>
              </li>
            ))}
          </ul>
        </div>

        {/* Modules & Stack */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-5 border-t border-[var(--border)]">
          <div>
            <p className="flex items-center gap-1.5 font-mono text-[11px] font-semibold uppercase tracking-wider text-[var(--ink-muted)] mb-2.5">
              <Layers className="w-3.5 h-3.5" />
              Modules / Areas
            </p>
            <div className="flex flex-wrap gap-1.5">
              {project.modules.map((m) => (
                <span
                  key={m}
                  className="rounded-lg bg-[var(--accent-soft)] px-2.5 py-1 text-xs font-medium text-[var(--accent)]"
                >
                  {m}
                </span>
              ))}
            </div>
          </div>
          <div>
            <p className="font-mono text-[11px] font-semibold uppercase tracking-wider text-[var(--ink-muted)] mb-2.5">
              Tech Stack
            </p>
            <div className="flex flex-wrap gap-1.5">
              {project.tech.map((t) => (
                <span
                  key={t}
                  className="rounded-lg border border-[var(--border)] bg-[var(--bg-subtle)] px-2.5 py-1 font-mono text-xs text-[var(--ink-secondary)]"
                >
                  {t}
                </span>
              ))}
            </div>
          </div>
        </div>

        {/* Footer nav */}
        <div className="mt-7 pt-4 border-t border-[var(--border)] flex items-center justify-between">
          <button
            type="button"
            onClick={onSelectPrev}
            className="inline-flex items-center gap-1.5 rounded-xl border border-[var(--border)] px-3.5 py-2 text-xs font-semibold text-[var(--ink-secondary)] hover:text-[var(--ink)] hover:border-[var(--border-strong)] transition-colors cursor-pointer"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            Previous
          </button>
          <button
            type="button"
            onClick={onSelectNext}
            className="btn-violet inline-flex items-center gap-1.5 rounded-xl px-4 py-2 text-xs font-semibold cursor-pointer"
          >
            Next Project
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>
    </div>
  );
}
