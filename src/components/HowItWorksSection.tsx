import type { ReactElement } from 'react';
import { Globe, MapPin } from 'lucide-react';
import { siteConfig } from '../siteConfig';
import { Reveal } from './Reveal';
import { SectionHeading } from './SectionHeading';

export function HowItWorksSection(): ReactElement {
  return (
    <section
      id="como-funciona"
      className="bg-[#F5F0E8] transition-colors duration-700 py-16 sm:py-20 lg:py-24"
    >
      <div className="max-w-[1180px] mx-auto px-5 sm:px-8">
        <div className="mb-12">
          <SectionHeading eyebrow="Passo a passo" title="Como funciona o atendimento" />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {siteConfig.passosAtendimento.map((passo, index) => (
            <Reveal key={passo.titulo} delayMs={index * 120}>
              <div className="h-full bg-[#FAF8F3] border border-[#E5DFD3] rounded-xl p-6 sm:p-7 shadow-[0_4px_16px_rgba(26,26,26,0.03)] hover:-translate-y-1 hover:shadow-[0_12px_28px_rgba(26,26,26,0.08)] transition-all duration-200">
                <div className="w-10 h-10 rounded-lg bg-[#F5F0E8] border border-[#E5DFD3] flex items-center justify-center text-sm font-bold text-[#B08D4A] tabular-nums mb-5">
                  {index + 1}
                </div>
                <h3 className="text-lg font-semibold tracking-[-0.01em] text-[#1A1A1A] mb-2.5">
                  {passo.titulo}
                </h3>
                <p className="text-sm leading-[1.65] text-[#6B6B6B]">
                  {passo.descricao}
                </p>
              </div>
            </Reveal>
          ))}
        </div>

        <Reveal delayMs={240} className="mt-8">
          <div className="bg-[#FAF8F3] border border-[#E5DFD3] rounded-xl px-6 py-4 flex flex-wrap items-center justify-center gap-3 text-center">
            <div className="flex items-center gap-2 text-[#B08D4A]">
              <MapPin className="w-4 h-4 shrink-0" aria-hidden="true" />
              <Globe className="w-4 h-4 shrink-0" aria-hidden="true" />
            </div>
            <p className="text-sm font-medium text-[#1A1A1A]">
              {siteConfig.modalidadeAtendimento}
            </p>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
