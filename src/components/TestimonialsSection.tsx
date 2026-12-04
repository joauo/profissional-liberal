import type { ReactElement } from 'react';
import { siteConfig } from '../siteConfig';
import { Reveal } from './Reveal';
import { SectionHeading } from './SectionHeading';

// NOTA: Os depoimentos abaixo são exemplos neutros de `siteConfig.depoimentos`.
// Substitua por relatos reais autorizados ou altere `mostrarDepoimentos` para `false`.

export function TestimonialsSection(): ReactElement | null {
  if (!siteConfig.mostrarDepoimentos) {
    return null;
  }

  return (
    <section
      id="depoimentos"
      className="bg-[#111111] text-[#FAF8F3] transition-colors duration-700 py-16 sm:py-20 lg:py-24"
    >
      <div className="max-w-[1180px] mx-auto px-5 sm:px-8">
        <div className="mb-12">
          <SectionHeading eyebrow="Relatos" title="Depoimentos" dark />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {siteConfig.depoimentos.map((depoimento, index) => (
            <Reveal key={`${depoimento.nome}-${index}`} delayMs={index * 120}>
              <article className="h-full bg-[#1A1A1A] border border-[#2A2824] hover:border-[#B08D4A]/40 hover:-translate-y-1 hover:shadow-[0_14px_30px_rgba(0,0,0,0.35)] rounded-xl p-6 sm:p-7 flex flex-col justify-between transition-all duration-200">
                <div>
                  <span
                    aria-hidden="true"
                    className="block text-4xl font-bold leading-none text-[#B08D4A] mb-3 select-none"
                  >
                    “
                  </span>
                  <p className="text-sm leading-[1.7] text-[#D1CBC0]">
                    {depoimento.texto}
                  </p>
                </div>

                <div className="mt-6 pt-4 border-t border-[#2A2824]">
                  <p className="text-sm font-semibold text-[#FAF8F3]">{depoimento.nome}</p>
                  <p className="text-xs text-[#B08D4A] mt-0.5">{depoimento.cidade}</p>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
