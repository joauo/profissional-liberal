import type { ReactElement } from 'react';
import { ArrowDownRight, Award } from 'lucide-react';
import { buildWhatsappUrl, getInitials, siteConfig } from '../siteConfig';
import { AnimatedExperience } from './AnimatedExperience';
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
  const { lead, last } = splitLastWord(siteConfig.tituloHero);
  const whatsappUrl = buildWhatsappUrl();
  const initials = getInitials(siteConfig.nome);
  const hasFoto = siteConfig.fotoUrl.trim().length > 0;
  const hasExperiencia = siteConfig.anosExperiencia.trim().length > 0;
  const hasRegistro = siteConfig.registro.trim().length > 0;

  return (
    <section
      id="inicio"
      className="bg-[#F5F0E8] transition-colors duration-700 py-14 sm:py-16 lg:py-24 overflow-hidden"
    >
      <div className="max-w-[1180px] mx-auto px-5 sm:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* Coluna esquerda: Textos com entrada sequencial (100ms de intervalo) */}
          <div className="lg:col-span-7">
            <p
              style={{ animationDelay: '0ms' }}
              className="animate-hero-up text-xs font-semibold uppercase tracking-[0.2em] text-[#B08D4A] mb-4"
            >
              {siteConfig.profissao}
            </p>

            <h1
              style={{ animationDelay: '100ms' }}
              className="animate-hero-up text-[34px] sm:text-[44px] lg:text-[50px] font-bold leading-[1.12] tracking-[-0.025em] text-[#1A1A1A] text-balance max-w-[600px]"
            >
              {lead}
              <span className="text-[#B08D4A]">{last}</span>
            </h1>

            <p
              style={{ animationDelay: '200ms' }}
              className="animate-hero-up mt-5 text-[15px] sm:text-base leading-[1.7] text-[#6B6B6B] max-w-[540px]"
            >
              {siteConfig.subtituloHero}
            </p>

            <div
              style={{ animationDelay: '300ms' }}
              className="animate-hero-up mt-8 flex flex-wrap items-center gap-4"
            >
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2.5 px-6 py-3.5 text-sm font-semibold text-[#FAF8F3] bg-[#B08D4A] hover:bg-[#9A7A3E] hover:-translate-y-0.5 hover:shadow-md rounded-lg shadow-xs transition-all duration-200 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1A1A1A]"
              >
                <WhatsappIcon className="w-4 h-4 shrink-0" />
                <span>{siteConfig.botaoPrincipal}</span>
              </a>

              <button
                type="button"
                onClick={onViewServices}
                className="inline-flex items-center justify-center gap-2 px-5 py-3.5 text-sm font-medium text-[#1A1A1A] bg-[#FAF8F3] border border-[#E5DFD3] hover:border-[#B08D4A] hover:-translate-y-0.5 hover:shadow-sm rounded-lg transition-all duration-200 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#B08D4A]"
              >
                <span>{siteConfig.botaoSecundario}</span>
                <ArrowDownRight className="w-4 h-4 text-[#B08D4A]" aria-hidden="true" />
              </button>
            </div>

            <div style={{ animationDelay: '400ms' }} className="animate-hero-up mt-6 space-y-1.5">
              <p className="text-xs text-[#6B6B6B] tracking-[0.01em]">
                {siteConfig.linhaDiscretaHero}
              </p>
              {hasRegistro && (
                <p className="text-xs font-medium text-[#6B6B6B]">{siteConfig.registro}</p>
              )}
            </div>
          </div>

          {/* Coluna direita: Foto ou monograma elegante com iniciais + selo condicional */}
          <div className="lg:col-span-5 flex justify-center lg:justify-end">
            <div
              style={{ animationDelay: '180ms' }}
              className="animate-hero-zoom relative w-full max-w-[400px]"
            >
              <div className="aspect-[4/5] w-full rounded-xl border border-[#E5DFD3] shadow-[0_14px_38px_rgba(26,26,26,0.06)] overflow-hidden flex items-center justify-center bg-gradient-to-b from-[#FAF8F3] to-[#EFE8DA]">
                {hasFoto ? (
                  <img
                    src={siteConfig.fotoUrl}
                    alt={`Foto profissional de ${siteConfig.nome}`}
                    className="w-full h-full object-cover object-top"
                  />
                ) : (
                  <div className="w-full h-full p-6 flex flex-col items-center justify-center text-center select-none">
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
                  </div>
                )}
              </div>

              {hasExperiencia && (
                <div className="absolute -bottom-4 left-4 sm:-left-5 bg-[#FAF8F3] border border-[#E5DFD3] rounded-xl px-4 py-3 shadow-[0_10px_28px_rgba(26,26,26,0.08)] flex items-center gap-3">
                  <div className="w-9 h-9 rounded-lg bg-[#F5F0E8] border border-[#E5DFD3] flex items-center justify-center shrink-0">
                    <Award className="w-4 h-4 text-[#B08D4A]" aria-hidden="true" />
                  </div>
                  <div className="leading-tight">
                    <p className="text-sm font-semibold text-[#1A1A1A]">
                      <AnimatedExperience value={siteConfig.anosExperiencia} suffixText=" anos" />
                    </p>
                    <p className="text-xs text-[#6B6B6B]">de experiência</p>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
