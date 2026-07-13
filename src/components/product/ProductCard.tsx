/* eslint-disable @typescript-eslint/no-unused-expressions */
import { clsx } from 'clsx';
import type { ReactNode } from 'react';

import { PriceBlock, type PriceBlockProps } from './PriceBlock';
import { ProductBadge, type ProductBadgeProps } from './ProductBadge';
import { type ProductImageProps } from './ProductImage';
import { type ProductInfoProps } from './ProductInfo';
import { ProductVariants, type ProductVariantsProps } from './ProductVariants';
import { QuantityStepper } from './QuantityStepper';

export type ProductCardLayout = 'horizontal' | 'vertical';

export interface ProductCardProps {
  children?: ReactNode;
  selected?: boolean;
  layout?: ProductCardLayout;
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
  product,
}: ProductCardProps) {

  return (
    <div
      className={clsx(
        "relative rounded-[10px] bg-white border-2 overflow-hidden transition-all",
        selected
          ? "border-[rgba(78,47,210,1)] shadow-lg -translate-y-1"
          : "border-[#E5E7EB] shadow-sm hover:shadow-md hover:-translate-y-0.5",
        // Default (below 1300px) - vertical layout
        "w-full h-full py-[15px] px-[11px] flex-col gap-[19px]",
        // 1300px and above - horizontal layout
        "min-[1300px]:w-full min-[1300px]:m-h-[400px] min-[1300px]:p-[11px] min-[1280px]:flex-row min-[1300px]:gap-[19px]",
        "flex"
      )}
    >
      {children ? (
        children
      ) : (
        <>
          {/* Image */}
          <div
            className={clsx(
              "relative flex-shrink-0 flex items-center justify-center bg-white rounded-[5px] overflow-hidden",
              // Default (below 1300px) - vertical image dimensions
              "w-[202.6px] ",
              // 1300px and above - horizontal image dimensions
              "min-[1280px]:w-[101px] "
            )}
          >
            {product.badge && (
              <div className="absolute top-0 left-0 z-[10]">
                <ProductBadge {...product.badge} />
              </div>
            )}
            <img
              src={product.image.src}
              alt={product.image.alt}
              className="min-h-full min-w-full object-contain"
            />
          </div>

          {/* Content */}
          <div className="flex-1 flex flex-col justify-between gap-[19px]">
            {/* Top Content: Title, Description, Learn More */}
            <div className="space-y-2">
              <h3 className="text-lg sm:text-xl font-bold text-[#111827]">
                {product.info.title}
              </h3>
              <p
                className={clsx(
                  "text-[#6B7280] leading-relaxed",
                  // Default (below 1300px) - vertical text size
                  "text-sm",
                  // 1300px and above - horizontal text size
                  "min-[1300px]:text-xs min-[1300px]:sm:text-sm"
                )}
              >
                {product.info.description}
              </p>
              <a
                href="#"
                className={clsx(
                  "text-[rgba(78,47,210,1)] font-semibold underline inline-flex items-center",
                  // Default (below 1300px) - vertical text size
                  "text-sm",
                  // 1300px and above - horizontal text size
                  "min-[1300px]:text-xs"
                )}
              >
                Learn More
              </a>
            </div>

            {/* Variants */}
            <ProductVariants
              variants={product.variants ? product.variants : []}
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