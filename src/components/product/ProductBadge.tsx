export interface ProductBadgeProps {
  discountPercent?: number;
}

export function ProductBadge({ discountPercent = 22 }: ProductBadgeProps) {
  return (
    <span className="inline-flex padge-text text-[12px] "
>
      Save {discountPercent}%
    </span>
  );
}
