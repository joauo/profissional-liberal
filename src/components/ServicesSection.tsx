import type { ReactElement } from 'react';
import {
  Activity,
  Apple,
  CalendarCheck,
  Compass,
  HeartHandshake,
  Scale,
  ShieldCheck,
  Video,
} from 'lucide-react';
import { activePreset, type ServicoIconKey } from '../siteConfig';
import { Reveal } from './Reveal';

function renderServiceIcon(icon: ServicoIconKey): ReactElement {
  const className = 'w-6 h-6 text-[#B08D4A] stroke-[1.7]';
  switch (icon) {
    case 'heart':
      return <HeartHandshake className={className} aria-hidden="true" />;
    case 'compass':
      return <Compass className={className} aria-hidden="true" />;
    case 'calendar':
      return <CalendarCheck className={className} aria-hidden="true" />;
    case 'video':
      return <Video className={className} aria-hidden="true" />;
    case 'apple':
      return <Apple className={className} aria-hidden="true" />;
    case 'activity':
      return <Activity className={className} aria-hidden="true" />;
    case 'scale':
      return <Scale className={className} aria-hidden="true" />;
    case 'shield':
      return <ShieldCheck className={className} aria-hidden="true" />;
  }
}

export function ServicesSection(): ReactElement {
  return (
    <section id="servicos" className="bg-[#111111] text-[#FAF8F3] py-16 sm:py-20 lg:py-24">
      <div className="max-w-[1180px] mx-auto px-5 sm:px-8">
        <Reveal className="text-center max-w-[560px] mx-auto mb-12">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#B08D4A] mb-3">
            Áreas de atuação
          </p>
          <h2 className="text-[28px] sm:text-[34px] font-semibold tracking-[-0.02em] text-[#FAF8F3]">
            Como posso ajudar
          </h2>
          <div className="w-10 h-[2px] bg-[#B08D4A] mx-auto mt-4 rounded-full" aria-hidden="true" />
        </Reveal>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {activePreset.servicos.map((servico, index) => (
            <Reveal key={servico.titulo} delayMs={index * 60}>
              <article className="h-full bg-[#1A1A1A] border border-[#2A2824] hover:border-[#B08D4A]/50 rounded-xl p-6 sm:p-7 transition-colors duration-200 flex flex-col">
                <div className="w-11 h-11 rounded-lg bg-[#111111] border border-[#2E2A23] flex items-center justify-center mb-5 shrink-0">
                  {renderServiceIcon(servico.icon)}
                </div>
                <h3 className="text-lg font-semibold tracking-[-0.01em] text-[#FAF8F3] mb-2.5">
                  {servico.titulo}
                </h3>
                <p className="text-sm leading-[1.65] text-[#B8B2A6]">
                  {servico.descricao}
                </p>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
