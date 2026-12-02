import { useState, type ReactElement } from 'react';
import { Menu, X } from 'lucide-react';
import { NAV_ITEMS } from '../data/portfolio';

interface HeaderProps {
  activeSection: string;
  onNavigate: (href: string, focusContact?: boolean) => void;
}

export function Header({ activeSection, onNavigate }: HeaderProps): ReactElement {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const handleLinkClick = (href: string) => {
    setMobileMenuOpen(false);
    onNavigate(href);
  };

  return (
    <header className="sticky top-0 z-40 bg-[#F5F1E9]/95 backdrop-blur-sm border-b border-[#E5DFD3]/70">
      <div className="max-w-[1160px] mx-auto px-6 lg:px-10 h-16 flex items-center justify-between gap-8">
        {/* Zone 1: Brand wordmark */}
        <a
          href="#home"
          onClick={(e) => {
            e.preventDefault();
            handleLinkClick('#home');
          }}
          className="font-serif text-lg font-semibold tracking-[0.06em] text-[#171717] whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#B09152]"
        >
          ARJUN DEV.
        </a>

        {/* Zone 2: Navigation links */}
        <nav aria-label="Primary navigation" className="hidden md:flex items-center gap-7">
          {NAV_ITEMS.map((item) => {
            const isActive = activeSection === item.id;
            return (
              <a
                key={item.id}
                href={item.href}
                onClick={(e) => {
                  e.preventDefault();
                  handleLinkClick(item.href);
                }}
                className={`relative py-1 text-[13px] tracking-[0.01em] transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#B09152] ${
                  isActive
                    ? 'text-[#171717] font-medium'
                    : 'text-[#5E5A53] hover:text-[#171717]'
                }`}
              >
                {item.label}
                <span
                  aria-hidden="true"
                  className={`absolute left-0 right-0 -bottom-0.5 h-[1.5px] bg-[#171717] transition-opacity duration-150 ${
                    isActive ? 'opacity-100' : 'opacity-0'
                  }`}
                />
              </a>
            );
          })}
        </nav>

        {/* Zone 3: Primary CTA */}
        <div className="flex items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={() => {
              setMobileMenuOpen(false);
              onNavigate('#contact', true);
            }}
            className="hidden sm:inline-flex items-center justify-center px-5 py-2.5 text-[12px] font-medium text-[#FAF8F4] bg-[#B09152] hover:bg-[#9B7E43] rounded-[4px] transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#171717]"
          >
            Let’s Talk
          </button>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-expanded={mobileMenuOpen}
            aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="md:hidden inline-flex items-center justify-center w-10 h-10 text-[#171717] border border-[#DED8CC] rounded-[4px] hover:bg-[#ECE6DA] transition-colors cursor-pointer"
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile navigation drawer */}
      {mobileMenuOpen && (
        <div className="md:hidden border-t border-[#E5DFD3] bg-[#F5F1E9] px-6 py-4">
          <nav aria-label="Mobile navigation" className="flex flex-col gap-3">
            {NAV_ITEMS.map((item) => {
              const isActive = activeSection === item.id;
              return (
                <a
                  key={item.id}
                  href={item.href}
                  onClick={(e) => {
                    e.preventDefault();
                    handleLinkClick(item.href);
                  }}
                  className={`py-2 text-sm border-b border-[#EAE4D8] last:border-b-0 ${
                    isActive ? 'text-[#171717] font-medium' : 'text-[#5E5A53]'
                  }`}
                >
                  {item.label}
                </a>
              );
            })}
            <button
              type="button"
              onClick={() => {
                setMobileMenuOpen(false);
                onNavigate('#contact', true);
              }}
              className="mt-2 w-full py-2.5 text-sm font-medium text-[#FAF8F4] bg-[#B09152] hover:bg-[#9B7E43] rounded-[4px] transition-colors cursor-pointer"
            >
              Let’s Talk
            </button>
          </nav>
        </div>
      )}
    </header>
  );
}
