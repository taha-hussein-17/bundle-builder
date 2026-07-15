import type { ReactNode } from 'react';

import { useBundle } from '@/context/BundleContext';
import { type Product } from '@/data/products';

import { ProductCard } from '../product';

export interface ProductGridProps {
  children?: ReactNode;
  products: Product[];
}

export function ProductGrid({ children, products }: ProductGridProps) {
  const {
    selectedVariants,
    quantities,
    increaseQuantity,
    decreaseQuantity,
    selectVariant,
  } = useBundle();

  const getProductImage = (product: Product) => {
    const selectedColorId = selectedVariants[product.id];
    const selectedColor = product.colors.find(
      (color) => color.id === selectedColorId
    );
    return selectedColor?.image || product.mainImage;
  };

  const isSelected = (product: Product) => {
    const variantQuantities = quantities[product.id] || {};
    if (product.colors.length > 0) {
      return Object.values(variantQuantities).some((qty) => qty > 0);
    } else {
      return variantQuantities.default > 0;
    }
  };

  return (
    <div className="flex flex-wrap items-stretch justify-center gap-[15px] mx-2">
      {children ? (
        children
      ) : (
        products.map((product) => (
          <div
            key={product.id}
            className="
              flex
              w-[full]
              sm:w-[calc(33.33%-16px)]
              md:w-[calc(25%-16px)]
              lg:w-[calc(20%-20px)]
              xl:w-[calc(50%-12px)]
            "
          >
            <ProductCard
              key={product.id}
              product={{
                badge:
                  product.savePercent > 0
                    ? { discountPercent: product.savePercent }
                    : undefined,
                image: {
                  src: getProductImage(product),
                  alt: product.title,
                  mainImage: ''
                },
                info: {
                  title: product.title,
                  description: product.description,
                },
                price: {
                  originalPrice: product.originalPrice,
                  salePrice: product.salePrice,
                },
                variants: product.colors,
                quantity: quantities[product.id]?.[selectedVariants[product.id]] || 0,
                onQuantityIncrement: () => increaseQuantity(product.id),
                onQuantityDecrement: () => decreaseQuantity(product.id),
                selectedVariantId: selectedVariants[product.id],
                onVariantSelect: (colorId) => selectVariant(product.id, colorId),
              }}
              selected={isSelected(product)}
            />
          </div>
        ))
      )}
    </div>
  );
}
