import type { ReactElement } from 'react';
import { Briefcase, CalendarCheck, MessageCircle, Video } from 'lucide-react';
import { siteConfig } from '../siteConfig';
import { Reveal } from './Reveal';
import { SectionHeading } from './SectionHeading';

const SERVICE_ICONS = [Briefcase, MessageCircle, CalendarCheck, Video];

export function ServicesSection(): ReactElement {
  return (
    <section
      id="servicos"
      className="bg-[#111111] text-[#FAF8F3] transition-colors duration-700 py-16 sm:py-20 lg:py-24"
    >
      <div className="max-w-[1180px] mx-auto px-5 sm:px-8">
        <div className="mb-12">
          <SectionHeading eyebrow="O que ofereço" title="Como posso ajudar" dark />
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {siteConfig.servicos.map((servico, index) => {
            const Icon = SERVICE_ICONS[index % SERVICE_ICONS.length];
            return (
              <Reveal key={`${servico.titulo}-${index}`} delayMs={index * 120}>
                <article className="h-full bg-[#1A1A1A] border border-[#2A2824] hover:border-[#B08D4A]/60 hover:-translate-y-1 hover:shadow-[0_14px_30px_rgba(0,0,0,0.35)] rounded-xl p-6 sm:p-7 transition-all duration-200 flex flex-col">
                  <div className="w-11 h-11 rounded-lg bg-[#111111] border border-[#2E2A23] flex items-center justify-center mb-5 shrink-0">
                    <Icon className="w-5 h-5 text-[#B08D4A] stroke-[1.7]" aria-hidden="true" />
                  </div>
                  <h3 className="text-lg font-semibold tracking-[-0.01em] text-[#FAF8F3] mb-2.5">
                    {servico.titulo}
                  </h3>
                  <p className="text-sm leading-[1.65] text-[#B8B2A6]">
                    {servico.descricao}
                  </p>
                </article>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
