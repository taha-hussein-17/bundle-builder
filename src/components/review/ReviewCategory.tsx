import type { ReactNode } from "react";

interface Props {
  title: string;
  children: ReactNode;
}

export function ReviewCategory({ title, children }: Props) {
  return (
    <section className="border-b border-[#DCE7F7] py-6">
      <h5 className="text-[13px] uppercase tracking-widest text-[#9CA3AF] mb-4 font-medium">
        {title}
      </h5>
      <div className="space-y-2">
        {children}
      </div>
    </section>
  );
}
