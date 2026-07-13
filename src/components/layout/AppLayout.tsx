import type { ReactNode } from 'react';

export interface AppLayoutProps {
  children: ReactNode;
}

export function AppLayout({ children }: AppLayoutProps) {
  return (
    <div className="min-h-screen container bg-white sm:container-12 lg:container-12 mx-auto w-full">
      <div className="mx-auto w-full px-4 py-6 sm:px-5 sm:py-8 lg:px-6 lg:py-10 xl:px-8 xl:py-12 mx-30px">
        <div className="grid grid-cols-1 mx-auto  gap-6 lg:gap-8 xl:grid-cols-[minmax(0,1fr)_400px]">
          {children}
        </div>
      </div>
    </div>
  );
}
