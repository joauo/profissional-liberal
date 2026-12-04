import type { ReactElement } from 'react';
import { Instagram } from 'lucide-react';
import { getVisibleNavLinks, siteConfig } from '../siteConfig';

interface FooterProps {
  onNavigate: (href: string) => void;
}

export function Footer({ onNavigate }: FooterProps): ReactElement {
  const navLinks = getVisibleNavLinks();
  const hasRegistro = siteConfig.registro.trim().length > 0;

  return (
    <footer className="bg-[#111111] text-[#FAF8F3] border-t border-[#24221E] py-10">
      <div className="max-w-[1180px] mx-auto px-5 sm:px-8">
        <div className="flex flex-col lg:flex-row items-center justify-between gap-6 pb-8 border-b border-[#24221E]">
          <div className="text-center lg:text-left">
            <p className="text-base font-semibold tracking-tight text-[#FAF8F3]">
              {siteConfig.nome}
            </p>
            <p className="text-xs text-[#B8B2A6] mt-1">
              {siteConfig.profissao}
              {hasRegistro ? ` · ${siteConfig.registro}` : ''}
            </p>
          </div>

          <nav aria-label="Navegação do rodapé" className="flex flex-wrap items-center justify-center gap-5">
            {navLinks.map((item) => (
              <a
                key={item.id}
                href={item.href}
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate(item.href);
                }}
                className="text-xs font-medium text-[#B8B2A6] hover:text-[#FAF8F3] transition-colors whitespace-nowrap"
              >
                {item.label}
              </a>
            ))}
          </nav>

          <a
            href={siteConfig.instagramUrl}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`Instagram de ${siteConfig.nome}`}
            className="w-10 h-10 rounded-lg bg-[#1A1A1A] border border-[#2A2824] hover:border-[#B08D4A] hover:-translate-y-0.5 flex items-center justify-center text-[#B08D4A] transition-all duration-200 shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#B08D4A]"
          >
            <Instagram className="w-4 h-4" aria-hidden="true" />
          </a>
        </div>

        <p className="pt-6 text-center text-xs text-[#8E8980]">
          © 2026 {siteConfig.nome}. Todos os direitos reservados.
        </p>
      </div>
    </footer>
  );
}
