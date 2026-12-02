import { useEffect, type ReactElement } from 'react';
import { Check, X } from 'lucide-react';
import { EXPERIENCE_TIMELINE, type ProjectItem } from '../data/portfolio';

export function ProjectModal({
  project,
  onClose,
  onDiscussProject,
}: {
  project: ProjectItem | null;
  onClose: () => void;
  onDiscussProject: (projectTitle: string) => void;
}): ReactElement | null {
  useEffect(() => {
    if (!project) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [project, onClose]);

  if (!project) return null;

  return (
    <div
      className="fixed inset-0 z-50 bg-black/65 backdrop-blur-xs flex items-center justify-center p-4 sm:p-6"
      role="dialog"
      aria-modal="true"
      aria-labelledby="project-modal-title"
      onClick={onClose}
    >
      <div
        className="bg-[#FAF8F4] text-[#171717] border border-[#DDD5C5] rounded-[4px] max-w-[740px] w-full max-h-[90vh] overflow-y-auto shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between px-6 py-4 border-b border-[#E6E0D5]">
          <div className="flex items-center gap-2 text-[12px] text-[#6E695F]">
            <span>{project.client}</span>
            <span aria-hidden="true">·</span>
            <span>{project.year}</span>
            <span aria-hidden="true">·</span>
            <span>{project.stackLabel}</span>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close project details"
            className="w-8 h-8 flex items-center justify-center text-[#5C5851] hover:text-[#171717] hover:bg-[#EDE7DA] rounded-[3px] transition-colors cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="p-6 sm:p-8">
          <div className="aspect-[16/9] w-full bg-[#EAE4D8] border border-[#E5DFD3] rounded-[3px] overflow-hidden mb-6">
            <img
              src={project.image}
              alt={project.imageAlt}
              referrerPolicy="no-referrer"
              className="w-full h-full object-cover"
            />
          </div>

          <h3 id="project-modal-title" className="font-serif text-2xl sm:text-3xl font-medium text-[#171717]">
            {project.title}
          </h3>
          <p className="text-[13px] text-[#8B7036] font-medium mt-1">{project.role}</p>

          <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 gap-6">
            <div>
              <h4 className="text-[11px] font-medium uppercase tracking-[0.18em] text-[#8B7036] mb-2">
                Challenge
              </h4>
              <p className="text-[13.5px] leading-[1.65] text-[#5C5851]">{project.challenge}</p>
            </div>
            <div>
              <h4 className="text-[11px] font-medium uppercase tracking-[0.18em] text-[#8B7036] mb-2">
                Solution
              </h4>
              <p className="text-[13.5px] leading-[1.65] text-[#5C5851]">{project.solution}</p>
            </div>
          </div>

          <div className="mt-6 pt-6 border-t border-[#E6E0D5] grid grid-cols-1 sm:grid-cols-2 gap-6">
            <div>
              <h4 className="text-[11px] font-medium uppercase tracking-[0.18em] text-[#8B7036] mb-2.5">
                Key Deliverables
              </h4>
              <ul className="space-y-2">
                {project.deliverables.map((item) => (
                  <li key={item} className="flex items-center gap-2 text-[13px] text-[#3A3834]">
                    <Check className="w-3.5 h-3.5 text-[#B09152] shrink-0" aria-hidden="true" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h4 className="text-[11px] font-medium uppercase tracking-[0.18em] text-[#8B7036] mb-2.5">
                Measured Outcomes
              </h4>
              <ul className="space-y-2">
                {project.metrics.map((metric) => (
                  <li key={metric} className="text-[13px] font-medium text-[#171717] tabular-nums">
                    {metric}
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="mt-8 flex flex-wrap items-center justify-end gap-3">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 text-[12.5px] font-medium text-[#5C5851] border border-[#DDD5C5] hover:bg-[#EFEAE0] rounded-[3px] transition-colors cursor-pointer"
            >
              Close
            </button>
            <button
              type="button"
              onClick={() => {
                onClose();
                onDiscussProject(`a project similar to ${project.title}`);
              }}
              className="px-5 py-2 text-[12.5px] font-medium text-[#FAF8F4] bg-[#B09152] hover:bg-[#9B7E43] rounded-[3px] transition-colors cursor-pointer"
            >
              Discuss Similar Project
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

export function AboutModal({
  open,
  onClose,
  onContactClick,
}: {
  open: boolean;
  onClose: () => void;
  onContactClick: () => void;
}): ReactElement | null {
  useEffect(() => {
    if (!open) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [open, onClose]);

  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-50 bg-black/65 backdrop-blur-xs flex items-center justify-center p-4 sm:p-6"
      role="dialog"
      aria-modal="true"
      aria-labelledby="about-modal-title"
      onClick={onClose}
    >
      <div
        className="bg-[#FAF8F4] text-[#171717] border border-[#DDD5C5] rounded-[4px] max-w-[660px] w-full max-h-[90vh] overflow-y-auto shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between px-6 py-4 border-b border-[#E6E0D5]">
          <p className="text-[11px] font-medium uppercase tracking-[0.2em] text-[#8B7036]">
            BIOGRAPHY &amp; EXPERIENCE
          </p>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close biography modal"
            className="w-8 h-8 flex items-center justify-center text-[#5C5851] hover:text-[#171717] hover:bg-[#EDE7DA] rounded-[3px] transition-colors cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="p-6 sm:p-8">
          <h3 id="about-modal-title" className="font-serif text-2xl sm:text-3xl font-medium text-[#171717]">
            Arjun Dev
          </h3>
          <p className="text-[13px] text-[#5C5851] mt-1">
            Full-Stack Software Developer · Bangalore, India
          </p>

          <p className="mt-5 text-[14px] leading-[1.7] text-[#4B4842]">
            Over the past 5+ years, I have helped startups and established product teams ship
            resilient web applications—balancing maintainable server-side engineering with refined,
            accessible user interfaces.
          </p>

          <div className="mt-7 pt-6 border-t border-[#E6E0D5] space-y-5">
            <h4 className="text-[11px] font-medium uppercase tracking-[0.18em] text-[#8B7036]">
              Experience Timeline
            </h4>
            {EXPERIENCE_TIMELINE.map((entry) => (
              <div key={entry.period} className="pb-4 border-b border-[#ECE6DA] last:border-b-0 last:pb-0">
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <p className="font-serif text-[17px] font-medium text-[#171717]">{entry.role}</p>
                  <span className="text-[12px] text-[#8B7036] tabular-nums">{entry.period}</span>
                </div>
                <p className="text-[12.5px] font-medium text-[#5C5851] mt-0.5">{entry.company}</p>
                <p className="text-[13px] leading-[1.6] text-[#5C5851] mt-1.5">{entry.summary}</p>
              </div>
            ))}
          </div>

          <div className="mt-7 flex items-center justify-end gap-3">
            <a
              href="/Arjun_Dev_CV.pdf"
              download="Arjun_Dev_CV.pdf"
              className="px-4 py-2 text-[12.5px] font-medium text-[#5C5851] border border-[#DDD5C5] hover:bg-[#EFEAE0] rounded-[3px] transition-colors"
            >
              Download CV
            </a>
            <button
              type="button"
              onClick={() => {
                onClose();
                onContactClick();
              }}
              className="px-5 py-2 text-[12.5px] font-medium text-[#FAF8F4] bg-[#B09152] hover:bg-[#9B7E43] rounded-[3px] transition-colors cursor-pointer"
            >
              Get in Touch
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
