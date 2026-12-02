import type { ReactElement } from 'react';
import { buildWhatsappUrl } from '../siteConfig';
import { WhatsappIcon } from './WhatsappIcon';

export function FloatingWhatsApp(): ReactElement {
  const whatsappUrl = buildWhatsappUrl();

  return (
    <div className="fixed bottom-5 right-5 z-50">
      <span
        aria-hidden="true"
        className="absolute inset-0 rounded-full bg-[#B08D4A]/40 animate-ping"
      />
      <a
        href={whatsappUrl}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Agendar atendimento pelo WhatsApp"
        className="relative w-14 h-14 rounded-full bg-[#B08D4A] hover:bg-[#9A7A3E] text-[#FAF8F3] shadow-[0_10px_28px_rgba(17,17,17,0.28)] flex items-center justify-center transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#111111]"
      >
        <WhatsappIcon className="w-7 h-7" />
      </a>
    </div>
  );
}
