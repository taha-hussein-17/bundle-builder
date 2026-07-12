import { clsx } from 'clsx';
import type { ReactNode } from 'react';

import { AccordionContent } from './AccordionContent';
import { AccordionHeader } from './AccordionHeader';

export interface AccordionProps {
  step: number;
  totalSteps: number;
  title: string;
  selectedCount: number;
  isOpen: boolean;
  children: ReactNode;
  icon?: ReactNode;
}

export function Accordion({
  step,
  totalSteps,
  title,
  selectedCount,
  isOpen,
  children,
  icon,
}: AccordionProps) {
  return (
    <section
      className={clsx(
        'rounded-[12px] overflow-hidden',
        isOpen
          ? 'bg-[#F7F9FF] '
          : 'bg-white border border-[#E5E7EB]'
      )}
    >
      <AccordionHeader
        step={step}
        totalSteps={totalSteps}
        title={title}
        selectedCount={selectedCount}
        isOpen={isOpen}
        icon={icon}
      />
      {isOpen && <AccordionContent>{children}</AccordionContent>}
    </section>
  );
}
