/* eslint-disable @typescript-eslint/no-unused-expressions */
import { clsx } from 'clsx';
import type { ReactNode } from 'react';

import { PriceBlock, type PriceBlockProps } from './PriceBlock';
import { ProductBadge, type ProductBadgeProps } from './ProductBadge';
import { type ProductImageProps } from './ProductImage';
import { type ProductInfoProps } from './ProductInfo';
import { ProductVariants, type ProductVariantsProps } from './ProductVariants';
import { QuantityStepper } from './QuantityStepper';

export interface ProductCardProps {
  children?: ReactNode;
  selected?: boolean;
  onSelect?: () => void;
  product: {
    badge?: ProductBadgeProps;
    image: ProductImageProps;
    info: ProductInfoProps;
    price: PriceBlockProps;
    variants?: ProductVariantsProps['variants'];
    selectedVariantId?: ProductVariantsProps['selectedVariantId'];
    onVariantSelect?: ProductVariantsProps['onVariantSelect'];
    quantity?: number;
    onQuantityIncrement?: () => void;
    onQuantityDecrement?: () => void;
  };
}

export function ProductCard({
  children,
  selected = false,
  onSelect,
  product,
}: ProductCardProps) {
  return (
    <div
      onClick={onSelect}
      className={clsx(
        "relative rounded-[16px] bg-white p-4 sm:p-6 flex flex-col xl:flex-row gap-4 transition-all cursor-pointer border-2 overflow-hidden",
        selected
          ? "border-[rgba(78,47,210,1)] shadow-lg -translate-y-1"
          : "border-[#E5E7EB] shadow-sm hover:shadow-md hover:-translate-y-0.5"
      )}
    >
      {children ? (
        children
      ) : (
        <>
          {/* Image (top on mobile, left on xl+) */}
          <div className="relative w-full xl:w-40 lg:w-48 flex-shrink-0 flex items-center justify-center bg-white">
            {product.badge && (
              <div className="absolute top-0 left-0 z-10">
                <ProductBadge {...product.badge} />
              </div>
            )}
            <div className="w-full  h-48 md xl:h-auto xl:w-full xl:aspect-square flex items-center justify-center">
              <img
                src={product.image.src}
                alt={product.image.alt}
                className="min-w-full max-h-full md object-contain"
              />
            </div>
          </div>

          {/* Right: Content */}
          <div className="flex-1 flex flex-col justify-between gap-4">
            {/* Top Content: Title, Description, Learn More */}
            <div className="space-y-2">
              <h3 className="text-xl sm:text-2xl font-bold text-[#111827]">
                {product.info.title}
              </h3>
              <p className="text-sm sm:text-[14px] text-[#6B7280] leading-relaxed">
                {product.info.description}
              </p>
              <a
                href="#"
                className="text-sm sm:text-[13px] text-[rgba(78,47,210,1)] font-semibold underline inline-flex items-center"
              >
                Learn More
              </a>
            </div>

            {/* Variants */}
            <ProductVariants
              variants={product.variants}
              selectedVariantId={product.selectedVariantId}
              onVariantSelect={product.onVariantSelect}
            />

            {/* Bottom: Quantity & Price */}
            <div className="flex items-center justify-between">
              <QuantityStepper
                quantity={product.quantity}
                onIncrement={(e) => {
                  e.stopPropagation();
                  product.onQuantityIncrement && product.onQuantityIncrement();
                }}
                onDecrement={(e) => {
                  e.stopPropagation();
                  product.onQuantityDecrement && product.onQuantityDecrement();
                }}
              />
              <PriceBlock {...product.price} />
            </div>
          </div>
        </>
      )}
    </div>
  );
}