import type { ReactNode } from 'react';

import { PriceBlock } from './PriceBlock';
import { ProductBadge } from './ProductBadge';
import { ProductImage } from './ProductImage';
import { ProductInfo } from './ProductInfo';
import { ProductVariants } from './ProductVariants';
import { QuantityStepper } from './QuantityStepper';

export interface ProductCardProps {
  children?: ReactNode;
}

export function ProductCard({ children }: ProductCardProps) {
  return (
    <div className="flex flex-col gap-3 p-4 rounded-xl bg-white shadow-sm hover:shadow-md transition">
      {children ? (
        children
      ) : (
        <div className="relative rounded-xl  bg-white p-4  flex gap-4 hover:shadow-md transition">
          {/* Left */}
          <div className="w-[110px] shrink-0 flex flex-col items-center">
            <ProductBadge />

            <div className="mt-3 h-[90px] w-[90px] flex items-center justify-center">
              <ProductImage />
            </div>
          </div>

          {/* Right */}
          <div className="flex-1 flex flex-col">
            <ProductInfo />

            <div className="mt-3">
              <ProductVariants />
            </div>

            <div className="mt-auto flex items-end justify-between">
              <QuantityStepper />
              <PriceBlock />
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
