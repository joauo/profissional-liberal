import type { ReactElement } from 'react';
import { Award, MapPin, ShieldCheck, User } from 'lucide-react';
import { getLocalizacaoResumo, siteConfig } from '../siteConfig';
import { AnimatedExperience } from './AnimatedExperience';
import { Reveal } from './Reveal';
import { SectionHeading } from './SectionHeading';

export function AboutSection(): ReactElement {
  const hasExperiencia = siteConfig.anosExperiencia.trim().length > 0;
  const hasRegistro = siteConfig.registro.trim().length > 0;

  return (
    <section
      id="sobre"
      className="bg-[#FAF8F3] transition-colors duration-700 border-y border-[#E5DFD3] py-16 sm:py-20 lg:py-24"
    >
      <div className="max-w-[1180px] mx-auto px-5 sm:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
          <Reveal className="lg:col-span-6">
            <SectionHeading eyebrow="Apresentação" title="Sobre mim" align="left" />
            <p className="mt-5 text-[15px] leading-[1.75] text-[#6B6B6B] max-w-[540px]">
              {siteConfig.sobre}
            </p>
          </Reveal>

          <Reveal delayMs={120} className="lg:col-span-6 grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="bg-[#F5F0E8] border border-[#E5DFD3] rounded-xl p-5 flex items-start gap-3.5 shadow-[0_2px_10px_rgba(26,26,26,0.03)] hover:-translate-y-1 hover:shadow-[0_10px_24px_rgba(26,26,26,0.07)] transition-all duration-200">
              <div className="w-9 h-9 rounded-lg bg-[#FAF8F3] border border-[#E5DFD3] flex items-center justify-center shrink-0">
                <User className="w-4 h-4 text-[#B08D4A]" aria-hidden="true" />
              </div>
              <div className="min-w-0">
                <p className="text-[11px] font-semibold uppercase tracking-[0.12em] text-[#6B6B6B]">
                  Nome
                </p>
                <p className="mt-1 text-sm font-semibold text-[#1A1A1A] break-words">
                  {siteConfig.nome}
                </p>
              </div>
            </div>

            <div className="bg-[#F5F0E8] border border-[#E5DFD3] rounded-xl p-5 flex items-start gap-3.5 shadow-[0_2px_10px_rgba(26,26,26,0.03)] hover:-translate-y-1 hover:shadow-[0_10px_24px_rgba(26,26,26,0.07)] transition-all duration-200">
              <div className="w-9 h-9 rounded-lg bg-[#FAF8F3] border border-[#E5DFD3] flex items-center justify-center shrink-0">
                <MapPin className="w-4 h-4 text-[#B08D4A]" aria-hidden="true" />
              </div>
              <div className="min-w-0">
                <p className="text-[11px] font-semibold uppercase tracking-[0.12em] text-[#6B6B6B]">
                  Localização
                </p>
                <p className="mt-1 text-sm font-semibold text-[#1A1A1A] break-words">
                  {getLocalizacaoResumo()}
                </p>
              </div>
            </div>

            {hasExperiencia && (
              <div className="bg-[#F5F0E8] border border-[#E5DFD3] rounded-xl p-5 flex items-start gap-3.5 shadow-[0_2px_10px_rgba(26,26,26,0.03)] hover:-translate-y-1 hover:shadow-[0_10px_24px_rgba(26,26,26,0.07)] transition-all duration-200">
                <div className="w-9 h-9 rounded-lg bg-[#FAF8F3] border border-[#E5DFD3] flex items-center justify-center shrink-0">
                  <Award className="w-4 h-4 text-[#B08D4A]" aria-hidden="true" />
                </div>
                <div className="min-w-0">
                  <p className="text-[11px] font-semibold uppercase tracking-[0.12em] text-[#6B6B6B]">
                    Experiência
                  </p>
                  <p className="mt-1 text-sm font-semibold text-[#1A1A1A]">
                    <AnimatedExperience value={siteConfig.anosExperiencia} suffixText=" anos" />
                  </p>
                </div>
              </div>
            )}

            {hasRegistro && (
              <div className="bg-[#F5F0E8] border border-[#E5DFD3] rounded-xl p-5 flex items-start gap-3.5 shadow-[0_2px_10px_rgba(26,26,26,0.03)] hover:-translate-y-1 hover:shadow-[0_10px_24px_rgba(26,26,26,0.07)] transition-all duration-200">
                <div className="w-9 h-9 rounded-lg bg-[#FAF8F3] border border-[#E5DFD3] flex items-center justify-center shrink-0">
                  <ShieldCheck className="w-4 h-4 text-[#B08D4A]" aria-hidden="true" />
                </div>
                <div className="min-w-0">
                  <p className="text-[11px] font-semibold uppercase tracking-[0.12em] text-[#6B6B6B]">
                    Registro profissional
                  </p>
                  <p className="mt-1 text-sm font-semibold text-[#1A1A1A] break-words">
                    {siteConfig.registro}
                  </p>
                </div>
              </div>
            )}
          </Reveal>
        </div>
      </div>
    </section>
  );
}
