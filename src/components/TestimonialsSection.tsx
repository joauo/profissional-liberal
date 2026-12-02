import type { ReactElement } from 'react';
import { TESTIMONIALS } from '../data/portfolio';

export function TestimonialsSection(): ReactElement {
  return (
    <section id="testimonials" className="bg-[#121212] text-[#F3EFE7] py-20 lg:py-24">
      <div className="max-w-[1160px] mx-auto px-6 lg:px-10">
        <div className="text-center mb-12">
          <p className="text-[11px] font-medium uppercase tracking-[0.22em] text-[#C4AD79] mb-2.5">
            TESTIMONIALS
          </p>
          <h2 className="font-serif text-[32px] sm:text-[36px] font-medium text-[#F3EFE7] tracking-[-0.01em]">
            What Clients Say
          </h2>
          <div className="w-8 h-[1px] bg-[#B39356] mx-auto mt-3.5" aria-hidden="true" />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {TESTIMONIALS.map((item) => (
            <article
              key={item.id}
              className="bg-[#181818] border border-[#2C2A27] rounded-[4px] p-7 flex flex-col justify-between"
            >
              <div>
                <span
                  aria-hidden="true"
                  className="font-serif text-[40px] leading-none text-[#B39356] block mb-2 select-none"
                >
                  “
                </span>
                <p className="text-[13.5px] leading-[1.7] text-[#C7C2B8]">
                  {item.quote}
                </p>
              </div>

              <div className="mt-7 pt-4 border-t border-[#262522]">
                <p className="text-[13.5px] font-medium text-[#C4AD79]">
                  — {item.author}
                </p>
                <p className="text-[12px] text-[#969188] mt-0.5">{item.role}</p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
