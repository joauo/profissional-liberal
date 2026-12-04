import { useEffect, useState, type ReactElement } from 'react';
import { Menu, X } from 'lucide-react';
import { buildWhatsappUrl, getVisibleNavLinks, siteConfig } from '../siteConfig';
import { WhatsappIcon } from './WhatsappIcon';

interface HeaderProps {
  activeSection: string;
  onNavigate: (href: string) => void;
}

export function Header({ activeSection, onNavigate }: HeaderProps): ReactElement {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const whatsappUrl = buildWhatsappUrl();
  const navLinks = getVisibleNavLinks();

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 16);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const handleNavClick = (href: string) => {
    setMobileMenuOpen(false);
    onNavigate(href);
  };

  return (
    <header
      className={`sticky top-0 z-40 transition-all duration-300 ${
        scrolled || mobileMenuOpen
          ? 'bg-[#F5F0E8]/92 backdrop-blur-md border-b border-[#E5DFD3] shadow-[0_4px_20px_rgba(26,26,26,0.05)]'
          : 'bg-transparent border-b border-transparent'
      }`}
    >
      <div className="max-w-[1180px] mx-auto px-5 sm:px-8 h-16 flex items-center justify-between gap-4 lg:gap-8">
        <a
          href="#inicio"
          onClick={(e) => {
            e.preventDefault();
            handleNavClick('#inicio');
          }}
          className="text-[15px] sm:text-base font-semibold tracking-tight text-[#1A1A1A] whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#B08D4A]"
        >
          {siteConfig.nome}
        </a>

        <nav aria-label="Navegação principal" className="hidden lg:flex items-center gap-5 xl:gap-6">
          {navLinks.map((item) => {
            const isActive = activeSection === item.id;
            return (
              <a
                key={item.id}
                href={item.href}
                onClick={(e) => {
                  e.preventDefault();
                  handleNavClick(item.href);
                }}
                className={`relative py-1 text-[13px] transition-colors duration-200 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#B08D4A] ${
                  isActive
                    ? 'text-[#1A1A1A] font-semibold'
                    : 'text-[#6B6B6B] hover:text-[#1A1A1A] font-medium'
                }`}
              >
                {item.label}
                <span
                  aria-hidden="true"
                  className={`absolute left-0 right-0 -bottom-0.5 h-[2px] rounded-full bg-[#B08D4A] transition-transform duration-300 origin-left ${
                    isActive ? 'scale-x-100' : 'scale-x-0'
                  }`}
                />
              </a>
            );
          })}
        </nav>

        <div className="flex items-center gap-3 shrink-0">
          <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="hidden sm:inline-flex items-center gap-2 px-4 py-2.5 text-[13px] font-medium text-[#FAF8F3] bg-[#B08D4A] hover:bg-[#9A7A3E] hover:-translate-y-0.5 hover:shadow-md rounded-lg shadow-xs transition-all duration-200 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1A1A1A]"
          >
            <WhatsappIcon className="w-4 h-4 shrink-0" />
            <span>Agendar pelo WhatsApp</span>
          </a>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-expanded={mobileMenuOpen}
            aria-label={mobileMenuOpen ? 'Fechar menu de navegação' : 'Abrir menu de navegação'}
            className="lg:hidden inline-flex items-center justify-center w-10 h-10 text-[#1A1A1A] border border-[#E5DFD3] bg-[#FAF8F3] rounded-lg hover:bg-[#EDE6D8] transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#B08D4A]"
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {mobileMenuOpen && (
        <div className="lg:hidden border-t border-[#E5DFD3] bg-[#FAF8F3] px-5 py-4 shadow-sm">
          <nav aria-label="Navegação mobile" className="flex flex-col">
            {navLinks.map((item) => {
              const isActive = activeSection === item.id;
              return (
                <a
                  key={item.id}
                  href={item.href}
                  onClick={(e) => {
                    e.preventDefault();
                    handleNavClick(item.href);
                  }}
                  className={`py-2.5 text-sm border-b border-[#E5DFD3]/70 last:border-b-0 ${
                    isActive ? 'text-[#1A1A1A] font-semibold' : 'text-[#6B6B6B] font-medium'
                  }`}
                >
                  {item.label}
                </a>
              );
            })}
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => setMobileMenuOpen(false)}
              className="mt-3 inline-flex items-center justify-center gap-2 w-full py-3 text-sm font-medium text-[#FAF8F3] bg-[#B08D4A] hover:bg-[#9A7A3E] rounded-lg transition-colors"
            >
              <WhatsappIcon className="w-4 h-4 shrink-0" />
              <span>Agendar pelo WhatsApp</span>
            </a>
          </nav>
        </div>
      )}
    </header>
  );
}
