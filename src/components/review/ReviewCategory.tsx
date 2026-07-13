import type { ReactNode } from 'react';

interface Props {
  title: string;
  children: ReactNode;
}

export function ReviewCategory({ title, children }: Props) {
  return (
    <section className="border-b border-[var(--border-review)] py-3 sm:py-4">
      <h5 className="mb-2 text-[12px] font-medium uppercase tracking-[0.1em] text-[#A8B2BD] sm:mb-3 sm:text-[11px]">
        {title}
      </h5>
      <div>{children}</div>
    </section>
  );
}
