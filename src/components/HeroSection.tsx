import type { ReactElement } from 'react';
import { ArrowDownRight, Award, ShieldCheck } from 'lucide-react';
import { buildWhatsappUrl, getInitials, siteConfig } from '../siteConfig';
import { Reveal } from './Reveal';
import { WhatsappIcon } from './WhatsappIcon';

interface HeroSectionProps {
  onViewServices: () => void;
}

function splitLastWord(text: string): { lead: string; last: string } {
  const trimmed = text.trim();
  const lastSpace = trimmed.lastIndexOf(' ');
  if (lastSpace === -1) return { lead: '', last: trimmed };
  return {
    lead: trimmed.slice(0, lastSpace + 1),
    last: trimmed.slice(lastSpace + 1),
  };
}

export function HeroSection({ onViewServices }: HeroSectionProps): ReactElement {
  const { lead, last } = splitLastWord(siteConfig.fraseDestaque);
  const whatsappUrl = buildWhatsappUrl();
  const initials = getInitials(siteConfig.nome);

  return (
    <section id="inicio" className="bg-[#F5F0E8] py-14 sm:py-16 lg:py-24 overflow-hidden">
      <div className="max-w-[1180px] mx-auto px-5 sm:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* Coluna esquerda: Textos, botões e registro profissional */}
          <Reveal className="lg:col-span-7">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#B08D4A] mb-4">
              {siteConfig.profissao}
            </p>

            <h1 className="text-[34px] sm:text-[44px] lg:text-[50px] font-bold leading-[1.12] tracking-[-0.025em] text-[#1A1A1A] text-balance max-w-[600px]">
              {lead}
              <span className="text-[#B08D4A]">{last}</span>
            </h1>

            <p className="mt-5 text-[15px] sm:text-base leading-[1.7] text-[#6B6B6B] max-w-[520px]">
              {siteConfig.subtituloHero}
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-4">
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2.5 px-6 py-3.5 text-sm font-semibold text-[#FAF8F3] bg-[#B08D4A] hover:bg-[#9A7A3E] rounded-lg shadow-xs transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1A1A1A]"
              >
                <WhatsappIcon className="w-4 h-4 shrink-0" />
                <span>Agendar pelo WhatsApp</span>
              </a>

              <button
                type="button"
                onClick={onViewServices}
                className="inline-flex items-center justify-center gap-2 px-5 py-3.5 text-sm font-medium text-[#1A1A1A] bg-[#FAF8F3] border border-[#E5DFD3] hover:border-[#B08D4A] rounded-lg transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#B08D4A]"
              >
                <span>Ver serviços</span>
                <ArrowDownRight className="w-4 h-4 text-[#B08D4A]" aria-hidden="true" />
              </button>
            </div>

            <div className="mt-6 flex items-center gap-2 text-xs text-[#6B6B6B]">
              <ShieldCheck className="w-4 h-4 text-[#B08D4A] shrink-0" aria-hidden="true" />
              <span>Registro profissional: {siteConfig.registro}</span>
            </div>
          </Reveal>

          {/* Coluna direita: Foto ou moldura elegante com iniciais + selo flutuante */}
          <Reveal delayMs={100} className="lg:col-span-5 flex justify-center lg:justify-end">
            <div className="relative w-full max-w-[400px]">
              <div className="aspect-[4/5] w-full rounded-xl bg-[#FAF8F3] border border-[#E5DFD3] shadow-[0_14px_38px_rgba(26,26,26,0.06)] overflow-hidden flex items-center justify-center">
                {siteConfig.fotoUrl ? (
                  <img
                    src={siteConfig.fotoUrl}
                    alt={`Foto profissional de ${siteConfig.nome}`}
                    className="w-full h-full object-cover object-top"
                  />
                ) : (
                  <div className="w-full h-full p-6 flex flex-col items-center justify-center text-center bg-gradient-to-b from-[#FAF8F3] to-[#EFE8DA]">
                    <div className="w-28 h-28 sm:w-32 sm:h-32 rounded-xl bg-[#111111] border border-[#B08D4A]/40 flex items-center justify-center shadow-sm">
                      <span className="text-3xl sm:text-4xl font-semibold tracking-tight text-[#B08D4A]">
                        {initials}
                      </span>
                    </div>
                    <p className="mt-6 text-base font-semibold tracking-tight text-[#1A1A1A]">
                      {siteConfig.nome}
                    </p>
                    <p className="mt-1 text-xs font-medium uppercase tracking-[0.16em] text-[#6B6B6B]">
                      {siteConfig.profissao}
                    </p>
                    <p className="mt-4 text-[11.5px] text-[#6B6B6B] max-w-[230px]">
                      Espaço reservado para foto profissional (edite fotoUrl em siteConfig)
                    </p>
                  </div>
                )}
              </div>

              {/* Selo flutuante de experiência */}
              <div className="absolute -bottom-4 left-4 sm:-left-5 bg-[#FAF8F3] border border-[#E5DFD3] rounded-xl px-4 py-3 shadow-[0_10px_28px_rgba(26,26,26,0.08)] flex items-center gap-3">
                <div className="w-9 h-9 rounded-lg bg-[#F5F0E8] border border-[#E5DFD3] flex items-center justify-center shrink-0">
                  <Award className="w-4 h-4 text-[#B08D4A]" aria-hidden="true" />
                </div>
                <div className="leading-tight">
                  <p className="text-sm font-semibold text-[#1A1A1A] tabular-nums">
                    {siteConfig.anosExperiencia} anos
                  </p>
                  <p className="text-xs text-[#6B6B6B]">de experiência</p>
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
