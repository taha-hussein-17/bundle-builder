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
        "relative product-card-container h-full rounded-[10px] bg-white border-2 overflow-hidden transition-all",
        selected
          ? "border-[rgba(78,47,210,1)] shadow-lg "
          : "border-[#E5E7EB]  hover:shadow-sm hover:-translate-y-0.5",
      )}
    >
      {children ? (
        children
      ) : (
        <>
         {product.badge && (
              <div className="absolute product-badge  z-[10] rounded-xl bg-[rgba(78,47,210,1)] text-white inline-flex items-center justify-center">
                <ProductBadge {...product.badge} />
              </div>
            )}
          {/* Image */}
          <div
            className={clsx(
              " flex-shrink-0 product-image flex items-center justify-center bg-white rounded-[5px] overflow-hidden"
            )}
          >
           
            <img
              src={product.image.src}
              alt={product.image.alt}
              className="min-h-full min-w-full object-contain"
            />
          </div>

          {/* Content */}
          <div className="flex-1 flex flex-col items-space-between justify-center -mt-1  gap-[6px] ">
            {/* Top Content: Title, Description, Learn More */}
            <div>
              <h3 className="text-lg text[16px]  font-bold text-[#111827]">
                {product.info.title}
              </h3>
              <p
                className={clsx(
                  "text-[#6B7280]  product-description"
                )}
              >
                {product.info.description}
                 <a
                href="#"
                className={clsx(
                  "text-[rgba(78,47,210,1)] px-1 py-1 learn-more-btn rounded-md font-[500] underline inline-flex items-center",
                  // Default (below 1300px) - vertical text size
                  "text-sm",
                  // 1300px and above - horizontal text size
                  "min-[1300px]:text-xs"
                )}
              >
                Learn More
              </a>
              </p>
            </div>

            {/* Variants */}
            <ProductVariants
              variants={product.variants ? product.variants : []}
              selectedVariantId={product.selectedVariantId}
              onVariantSelect={product.onVariantSelect}
            />

            {/* Bottom: Quantity & Price */}
            <div className="flex items-center justify-between -mt-1">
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
