import type { ReactNode } from "react";

interface Props {
  title: string;
  children: ReactNode;
}

export function ReviewSection({
  title,
  children,
}: Props) {
  return (
    <section className="border-b border-gray-200 py-5">
      <h4 className="mb-4 text-xs uppercase tracking-widest text-gray-400">
        {title}
      </h4>

      <div className="space-y-4">
        {children}
      </div>
    </section>
  );
}