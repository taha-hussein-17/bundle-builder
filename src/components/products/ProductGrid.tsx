import type { ReactNode } from 'react';

import { ProductCard } from '../product';

export interface ProductGridProps {
  children?: ReactNode;
}

export function ProductGrid({ children }: ProductGridProps) {
  return (
<div className="grid bg-[rgba(237, 244, 255, 1)] grid-cols-1 sm:grid-cols-2 lg:grid-cols-2 xl:grid-cols-2 gap-6 justify-center">    
    {children ? (
        children
      ) : (
        [...Array(5)].map((_, index) => <ProductCard key={index} />)
      )}
    </div>
  );
}
