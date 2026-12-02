import { useState, type ReactElement } from 'react';
import { Download, Github, Linkedin, Mail, Twitter } from 'lucide-react';
import { ExperienceMedalIcon } from './ServiceIcons';

interface HeroSectionProps {
  onViewWork: () => void;
  onContactClick: () => void;
}

export function HeroSection({ onViewWork, onContactClick }: HeroSectionProps): ReactElement {
  const [imgError, setImgError] = useState(false);

  return (
    <section id="home" className="bg-[#F5F1E9] overflow-hidden">
      <div className="max-w-[1160px] mx-auto px-6 lg:px-10 pt-10 pb-0 lg:pt-14">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-6 items-stretch">
          {/* Left column: Copy, CTAs, Socials */}
          <div className="lg:col-span-6 flex flex-col justify-center pb-10 lg:pb-20">
            <p className="text-[11px] font-medium uppercase tracking-[0.22em] text-[#8B7036] mb-4">
              SOFTWARE DEVELOPER
            </p>

            <h1 className="font-serif text-[42px] sm:text-[50px] lg:text-[56px] leading-[1.08] font-medium text-[#171717] tracking-[-0.015em] text-balance max-w-[500px]">
              Crafting Digital Experiences That Make an{' '}
              <span className="text-[#A88848]">Impact.</span>
            </h1>

            <p className="mt-5 text-[15px] leading-[1.65] text-[#5C5851] max-w-[430px]">
              I build modern, scalable, and high-performance web applications that turn ideas into
              real-world solutions.
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-6">
              <button
                type="button"
                onClick={onViewWork}
                className="inline-flex items-center justify-center px-6 py-3 text-[13px] font-medium text-[#FAF8F4] bg-[#B09152] hover:bg-[#9B7E43] rounded-[4px] transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#171717]"
              >
                View My Work
              </button>

              <a
                href="/Arjun_Dev_CV.pdf"
                download="Arjun_Dev_CV.pdf"
                className="inline-flex items-center gap-2 py-2.5 text-[13px] font-medium text-[#171717] hover:text-[#8B7036] transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#B09152]"
              >
                <span>Download CV</span>
                <Download className="w-4 h-4 stroke-[1.75]" aria-hidden="true" />
              </a>
            </div>

            <div className="mt-10 flex items-center gap-5 text-[#2C2A27]">
              <a
                href="https://github.com"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Arjun Dev on GitHub"
                className="p-1.5 -ml-1.5 hover:text-[#B09152] transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#B09152]"
              >
                <Github className="w-[18px] h-[18px] stroke-[1.75]" aria-hidden="true" />
              </a>
              <a
                href="https://linkedin.com"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Arjun Dev on LinkedIn"
                className="p-1.5 hover:text-[#B09152] transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#B09152]"
              >
                <Linkedin className="w-[18px] h-[18px] stroke-[1.75]" aria-hidden="true" />
              </a>
              <a
                href="https://x.com"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Arjun Dev on Twitter"
                className="p-1.5 hover:text-[#B09152] transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#B09152]"
              >
                <Twitter className="w-[18px] h-[18px] stroke-[1.75]" aria-hidden="true" />
              </a>
              <button
                type="button"
                onClick={onContactClick}
                aria-label="Contact Arjun Dev by email"
                className="p-1.5 hover:text-[#B09152] transition-colors duration-150 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#B09152]"
              >
                <Mail className="w-[18px] h-[18px] stroke-[1.75]" aria-hidden="true" />
              </button>
            </div>
          </div>

          {/* Right column: Portrait & Experience Badge */}
          <div className="lg:col-span-6 relative flex items-end justify-center lg:justify-end min-h-[340px] sm:min-h-[420px] lg:min-h-[480px]">
            <div className="relative w-full max-w-[540px] h-full flex items-end justify-end">
              {!imgError ? (
                <div className="relative w-full h-full flex items-end justify-end">
                  <img
                    src="/assets/extracted/hero-portrait.png"
                    alt="Portrait of Arjun Dev wearing a black tailored suit and glasses"
                    referrerPolicy="no-referrer"
                    onError={() => setImgError(true)}
                    className="w-full max-h-[480px] object-cover object-top select-none"
                  />
                  {/* Soft left-edge blend into warm ivory canvas */}
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-y-0 left-0 w-16 sm:w-24 bg-gradient-to-r from-[#F5F1E9] to-transparent"
                  />
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-x-0 top-0 h-10 bg-gradient-to-b from-[#F5F1E9] to-transparent"
                  />
                </div>
              ) : (
                <div className="w-full h-[400px] bg-[#EBE5D9] border border-[#DDD5C5] rounded-[4px] flex flex-col items-center justify-center p-8 text-center">
                  <p className="font-serif text-2xl text-[#171717]">Arjun Dev</p>
                  <p className="text-sm text-[#5C5851] mt-1">Full-Stack Software Developer</p>
                </div>
              )}

              {/* Floating Experience Badge */}
              <div className="absolute left-3 sm:left-0 lg:-left-12 bottom-6 sm:bottom-10 bg-[#FAF8F4]/95 backdrop-blur-xs border border-[#E5DFD3] rounded-[4px] px-4 py-3 flex items-center gap-3 shadow-[0_8px_24px_rgba(23,23,23,0.06)]">
                <ExperienceMedalIcon />
                <div className="leading-tight">
                  <p className="text-[13px] font-semibold text-[#171717] tabular-nums">
                    5+ Years
                  </p>
                  <p className="text-[12px] text-[#5C5851]">Experience</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
