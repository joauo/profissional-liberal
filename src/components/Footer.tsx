import type { ReactElement } from 'react';
import { ArrowUp } from 'lucide-react';
import { NAV_ITEMS } from '../data/portfolio';

interface FooterProps {
  onNavigate: (href: string) => void;
}

export function Footer({ onNavigate }: FooterProps): ReactElement {
  const handleBackToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-[#121212] text-[#F3EFE7] border-t border-[#242320] py-8">
      <div className="max-w-[1160px] mx-auto px-6 lg:px-10 flex flex-col md:flex-row items-center justify-between gap-6">
        <div className="text-center md:text-left">
          <a
            href="#home"
            onClick={(e) => {
              e.preventDefault();
              handleBackToTop();
            }}
            className="font-serif text-base font-semibold tracking-[0.06em] text-[#F3EFE7]"
          >
            ARJUN DEV.
          </a>
          <p className="text-[11.5px] text-[#8E8980] mt-1">
            © 2025 Arjun Dev. All rights reserved.
          </p>
        </div>

        <nav aria-label="Footer navigation" className="flex flex-wrap items-center justify-center gap-6">
          {NAV_ITEMS.map((item) => (
            <a
              key={item.id}
              href={item.href}
              onClick={(e) => {
                e.preventDefault();
                onNavigate(item.href);
              }}
              className="text-[12px] text-[#B5B0A6] hover:text-[#F3EFE7] transition-colors whitespace-nowrap"
            >
              {item.label}
            </a>
          ))}
        </nav>

        <button
          type="button"
          onClick={handleBackToTop}
          aria-label="Back to top"
          className="w-9 h-9 bg-[#B09152] hover:bg-[#9B7E43] text-[#FAF8F4] rounded-[3px] flex items-center justify-center transition-colors duration-150 shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F3EFE7]"
        >
          <ArrowUp className="w-4 h-4" aria-hidden="true" />
        </button>
      </div>
    </footer>
  );
}
