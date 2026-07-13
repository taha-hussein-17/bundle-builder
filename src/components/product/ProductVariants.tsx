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
    <div className="flex gap-2 flex-wrap">
      {variants.map((variant) => {
        const active = selectedVariantId === variant.id;
        return (
          <button
            key={variant.id}
            onClick={(e) => {
              e.stopPropagation();
              onVariantSelect && onVariantSelect(variant.id);
            }}
            className={`flex items-center gap-1.5 px-2.5 rounded-[2px] border-[0.5px] bg-white transition-colors ${
              active
                ? 'border-[rgba(78,47,210,1)]'
                : 'border-[#D1D5DB] hover:border-[rgba(78,47,210,1)]'
            }`}
          >
            <img
              src={variant.image}
              alt={variant.label}
              className="w-[28px] h-[28px] lg:w-[25px] lg:h-[25px] md:w-[25px] md:h-[25px] object-contain"
            />
            <span className={`text-[10px] font-semibold ${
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
