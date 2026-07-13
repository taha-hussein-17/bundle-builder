export interface PriceBlockProps {
  originalPrice: number;
  salePrice: number;
}

export function PriceBlock({ originalPrice, salePrice }: PriceBlockProps) {
  return (
    <div className="flex items-baseline  flex-col">
      <h3 className="text-[16px] text-[#D8392B] line-through font-medium">
        ${originalPrice.toFixed(2)}
      </h3>
      <h3 className="text-[26px] font-bold text-[rgba(78,47,210,1)]">
        ${salePrice.toFixed(2)}
      </h3>
    </div>
  );
}
