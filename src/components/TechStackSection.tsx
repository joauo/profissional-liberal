import type { ReactElement } from 'react';
import { TECHNOLOGIES } from '../data/portfolio';
import { TechLogo } from './TechIcons';

export function TechStackSection(): ReactElement {
  return (
    <section id="tech-stack" className="bg-[#F5F1E9] pt-20 pb-16 lg:pt-24 lg:pb-20">
      <div className="max-w-[1160px] mx-auto px-6 lg:px-10">
        <div className="text-center mb-12">
          <p className="text-[11px] font-medium uppercase tracking-[0.22em] text-[#8B7036] mb-2.5">
            TECH STACK
          </p>
          <h2 className="font-serif text-[32px] sm:text-[36px] font-medium text-[#171717] tracking-[-0.01em]">
            Technologies I Work With
          </h2>
          <div className="w-8 h-[1px] bg-[#B39356] mx-auto mt-3.5" aria-hidden="true" />
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-5 lg:grid-cols-10 gap-y-8 gap-x-4 items-center justify-items-center">
          {TECHNOLOGIES.map((tech) => (
            <div
              key={tech.id}
              className="flex flex-col items-center gap-3 text-center group"
            >
              <div className="w-11 h-11 flex items-center justify-center transition-transform duration-150 group-hover:-translate-y-0.5">
                <TechLogo id={tech.id} />
              </div>
              <span className="text-[12px] font-medium text-[#3A3834] whitespace-nowrap">
                {tech.name}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
