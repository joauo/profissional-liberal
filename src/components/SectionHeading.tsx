import { useEffect, useRef, useState, type ReactElement } from 'react';

interface SectionHeadingProps {
  eyebrow: string;
  title: string;
  subtitle?: string;
  dark?: boolean;
  align?: 'center' | 'left';
}

export function SectionHeading({
  eyebrow,
  title,
  subtitle,
  dark = false,
  align = 'center',
}: SectionHeadingProps): ReactElement {
  const ref = useRef<HTMLDivElement | null>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const node = ref.current;
    if (!node) return;

    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setVisible(true);
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setVisible(true);
            observer.unobserve(entry.target);
          }
        }
      },
      { threshold: 0.2 }
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  const isCenter = align === 'center';

  return (
    <div
      ref={ref}
      className={`${isCenter ? 'text-center mx-auto max-w-[600px]' : 'text-left'} transition-[opacity,transform] duration-600 ease-out ${
        visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
      }`}
    >
      <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#B08D4A] mb-3">
        {eyebrow}
      </p>
      <h2
        className={`text-[28px] sm:text-[34px] font-semibold leading-[1.2] tracking-[-0.02em] ${
          dark ? 'text-[#FAF8F3]' : 'text-[#1A1A1A]'
        }`}
      >
        {title}
      </h2>
      {subtitle && (
        <p
          className={`mt-3 text-sm sm:text-[15px] leading-[1.65] ${
            dark ? 'text-[#B8B2A6]' : 'text-[#6B6B6B]'
          }`}
        >
          {subtitle}
        </p>
      )}
      <div
        aria-hidden="true"
        className={`w-12 h-[2px] bg-[#B08D4A] mt-4 rounded-full origin-left transition-transform duration-700 ease-out ${
          isCenter ? 'mx-auto' : ''
        } ${visible ? 'scale-x-100' : 'scale-x-0'}`}
      />
    </div>
  );
}
