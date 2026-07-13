import { createContext, type ReactNode,useContext, useEffect, useMemo, useState } from 'react';

import { bundleProducts } from '@/data/products';

export interface ReviewItem {
  id: string;
  productId: string;
  variantId: string;
  title: string;
  image: string;
  category: 'cameras' | 'plans' | 'sensors' | 'accessories';
  variantLabel: string;
  quantity: number;
  unitPrice: number;
  originalPrice: number;
  totalPrice: number;
}

export interface BundleState {
  currentStep: number;
  selectedVariants: Record<string, string>;
  quantities: Record<string, Record<string, number>>;
}

export interface BundleActions {
  increaseQuantity: (productId: string) => void;
  decreaseQuantity: (productId: string) => void;
  increaseVariantQuantity: (productId: string, variantId: string) => void;
  decreaseVariantQuantity: (productId: string, variantId: string) => void;
  selectVariant: (productId: string, variantId: string) => void;
  nextStep: () => void;
  previousStep: () => void;
  setStep: (step: number) => void;
  saveBundle: () => void;
  clearBundle: () => void;
}

export interface BundleComputed {
  selectedCount: number;
  subtotal: number;
  discount: number;
  total: number;
  reviewItems: ReviewItem[];
  cameraItems: ReviewItem[];
  planItems: ReviewItem[];
  sensorItems: ReviewItem[];
  accessoryItems: ReviewItem[];
}

interface BundleContextType extends BundleState, BundleActions, BundleComputed {}

const BundleContext = createContext<BundleContextType | undefined>(undefined);

export function BundleProvider({ children }: { children: ReactNode }) {
  const [currentStep, setCurrentStep] = useState(1);

  const [quantities, setQuantities] = useState<Record<string, Record<string, number>>>(() => {
    const initial: Record<string, Record<string, number>> = {};
    const allProducts = [
      ...bundleProducts.cameras,
      ...bundleProducts.plans,
      ...bundleProducts.sensors,
      ...bundleProducts.accessories,
    ];
    allProducts.forEach((product) => {
      if (product.colors.length > 0) {
        // Initialize all variants with 0
        initial[product.id] = {};
        product.colors.forEach((color) => {
          initial[product.id][color.id] = 0;
        });
      } else {
        // Use virtual 'default' variant for products without colors
        initial[product.id] = { default: 0 };
      }
    });
    // Set default selected variant quantity for first camera
    if (bundleProducts.cameras[0].colors.length > 0) {
      initial[bundleProducts.cameras[0].id][bundleProducts.cameras[0].defaultColorId] = 1;
    } else {
      initial[bundleProducts.cameras[0].id].default = 1;
    }
    return initial;
  });

  const [selectedVariants, setSelectedVariants] = useState<Record<string, string>>(() => {
    const initial: Record<string, string> = {};
    const allProducts = [
      ...bundleProducts.cameras,
      ...bundleProducts.plans,
      ...bundleProducts.sensors,
      ...bundleProducts.accessories,
    ];
    allProducts.forEach((product) => {
      initial[product.id] = product.defaultColorId || 'default';
    });
    return initial;
  });

  // Restore bundle state from localStorage on mount
  useEffect(() => {
    const savedState = localStorage.getItem('bundleState');
    if (savedState) {
      try {
        const parsed = JSON.parse(savedState);
        // eslint-disable-next-line react-hooks/set-state-in-effect
        if (parsed.currentStep) setCurrentStep(parsed.currentStep);
        if (parsed.selectedVariants) setSelectedVariants(parsed.selectedVariants);
        if (parsed.quantities) setQuantities(parsed.quantities);
      } catch (error) {
        console.error('Failed to restore bundle state:', error);
      }
    }
  }, []);

  // Create product map for O(1) lookups
  const productMap = useMemo(
    () => {
      const allProducts = [
        ...bundleProducts.cameras,
        ...bundleProducts.plans,
        ...bundleProducts.sensors,
        ...bundleProducts.accessories,
      ];
      return Object.fromEntries(
        allProducts.map((product) => [product.id, product])
      );
    },
    []
  );

  const increaseQuantity = (productId: string) => {
    setQuantities((prev) => {
      const selectedVariantId = selectedVariants[productId] || 'default';
      const currentQuantity = prev[productId]?.[selectedVariantId] || 0;
      return {
        ...prev,
        [productId]: {
          ...prev[productId],
          [selectedVariantId]: currentQuantity + 1,
        },
      };
    });
  };

  const decreaseQuantity = (productId: string) => {
    setQuantities((prev) => {
      const selectedVariantId = selectedVariants[productId] || 'default';
      const currentQuantity = prev[productId]?.[selectedVariantId] || 0;
      const newQuantity = Math.max(0, currentQuantity - 1);
      return {
        ...prev,
        [productId]: {
          ...prev[productId],
          [selectedVariantId]: newQuantity,
        },
      };
    });
  };

  const increaseVariantQuantity = (productId: string, variantId: string) => {
    setQuantities((prev) => {
      const currentQuantity = prev[productId]?.[variantId] || 0;
      return {
        ...prev,
        [productId]: {
          ...prev[productId],
          [variantId]: currentQuantity + 1,
        },
      };
    });
  };

  const decreaseVariantQuantity = (productId: string, variantId: string) => {
    setQuantities((prev) => {
      const currentQuantity = prev[productId]?.[variantId] || 0;
      const newQuantity = Math.max(0, currentQuantity - 1);
      return {
        ...prev,
        [productId]: {
          ...prev[productId],
          [variantId]: newQuantity,
        },
      };
    });
  };

  const selectVariant = (productId: string, variantId: string) => {
    setSelectedVariants((prev) => ({ ...prev, [productId]: variantId }));
  };

  const nextStep = () => {
    setCurrentStep((prev) => Math.min(prev + 1, 4));
  };

  const previousStep = () => {
    setCurrentStep((prev) => Math.max(prev - 1, 1));
  };

const setStep = (step: number) => {
  setCurrentStep((prev) => (prev === step ? 0 : step));
};

  const saveBundle = () => {
    const bundleState = {
      currentStep,
      selectedVariants,
      quantities,
    };
    localStorage.setItem('bundleState', JSON.stringify(bundleState));
  };

  const clearBundle = () => {
    localStorage.removeItem('bundleState');
  };

  // Computed values
  const selectedCount = useMemo(() => {
    return Object.values(quantities).filter((variantQuantities) =>
      Object.values(variantQuantities).some((qty) => qty > 0)
    ).length;
  }, [quantities]);

  const subtotal = useMemo(() => {
    return Object.entries(quantities).reduce((total, [productId, variantQuantities]) => {
      const product = productMap[productId];
      if (!product) return total;
      const productTotal = Object.values(variantQuantities).reduce(
        (sum, qty) => sum + product.originalPrice * qty,
        0
      );
      return total + productTotal;
    }, 0);
  }, [quantities, productMap]);

  const discount = useMemo(() => {
    return Object.entries(quantities).reduce((total, [productId, variantQuantities]) => {
      const product = productMap[productId];
      if (!product) return total;
      const savings = product.originalPrice - product.salePrice;
      const productDiscount = Object.values(variantQuantities).reduce(
        (sum, qty) => sum + savings * qty,
        0
      );
      return total + productDiscount;
    }, 0);
  }, [quantities, productMap]);

  const total = useMemo(() => {
    return Object.entries(quantities).reduce((total, [productId, variantQuantities]) => {
      const product = productMap[productId];
      if (!product) return total;
      const productTotal = Object.values(variantQuantities).reduce(
        (sum, qty) => sum + product.salePrice * qty,
        0
      );
      return total + productTotal;
    }, 0);
  }, [quantities, productMap]);

  // Review item selectors
  const reviewItems = useMemo(() => {
    const items: ReviewItem[] = [];
    Object.entries(quantities).forEach(([productId, variantQuantities]) => {
      const product = productMap[productId];
      if (!product) return;

      // Determine category
      let category: 'cameras' | 'plans' | 'sensors' | 'accessories';
      if (bundleProducts.cameras.some((p) => p.id === productId)) {
        category = 'cameras';
      } else if (bundleProducts.plans.some((p) => p.id === productId)) {
        category = 'plans';
      } else if (bundleProducts.sensors.some((p) => p.id === productId)) {
        category = 'sensors';
      } else {
        category = 'accessories';
      }

      // Generate review item for each variant with quantity > 0
      Object.entries(variantQuantities).forEach(([variantId, quantity]) => {
        if (quantity === 0) return;

        // Get variant image if available
        const selectedVariant = product.colors.find(
          (color) => color.id === variantId
        );
        const image = selectedVariant?.image || product.mainImage;
        const variantLabel = selectedVariant?.label || '';

        items.push({
          id: `${productId}-${variantId}`,
          productId,
          variantId,
          title: product.title,
          image,
          category,
          variantLabel,
          quantity,
          unitPrice: product.salePrice,
          originalPrice: product.originalPrice,
          totalPrice: product.salePrice * quantity,
        });
      });
    });
    return items;
  }, [quantities, productMap]);

  const cameraItems = useMemo(
    () => reviewItems.filter((item) => item.category === 'cameras'),
    [reviewItems]
  );

  const planItems = useMemo(
    () => reviewItems.filter((item) => item.category === 'plans'),
    [reviewItems]
  );

  const sensorItems = useMemo(
    () => reviewItems.filter((item) => item.category === 'sensors'),
    [reviewItems]
  );

  const accessoryItems = useMemo(
    () => reviewItems.filter((item) => item.category === 'accessories'),
    [reviewItems]
  );

  const value: BundleContextType = {
    // State
    currentStep,
    selectedVariants,
    quantities,

    // Actions
    increaseQuantity,
    decreaseQuantity,
    increaseVariantQuantity,
    decreaseVariantQuantity,
    selectVariant,
    nextStep,
    previousStep,
    setStep,
    saveBundle,
    clearBundle,

    // Computed values
    selectedCount,
    subtotal,
    discount,
    total,
    reviewItems,
    cameraItems,
    planItems,
    sensorItems,
    accessoryItems,
  };

  return <BundleContext.Provider value={value}>{children}</BundleContext.Provider>;
}

// eslint-disable-next-line react-refresh/only-export-components
export function useBundle() {
  const context = useContext(BundleContext);
  if (context === undefined) {
    throw new Error('useBundle must be used within a BundleProvider');
  }
  return context;
}
