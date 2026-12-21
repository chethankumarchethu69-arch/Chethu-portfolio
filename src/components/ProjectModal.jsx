import { useEffect, useRef } from 'react';
import { ArrowUpRight, Github, X } from 'lucide-react';

const FOCUSABLE_SELECTOR =
  'a[href], button:not([disabled]), textarea:not([disabled]), input:not([disabled]), [tabindex]:not([tabindex="-1"])';

export default function ProjectModal({ project, onClose }) {
  const dialogRef = useRef(null);
  const closeButtonRef = useRef(null);
  const previousFocusRef = useRef(null);

  useEffect(() => {
    if (!project) return undefined;

    previousFocusRef.current = document.activeElement;
    const originalOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    requestAnimationFrame(() => {
      closeButtonRef.current?.focus();
    });

    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        event.preventDefault();
        onClose();
        return;
      }

      if (event.key === 'Tab' && dialogRef.current) {
        const focusable = Array.from(dialogRef.current.querySelectorAll(FOCUSABLE_SELECTOR));
        if (focusable.length === 0) return;

        const first = focusable[0];
        const last = focusable[focusable.length - 1];

        if (event.shiftKey && document.activeElement === first) {
          event.preventDefault();
          last.focus();
        } else if (!event.shiftKey && document.activeElement === last) {
          event.preventDefault();
          first.focus();
        }
      }
    };

    window.addEventListener('keydown', handleKeyDown);

    return () => {
      document.body.style.overflow = originalOverflow;
      window.removeEventListener('keydown', handleKeyDown);
      if (previousFocusRef.current instanceof HTMLElement) {
        previousFocusRef.current.focus();
      }
    };
  }, [project, onClose]);

  if (!project) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4 backdrop-blur-sm sm:p-6"
      role="dialog"
      aria-modal="true"
      aria-labelledby="project-modal-title"
      aria-describedby="project-modal-summary"
      onClick={onClose}
    >
      <div
        ref={dialogRef}
        className="relative max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-2xl border border-white/[0.14] bg-[#111115] p-5 shadow-2xl sm:p-8"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-4 border-b border-white/[0.08] pb-5">
          <div>
            <div className="flex flex-wrap items-center gap-2.5 font-mono text-xs text-[#ABA9A0]">
              <span style={{ color: project.accent }}>{project.index}</span>
              <span aria-hidden="true">/</span>
              <span>{project.category}</span>
              <span aria-hidden="true">·</span>
              <span>{project.year}</span>
            </div>
            <h3
              id="project-modal-title"
              className="mt-2 text-2xl font-semibold tracking-tight text-[#F4F3EF]"
            >
              {project.title}
            </h3>
          </div>

          <button
            ref={closeButtonRef}
            type="button"
            onClick={onClose}
            className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-white/[0.12] bg-[#17171D] text-[#ABA9A0] transition-colors hover:border-[#E2B97F]/50 hover:text-[#F4F3EF]"
            aria-label="Close project details"
          >
            <X className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>

        <div className="mt-6 space-y-6">
          <p id="project-modal-summary" className="text-base leading-relaxed text-[#F4F3EF]/90">
            {project.tagline}
          </p>

          <div className="grid gap-4 sm:grid-cols-2">
            <div className="rounded-xl border border-white/[0.08] bg-[#0D0D11] p-4">
              <h4 className="font-mono text-[11px] uppercase tracking-[0.16em] text-[#E2B97F]">
                Problem Statement
              </h4>
              <p className="mt-2 text-sm leading-relaxed text-[#ABA9A0]">{project.problem}</p>
            </div>
            <div className="rounded-xl border border-white/[0.08] bg-[#0D0D11] p-4">
              <h4 className="font-mono text-[11px] uppercase tracking-[0.16em] text-[#E2B97F]">
                Approach &amp; Implementation
              </h4>
              <p className="mt-2 text-sm leading-relaxed text-[#ABA9A0]">{project.approach}</p>
            </div>
          </div>

          <div>
            <h4 className="font-mono text-[11px] uppercase tracking-[0.16em] text-[#ABA9A0]">
              Key Details
            </h4>
            <ul className="mt-3 space-y-2.5">
              {project.highlights.map((item) => (
                <li key={item} className="flex items-start gap-2.5 text-sm leading-relaxed text-[#F4F3EF]/90">
                  <span
                    className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full"
                    style={{ backgroundColor: project.accent }}
                    aria-hidden="true"
                  />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="font-mono text-[11px] uppercase tracking-[0.16em] text-[#ABA9A0]">
              Technologies Used
            </h4>
            <div className="mt-3 flex flex-wrap gap-2">
              {project.stack.map((tech) => (
                <span
                  key={tech}
                  className="rounded-full border border-white/[0.1] bg-[#17171D] px-3 py-1 font-mono text-xs text-[#F4F3EF]/90"
                >
                  {tech}
                </span>
              ))}
            </div>
          </div>
        </div>

        <div className="mt-8 flex flex-col-reverse gap-3 border-t border-white/[0.08] pt-5 sm:flex-row sm:flex-wrap sm:items-center sm:justify-end">
          {project.githubUrl ? (
            <a
              href={project.githubUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex min-h-[42px] items-center gap-2 rounded-full border border-white/[0.14] bg-[#17171D] px-5 py-2 text-xs font-medium text-[#F4F3EF] transition-colors hover:border-[#E2B97F]/60"
            >
              <Github className="h-3.5 w-3.5" aria-hidden="true" />
              <span>View Source</span>
            </a>
          ) : (
            <span className="inline-flex min-h-[42px] items-center gap-2 rounded-full border border-dashed border-white/[0.14] bg-[#17171D]/60 px-4 py-2 font-mono text-xs text-[#ABA9A0]">
              <Github className="h-3.5 w-3.5" aria-hidden="true" />
              <span>{project.githubPlaceholder}</span>
            </span>
          )}

          {project.liveUrl ? (
            <a
              href={project.liveUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex min-h-[42px] items-center gap-1.5 rounded-full bg-[#E2B97F] px-5 py-2 text-xs font-semibold text-[#0A0A0C] transition-opacity hover:opacity-90"
            >
              <span>Open Demo</span>
              <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
            </a>
          ) : (
            <span className="inline-flex min-h-[42px] items-center gap-1.5 rounded-full border border-dashed border-[#E2B97F]/40 px-4 py-2 font-mono text-xs text-[#E2B97F]/90">
              <span>{project.livePlaceholder}</span>
            </span>
          )}
        </div>
      </div>
    </div>
  );
}
