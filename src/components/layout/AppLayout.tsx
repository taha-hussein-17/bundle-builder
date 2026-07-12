import type { ReactNode } from 'react';

export interface AppLayoutProps {
  children: ReactNode;
}

export function AppLayout({ children }: AppLayoutProps) {
  return (
    <div className="min-h-screen bg-white">
      <div className="mx-auto w-full max-w-[1440px] px-6 py-10 xl:px-10">
        {/* Header */}
        <header className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900">Let's get started!</h1>
        </header>

        {/* Main Content Grid */}
        <div className="grid grid-cols-1 xl:grid-cols-[minmax(0,1fr)_400px] gap-8">
          {children}
        </div>
      </div>
    </div>
  );
}
