import type { ReactElement } from 'react';
import { Award, MapPin, ShieldCheck, User } from 'lucide-react';
import { activePreset, siteConfig } from '../siteConfig';
import { Reveal } from './Reveal';

export function AboutSection(): ReactElement {
  const infoCards = [
    {
      label: 'Nome',
      value: siteConfig.nome,
      icon: User,
    },
    {
      label: 'Localização',
      value: siteConfig.localizacaoResumo,
      icon: MapPin,
    },
    {
      label: 'Experiência',
      value: `${siteConfig.anosExperiencia} anos`,
      icon: Award,
    },
    {
      label: 'Registro profissional',
      value: siteConfig.registro,
      icon: ShieldCheck,
    },
  ];

  return (
    <section id="sobre" className="bg-[#FAF8F3] border-y border-[#E5DFD3] py-16 sm:py-20 lg:py-24">
      <div className="max-w-[1180px] mx-auto px-5 sm:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
          <Reveal className="lg:col-span-6">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#B08D4A] mb-3">
              Apresentação
            </p>
            <h2 className="text-[28px] sm:text-[34px] font-semibold leading-[1.2] tracking-[-0.02em] text-[#1A1A1A]">
              Sobre mim
            </h2>
            <p className="mt-4 text-[15px] leading-[1.75] text-[#6B6B6B] max-w-[540px]">
              {activePreset.sobre}
            </p>
          </Reveal>

          <Reveal delayMs={80} className="lg:col-span-6 grid grid-cols-1 sm:grid-cols-2 gap-4">
            {infoCards.map((card) => {
              const Icon = card.icon;
              return (
                <div
                  key={card.label}
                  className="bg-[#F5F0E8] border border-[#E5DFD3] rounded-xl p-5 flex items-start gap-3.5 shadow-[0_2px_10px_rgba(26,26,26,0.03)]"
                >
                  <div className="w-9 h-9 rounded-lg bg-[#FAF8F3] border border-[#E5DFD3] flex items-center justify-center shrink-0">
                    <Icon className="w-4 h-4 text-[#B08D4A]" aria-hidden="true" />
                  </div>
                  <div className="min-w-0">
                    <p className="text-[11px] font-semibold uppercase tracking-[0.12em] text-[#6B6B6B]">
                      {card.label}
                    </p>
                    <p className="mt-1 text-sm font-semibold text-[#1A1A1A] break-words">
                      {card.value}
                    </p>
                  </div>
                </div>
              );
            })}
          </Reveal>
        </div>
      </div>
    </section>
  );
}
