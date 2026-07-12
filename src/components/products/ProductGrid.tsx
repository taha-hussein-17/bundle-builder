import type { ReactNode } from 'react';
import { useState } from 'react';

import { cameraProducts, type Product } from '@/data/products';

import { ProductCard } from '../product';

export interface ProductGridProps {
  children?: ReactNode;
}

export function ProductGrid({ children }: ProductGridProps) {
  // Initialize first 2 as selected
  const [selectedIds, setSelectedIds] = useState<string[]>([
    cameraProducts[0].id,
    cameraProducts[1].id,
  ]);
  
  const [quantities, setQuantities] = useState<Record<string, number>>(() => {
    const initial: Record<string, number> = {};
    cameraProducts.forEach((product) => {
      initial[product.id] = 0;
    });
    initial[cameraProducts[0].id] = 1;
    return initial;
  });
  
  const [selectedColors, setSelectedColors] = useState<Record<string, string>>(() => {
    const initial: Record<string, string> = {};
    cameraProducts.forEach((product) => {
      initial[product.id] = product.defaultColorId;
    });
    return initial;
  });

  const toggleSelection = (id: string) => {
    setSelectedIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const incrementQuantity = (id: string) => {
    setQuantities((prev) => ({ ...prev, [id]: (prev[id] || 0) + 1 }));
  };

  const decrementQuantity = (id: string) => {
    setQuantities((prev) => ({
      ...prev,
      [id]: Math.max(0, (prev[id] || 0) - 1),
    }));
  };

  const selectColor = (productId: string, colorId: string) => {
    setSelectedColors((prev) => ({ ...prev, [productId]: colorId }));
  };

  const getProductImage = (product: Product) => {
    const selectedColorId = selectedColors[product.id];
    const selectedColor = product.colors.find(
      (color) => color.id === selectedColorId
    );
    return selectedColor?.image || product.mainImage;
  };

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5 xl:grid-cols-2 gap-6">
      {children ? (
        children
      ) : (
        cameraProducts.map((product) => (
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
              quantity: quantities[product.id],
              onQuantityIncrement: () => incrementQuantity(product.id),
              onQuantityDecrement: () => decrementQuantity(product.id),
              selectedVariantId: selectedColors[product.id],
              onVariantSelect: (colorId) => selectColor(product.id, colorId),
            }}
            selected={selectedIds.includes(product.id)}
            onSelect={() => toggleSelection(product.id)}
          />
        ))
      )}
    </div>
  );
}
