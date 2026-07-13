export interface ProductBadgeProps {
  discountPercent?: number;
}

export function ProductBadge({ discountPercent = 22 }: ProductBadgeProps) {
  return (
    <span className=" inline-flex items-center justify-center px-3 py-1 rounded-xl bg-[rgba(78,47,210,1)] text-white text-xs font-bold"
>
      Save {discountPercent}%
    </span>
  );
}
