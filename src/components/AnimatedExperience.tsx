import { useEffect, useRef, useState, type ReactElement } from 'react';

interface AnimatedExperienceProps {
  value: string;
  suffixText?: string;
}

export function AnimatedExperience({
  value,
  suffixText = '',
}: AnimatedExperienceProps): ReactElement {
  const trimmed = value.trim();
  const match = /^(\d+)(.*)$/.exec(trimmed);
  const numericTarget = match ? Number(match[1]) : null;
  const trailing = match ? match[2] : '';

  const ref = useRef<HTMLSpanElement | null>(null);
  const [displayCount, setDisplayCount] = useState<number>(numericTarget ?? 0);
  const hasAnimatedRef = useRef(false);

  useEffect(() => {
    if (numericTarget === null) return;
    const node = ref.current;
    if (!node) return;

    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setDisplayCount(numericTarget);
      return;
    }

    setDisplayCount(0);

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting && !hasAnimatedRef.current) {
            hasAnimatedRef.current = true;
            observer.unobserve(entry.target);

            const durationMs = 900;
            const start = performance.now();

            const step = (now: number) => {
              const progress = Math.min((now - start) / durationMs, 1);
              const eased = 1 - Math.pow(1 - progress, 3);
              setDisplayCount(Math.round(eased * numericTarget));
              if (progress < 1) {
                requestAnimationFrame(step);
              }
            };

            requestAnimationFrame(step);
          }
        }
      },
      { threshold: 0.3 }
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, [numericTarget]);

  if (numericTarget === null) {
    return (
      <span ref={ref}>
        {trimmed}
        {suffixText}
      </span>
    );
  }

  return (
    <span ref={ref} className="tabular-nums">
      {displayCount}
      {trailing}
      {suffixText}
    </span>
  );
}
