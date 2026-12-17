import React, { useEffect } from 'react';
import { ExternalLink, X, CheckCircle2, Terminal } from 'lucide-react';
import { GitHubMark } from './SkillIcons';

export default function ProjectModal({ project, onClose }) {
  useEffect(() => {
    if (!project) return undefined;
    const handleKey = (e) => {
      if (e.key === 'Escape') onClose();
    };
    document.addEventListener('keydown', handleKey);
    document.body.style.overflow = 'hidden';
    return () => {
      document.removeEventListener('keydown', handleKey);
      document.body.style.overflow = '';
    };
  }, [project, onClose]);

  if (!project) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-labelledby="modal-project-title"
      onClick={onClose}
    >
      <div
        className="relative max-h-[90vh] w-full max-w-3xl overflow-y-auto rounded-2xl border border-white/10 bg-[#161A22] p-6 shadow-2xl sm:p-8"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="Close modal"
          className="absolute right-5 top-5 inline-flex h-9 w-9 items-center justify-center rounded-lg border border-white/10 bg-[#0F1115] text-slate-300 transition hover:border-[#F5B83D]/50 hover:text-white"
        >
          <X className="h-4 w-4" />
        </button>

        <div className="pr-10">
          <span className="font-mono text-xs uppercase tracking-[0.16em] text-[#F5B83D]">
            {project.subtitle}
          </span>
          <h3
            id="modal-project-title"
            className="mt-1 font-sans text-2xl font-bold text-white sm:text-3xl"
          >
            {project.title}
          </h3>
        </div>

        {project.screenshot && (
          <div className="mt-5 overflow-hidden rounded-xl border border-white/10 bg-[#0F1115]">
            <img
              src={project.screenshot}
              alt={`${project.title} application screenshot`}
              className="max-h-72 w-full object-cover object-top"
            />
          </div>
        )}

        <p className="mt-5 font-sans text-sm leading-relaxed text-slate-300 sm:text-base">
          {project.modal.overview}
        </p>

        <div className="mt-4 flex flex-wrap gap-2">
          {project.tags.map((tag) => (
            <span
              key={tag}
              className="rounded-md border border-white/10 bg-[#0F1115] px-2.5 py-1 font-mono text-xs text-slate-300"
            >
              {tag}
            </span>
          ))}
        </div>

        <div className="mt-6">
          <h4 className="font-mono text-xs uppercase tracking-[0.15em] text-slate-400">
            Architecture &amp; Key Details
          </h4>
          <ul className="mt-3 space-y-2.5">
            {project.modal.highlights.map((item) => (
              <li
                key={item}
                className="flex items-start gap-2.5 text-sm leading-relaxed text-slate-200"
              >
                <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#F5B83D]" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>

        {project.modal.formula && (
          <div className="mt-5 rounded-xl border border-[#F5B83D]/25 bg-[#0F1115] p-4">
            <div className="flex items-center gap-2 font-mono text-xs text-[#F5B83D]">
              <Terminal className="h-3.5 w-3.5" />
              <span>Scoring Formula</span>
            </div>
            <p className="mt-1.5 font-mono text-sm text-white">
              {project.modal.formula}
            </p>
            {project.modal.disclaimer && (
              <p className="mt-1 text-xs text-slate-400">
                Note: {project.modal.disclaimer}
              </p>
            )}
          </div>
        )}

        <div className="mt-7 flex flex-wrap items-center gap-3 border-t border-white/10 pt-5">
          {project.liveUrl && (
            <a
              href={project.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-lg bg-[#E8890C] px-4 py-2.5 font-sans text-sm font-semibold text-white transition hover:bg-[#f29518]"
            >
              <span>Live Site</span>
              <ExternalLink className="h-4 w-4" />
            </a>
          )}
          {project.sources.map((src) => (
            <a
              key={src.url}
              href={src.url}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-lg border border-white/15 bg-[#0F1115] px-4 py-2.5 font-sans text-sm font-medium text-slate-200 transition hover:border-[#F5B83D]/50 hover:text-white"
            >
              <GitHubMark className="h-4 w-4" />
              <span>{src.label}</span>
            </a>
          ))}
        </div>
      </div>
    </div>
  );
}
