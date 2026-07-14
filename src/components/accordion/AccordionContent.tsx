import type { ReactNode } from 'react';

export interface AccordionContentProps {
  children: ReactNode;
}

export function AccordionContent({ children }: AccordionContentProps) {
  return <div className="">{children}</div>;
}
