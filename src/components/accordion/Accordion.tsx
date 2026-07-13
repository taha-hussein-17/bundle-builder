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
  onStepClick?: (step: number) => void;
  
}

export function Accordion({
  step,
  totalSteps,
  title,
  selectedCount,
  isOpen,
  children,
  icon,
  onStepClick,
}: AccordionProps) {
  return (
    <section
      className={clsx(
        '  overflow-hidden',
        isOpen
          ? 'bg-[var(--bg-accordion)] rounded-[12px]'
          : 'border border-[var(--border-light)] border-x-0 bg-white'
      )}
    >
      <AccordionHeader
        step={step}
        totalSteps={totalSteps}
        title={title}
        selectedCount={selectedCount}
        isOpen={isOpen}
        icon={icon}
        onStepClick={onStepClick}
      />
      {isOpen && <AccordionContent>{children}</AccordionContent>}
    </section>
  );
}
