import type { ReactNode } from 'react';

export interface AppLayoutProps {
  children: ReactNode;
}

export function AppLayout({ children }: AppLayoutProps) {
  return (
    <div className="min-h-screen bg-white">
      <div className="mx-auto w-full px-4 py-6 sm:px-5 sm:py-8 lg:px-6 lg:py-10 xl:px-8 xl:py-12 mx-30px">
        <div className="grid grid-cols-1 lg:grid-cols-1 gap-6 lg:gap-8 xl:grid-cols-[minmax(0,1fr)_380px]">
          {children}
        </div>
      </div>
    </div>
  );
}
