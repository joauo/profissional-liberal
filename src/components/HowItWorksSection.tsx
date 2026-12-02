import type { ReactElement } from 'react';
import { Globe, MapPin } from 'lucide-react';
import { siteConfig } from '../siteConfig';
import { Reveal } from './Reveal';

export function HowItWorksSection(): ReactElement {
  return (
    <section id="como-funciona" className="bg-[#F5F0E8] py-16 sm:py-20 lg:py-24">
      <div className="max-w-[1180px] mx-auto px-5 sm:px-8">
        <Reveal className="text-center max-w-[580px] mx-auto mb-12">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#B08D4A] mb-3">
            Passo a passo
          </p>
          <h2 className="text-[28px] sm:text-[34px] font-semibold tracking-[-0.02em] text-[#1A1A1A]">
            Como funciona o atendimento
          </h2>
          <div className="w-10 h-[2px] bg-[#B08D4A] mx-auto mt-4 rounded-full" aria-hidden="true" />
        </Reveal>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {siteConfig.passosAtendimento.map((passo, index) => (
            <Reveal key={passo.numero} delayMs={index * 70}>
              <div className="h-full bg-[#FAF8F3] border border-[#E5DFD3] rounded-xl p-6 sm:p-7 shadow-[0_4px_16px_rgba(26,26,26,0.03)]">
                <div className="w-10 h-10 rounded-lg bg-[#F5F0E8] border border-[#E5DFD3] flex items-center justify-center text-sm font-bold text-[#B08D4A] tabular-nums mb-5">
                  {index + 1}.
                </div>
                <h3 className="text-lg font-semibold tracking-[-0.01em] text-[#1A1A1A] mb-2.5">
                  {index + 1}. {passo.titulo}
                </h3>
                <p className="text-sm leading-[1.65] text-[#6B6B6B]">
                  {passo.descricao}
                </p>
              </div>
            </Reveal>
          ))}
        </div>

        <Reveal delayMs={120} className="mt-8">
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
