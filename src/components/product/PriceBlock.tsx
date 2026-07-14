export interface PriceBlockProps {
  originalPrice: number;
  salePrice: number;
}

export function PriceBlock({ originalPrice, salePrice }: PriceBlockProps) {
  return (
    <div className="flex   flex-col">
      <p className="text-[16px] price-quantity text-[#D8392B] line-through font-regular">
        ${originalPrice.toFixed(2)}
      </p>
      <p className="text-[16px] price-quantity text-[rgba(78,47,210,1)]">
        ${salePrice.toFixed(2)}
      </p>
    </div>
  );
}
