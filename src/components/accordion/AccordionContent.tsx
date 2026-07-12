import type { ReactNode } from 'react';

export interface AccordionContentProps {
  children: ReactNode;
}

export function AccordionContent({ children }: AccordionContentProps) {
  return <div className="px-4 pb-4 sm:px-5 sm:pb-5">{children}</div>;
}
