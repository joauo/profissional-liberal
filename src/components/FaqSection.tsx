import { useState, type ReactElement } from 'react';
import { ChevronDown } from 'lucide-react';
import { siteConfig } from '../siteConfig';
import { Reveal } from './Reveal';
import { SectionHeading } from './SectionHeading';

export function FaqSection(): ReactElement {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const toggleItem = (index: number) => {
    setOpenIndex((prev) => (prev === index ? null : index));
  };

  return (
    <section
      id="duvidas"
      className="bg-[#FAF8F3] transition-colors duration-700 border-y border-[#E5DFD3] py-16 sm:py-20 lg:py-24"
    >
      <div className="max-w-[820px] mx-auto px-5 sm:px-8">
        <div className="mb-12">
          <SectionHeading eyebrow="Tire suas dúvidas" title="Perguntas frequentes" />
        </div>

        <div className="space-y-3">
          {siteConfig.perguntasFrequentes.map((item, index) => {
            const isOpen = openIndex === index;
            const panelId = `faq-panel-${index}`;
            const buttonId = `faq-button-${index}`;

            return (
              <Reveal key={item.pergunta} delayMs={index * 80}>
                <div className="bg-[#F5F0E8] border border-[#E5DFD3] rounded-xl overflow-hidden transition-colors duration-150">
                  <h3>
                    <button
                      id={buttonId}
                      type="button"
                      aria-expanded={isOpen}
                      aria-controls={panelId}
                      onClick={() => toggleItem(index)}
                      className="w-full px-5 sm:px-6 py-4 sm:py-5 text-left flex items-center justify-between gap-4 text-[15px] font-semibold text-[#1A1A1A] hover:text-[#9A7A3E] transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-[#B08D4A]"
                    >
                      <span>{item.pergunta}</span>
                      <ChevronDown
                        className={`w-5 h-5 text-[#B08D4A] shrink-0 transition-transform duration-300 ${
                          isOpen ? 'rotate-180' : 'rotate-0'
                        }`}
                        aria-hidden="true"
                      />
                    </button>
                  </h3>

                  <div
                    id={panelId}
                    role="region"
                    aria-labelledby={buttonId}
                    className={`grid transition-[grid-template-rows,opacity] duration-300 ease-out ${
                      isOpen ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0'
                    }`}
                  >
                    <div className="overflow-hidden">
                      <p className="px-5 sm:px-6 pb-5 text-sm leading-[1.7] text-[#6B6B6B] border-t border-[#E5DFD3]/70 pt-3.5">
                        {item.resposta}
                      </p>
                    </div>
                  </div>
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
