import { useState, type ReactElement } from 'react';
import { ArrowRight, Layers } from 'lucide-react';
import { PROJECTS, type ProjectItem } from '../data/portfolio';

interface ProjectsSectionProps {
  onSelectProject: (project: ProjectItem) => void;
}

function ProjectCard({
  project,
  onSelect,
}: {
  project: ProjectItem;
  onSelect: () => void;
}): ReactElement {
  const [imgError, setImgError] = useState(false);

  return (
    <article className="bg-[#FAF8F4] border border-[#E5DFD3] hover:border-[#C9B997] rounded-[4px] overflow-hidden flex flex-col transition-colors duration-200">
      <button
        type="button"
        onClick={onSelect}
        className="w-full aspect-[16/10] bg-[#EAE4D8] overflow-hidden block cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#B09152]"
        aria-label={`Open case study for ${project.title}`}
      >
        {!imgError ? (
          <img
            src={project.image}
            alt={project.imageAlt}
            loading="lazy"
            referrerPolicy="no-referrer"
            onError={() => setImgError(true)}
            className="w-full h-full object-cover transition-transform duration-300 hover:scale-[1.03]"
          />
        ) : (
          <div className="w-full h-full bg-[#1C1B19] flex flex-col items-center justify-center p-6 text-center text-[#F3EFE7]">
            <Layers className="w-6 h-6 text-[#C4AD79] mb-2" aria-hidden="true" />
            <span className="font-serif text-base">{project.title}</span>
          </div>
        )}
      </button>

      <div className="p-6 flex flex-col flex-1 justify-between">
        <div>
          <h3 className="font-serif text-[20px] font-medium text-[#171717] mb-2">
            {project.title}
          </h3>
          <p className="text-[13.5px] leading-[1.6] text-[#5C5851]">
            {project.description}
          </p>
        </div>

        <div className="mt-6 pt-4 border-t border-[#ECE6DA] flex items-center justify-between gap-4">
          <span className="inline-block px-2.5 py-1 text-[11px] font-medium text-[#5C5851] bg-[#F5F1E9] border border-[#E2DDD3] rounded-[3px] whitespace-nowrap shrink-0">
            {project.stackLabel}
          </span>

          <button
            type="button"
            onClick={onSelect}
            className="inline-flex items-center gap-1.5 text-[12.5px] font-medium text-[#8B7036] hover:text-[#171717] transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#B09152]"
          >
            <span>View Project</span>
            <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
          </button>
        </div>
      </div>
    </article>
  );
}

export function ProjectsSection({ onSelectProject }: ProjectsSectionProps): ReactElement {
  return (
    <section
      id="projects"
      className="bg-[#F5F1E9] border-t border-[#E6E0D5]/80 pt-16 pb-20 lg:pt-20 lg:pb-24"
    >
      <div className="max-w-[1160px] mx-auto px-6 lg:px-10">
        <div className="text-center mb-12">
          <p className="text-[11px] font-medium uppercase tracking-[0.22em] text-[#8B7036] mb-2.5">
            FEATURED PROJECTS
          </p>
          <h2 className="font-serif text-[32px] sm:text-[36px] font-medium text-[#171717] tracking-[-0.01em]">
            Selected Work
          </h2>
          <div className="w-8 h-[1px] bg-[#B39356] mx-auto mt-3.5" aria-hidden="true" />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {PROJECTS.map((project) => (
            <ProjectCard
              key={project.id}
              project={project}
              onSelect={() => onSelectProject(project)}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
