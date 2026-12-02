import type { ReactElement } from 'react';
import { Award, Mail, MapPin, User } from 'lucide-react';

interface AboutSectionProps {
  onOpenAboutModal: () => void;
}

export function AboutSection({ onOpenAboutModal }: AboutSectionProps): ReactElement {
  return (
    <section
      id="about"
      className="bg-[#FAF8F4] border-y border-[#E6E0D5] py-20 lg:py-24"
    >
      <div className="max-w-[1160px] mx-auto px-6 lg:px-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          {/* Left column: About copy */}
          <div className="lg:col-span-6">
            <p className="text-[11px] font-medium uppercase tracking-[0.22em] text-[#8B7036] mb-3">
              ABOUT ME
            </p>
            <h2 className="font-serif text-[32px] sm:text-[36px] leading-[1.18] font-medium text-[#171717] text-balance max-w-[440px]">
              Passionate about code. Committed to results.
            </h2>
            <p className="mt-5 text-[14.5px] leading-[1.7] text-[#5C5851] max-w-[480px]">
              I’m a full-stack developer with 5+ years of experience building web applications that
              are fast, scalable, and beautiful. I love clean code, thoughtful design, and solving
              complex problems.
            </p>

            <button
              type="button"
              onClick={onOpenAboutModal}
              className="mt-7 inline-flex items-center justify-center px-6 py-2.5 text-[12.5px] font-medium text-[#7D6432] bg-transparent border border-[#D7CEBC] hover:bg-[#F2ECE0] hover:border-[#B09152] rounded-[4px] transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#B09152]"
            >
              More About Me
            </button>
          </div>

          {/* Right column: 2x2 Info Grid */}
          <div className="lg:col-span-6 grid grid-cols-1 sm:grid-cols-2 gap-x-10 gap-y-8">
            <div className="flex items-start gap-3.5">
              <User className="w-[18px] h-[18px] text-[#B09152] stroke-[1.6] mt-0.5 shrink-0" aria-hidden="true" />
              <div>
                <p className="text-[11.5px] font-medium text-[#8B7036] mb-1">Name</p>
                <p className="text-[14.5px] font-medium text-[#171717]">Arjun Dev</p>
              </div>
            </div>

            <div className="flex items-start gap-3.5">
              <MapPin className="w-[18px] h-[18px] text-[#B09152] stroke-[1.6] mt-0.5 shrink-0" aria-hidden="true" />
              <div>
                <p className="text-[11.5px] font-medium text-[#8B7036] mb-1">Location</p>
                <p className="text-[14.5px] font-medium text-[#171717]">Bangalore, India</p>
              </div>
            </div>

            <div className="flex items-start gap-3.5">
              <Award className="w-[18px] h-[18px] text-[#B09152] stroke-[1.6] mt-0.5 shrink-0" aria-hidden="true" />
              <div>
                <p className="text-[11.5px] font-medium text-[#8B7036] mb-1">Experience</p>
                <p className="text-[14.5px] font-medium text-[#171717] tabular-nums">5+ Years</p>
              </div>
            </div>

            <div className="flex items-start gap-3.5">
              <Mail className="w-[18px] h-[18px] text-[#B09152] stroke-[1.6] mt-0.5 shrink-0" aria-hidden="true" />
              <div>
                <p className="text-[11.5px] font-medium text-[#8B7036] mb-1">Email</p>
                <a
                  href="mailto:hello@arjundev.com"
                  className="text-[14.5px] font-medium text-[#171717] hover:text-[#8B7036] transition-colors"
                >
                  hello@arjundev.com
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
