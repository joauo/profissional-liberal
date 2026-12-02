import type { ReactElement } from 'react';
import { Award, Code2, Cpu, Gauge, LayoutGrid } from 'lucide-react';

export function ServiceIcon({ id }: { id: string }): ReactElement {
  const iconClass = 'w-7 h-7 text-[#C4AD79] stroke-[1.35]';

  switch (id) {
    case 'web-development':
      return <Code2 className={iconClass} aria-hidden="true" />;
    case 'backend-development':
      return <Cpu className={iconClass} aria-hidden="true" />;
    case 'ui-ux-design':
      return <LayoutGrid className={iconClass} aria-hidden="true" />;
    case 'performance-optimization':
      return <Gauge className={iconClass} aria-hidden="true" />;
    default:
      return <Code2 className={iconClass} aria-hidden="true" />;
  }
}

export function ExperienceMedalIcon(): ReactElement {
  return (
    <div
      className="w-10 h-10 rounded-full bg-[#F5EFE1] border border-[#E5D7B8] flex items-center justify-center shrink-0"
      aria-hidden="true"
    >
      <Award className="w-5 h-5 text-[#B09152] stroke-[1.6]" />
    </div>
  );
}
