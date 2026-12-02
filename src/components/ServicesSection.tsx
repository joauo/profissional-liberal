import type { ReactElement } from 'react';
import { SERVICES } from '../data/portfolio';
import { ServiceIcon } from './ServiceIcons';

interface ServicesSectionProps {
  onSelectService: (serviceTitle: string) => void;
}

export function ServicesSection({ onSelectService }: ServicesSectionProps): ReactElement {
  return (
    <section id="services" className="bg-[#121212] text-[#F3EFE7] py-20 lg:py-24">
      <div className="max-w-[1160px] mx-auto px-6 lg:px-10">
        <div className="text-center mb-12">
          <p className="text-[11px] font-medium uppercase tracking-[0.22em] text-[#C4AD79] mb-2.5">
            WHAT I DO
          </p>
          <h2 className="font-serif text-[32px] sm:text-[36px] font-medium text-[#F3EFE7] tracking-[-0.01em]">
            Services I Offer
          </h2>
          <div className="w-8 h-[1px] bg-[#B39356] mx-auto mt-3.5" aria-hidden="true" />
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {SERVICES.map((service) => (
            <button
              key={service.id}
              type="button"
              onClick={() => onSelectService(service.title)}
              className="group text-left bg-[#181818] border border-[#2C2A27] hover:border-[#B39356]/60 rounded-[4px] p-7 transition-colors duration-200 flex flex-col justify-between cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C4AD79]"
            >
              <div>
                <div className="mb-5">
                  <ServiceIcon id={service.id} />
                </div>
                <h3 className="font-serif text-[19px] font-medium text-[#F3EFE7] mb-3 group-hover:text-[#D4BC88] transition-colors">
                  {service.title}
                </h3>
                <p className="text-[13.5px] leading-[1.65] text-[#B5B0A6]">
                  {service.description}
                </p>
              </div>
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}
