/* eslint-disable @typescript-eslint/no-unused-expressions */
export interface ProductVariantsProps {
  variants?: {
    id: string;
    label: string;
    image: string;
  }[];
  selectedVariantId?: string;
  onVariantSelect?: (id: string) => void;
}

export function ProductVariants({
  variants,
  selectedVariantId,
  onVariantSelect,
}: ProductVariantsProps) {
  if (!variants || variants.length === 0) return null;

  return (
    <div className="flex product-variants-container gap-1 flex-wrap">
      {variants.map((variant) => {
        const active = selectedVariantId === variant.id;
        return (
          <button
            key={variant.id}
            onClick={(e) => {
              e.stopPropagation();
              onVariantSelect && onVariantSelect(variant.id);
            }}
            className={`flex product-variant items-center px-[1px] py-[3px] rounded-[2px] border-[0.5px] bg-white transition-colors ${
              active
                ? 'border-[rgba(78,47,210,1)]'
                : 'border-[#D1D5DB] hover:border-[rgba(78,47,210,1)]'
            }`}
          >
            <img
              src={variant.image}
              alt={variant.label}
              className=" product-variant-image object-contain"
            />
            <span className={` product-variant-text ${
              active ? 'text-[rgba(78,47,210,1)]' : 'text-gray-700'
            }`}>
              {variant.label}
            </span>
          </button>
        );
      })}
    </div>
  );
}
