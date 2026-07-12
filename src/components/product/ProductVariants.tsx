/* eslint-disable @typescript-eslint/no-unused-expressions */
export interface ProductVariantsProps {
  variants: {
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
    <div className="flex gap-2">
      {variants.map((variant) => (
        <button
          key={variant.id}
          onClick={(e) => {
            e.stopPropagation();
            onVariantSelect && onVariantSelect(variant.id);
          }}
          className={`flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg border-2 bg-white transition-colors ${
            selectedVariantId === variant.id
              ? 'border-[rgba(78,47,210,1)]'
              : 'border-[#D1D5DB] hover:border-[rgba(78,47,210,1)]'
          }`}
        >
          <img
            src={variant.image}
            alt={variant.label}
            className="w-6 h-6 object-contain"
          />
          <span className="text-[11px] font-semibold text-[#111827]">
            {variant.label}
          </span>
        </button>
      ))}
    </div>
  );
}
