import type { ReactElement } from 'react';
import { activePreset } from '../siteConfig';
import { Reveal } from './Reveal';

// NOTA IMPORTANTE: Os depoimentos abaixo vêm de `activePreset.depoimentos` e são
// apenas exemplos ilustrativos para o template. Substitua por relatos reais
// autorizados pelos pacientes/clientes quando `mostrarDepoimentos` estiver ativo.

export function TestimonialsSection(): ReactElement | null {
  if (!activePreset.mostrarDepoimentos) {
    return null;
  }

  return (
    <section id="depoimentos" className="bg-[#111111] text-[#FAF8F3] py-16 sm:py-20 lg:py-24">
      <div className="max-w-[1180px] mx-auto px-5 sm:px-8">
        <Reveal className="text-center max-w-[560px] mx-auto mb-12">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#B08D4A] mb-3">
            Relatos
          </p>
          <h2 className="text-[28px] sm:text-[34px] font-semibold tracking-[-0.02em] text-[#FAF8F3]">
            Depoimentos
          </h2>
          <div className="w-10 h-[2px] bg-[#B08D4A] mx-auto mt-4 rounded-full" aria-hidden="true" />
        </Reveal>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {/* Exemplos de depoimentos a substituir em `presets[profissaoAtiva]` no arquivo src/siteConfig.ts */}
          {activePreset.depoimentos.map((depoimento, index) => (
            <Reveal key={`${depoimento.nome}-${index}`} delayMs={index * 70}>
              <article className="h-full bg-[#1A1A1A] border border-[#2A2824] rounded-xl p-6 sm:p-7 flex flex-col justify-between">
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
