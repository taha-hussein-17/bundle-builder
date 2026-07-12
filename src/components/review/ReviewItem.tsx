interface Props {
  id: string;
  title: string;
  quantity: number;
  price: number;
  oldPrice?: number | null;
  isMonthly?: boolean;
}

export function ReviewItem({
  id,
  title,
  quantity,
  price,
  oldPrice,
  isMonthly = false,
}: Props) {
  const formatPrice = (value: number) => {
    if (value === 0) return 'FREE';
    if (isMonthly) return `$${value.toFixed(2)}/mo`;
    return `$${value.toFixed(2)}`;
  };

  return (
    <div id={id} className="flex items-center gap-2 py-2 sm:gap-3 sm:py-2.5">
      <div className="flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-[8px] bg-white sm:h-11 sm:w-11">
        <span className="text-[8px] font-medium text-[var(--text-muted)] sm:text-[9px]">
          Img
        </span>
      </div>

      <div className="min-w-0 flex-1">
        <h5 className="truncate text-[13px] font-semibold leading-tight text-[var(--text-primary)] sm:text-[15px]">
          {title}
        </h5>
      </div>

      <div className="flex flex-shrink-0 items-center gap-1 sm:gap-1.5">
        <button className="flex h-6 w-6 items-center justify-center rounded-[6px] border border-[#D1D5DB] bg-white text-[12px] text-[var(--text-primary)] transition-colors hover:border-[var(--primary)] sm:h-7 sm:w-7 sm:text-[14px]">
          −
        </button>

        <span className="w-4 text-center text-[12px] font-medium text-[var(--text-primary)] sm:w-5 sm:text-[14px]">
          {quantity}
        </span>

        <button className="flex h-6 w-6 items-center justify-center rounded-[6px] border border-[#D1D5DB] bg-white text-[12px] text-[var(--text-primary)] transition-colors hover:border-[var(--primary)] sm:h-7 sm:w-7 sm:text-[14px]">
          +
        </button>
      </div>

      <div className="w-[60px] flex-shrink-0 text-right sm:w-[72px]">
        {oldPrice != null && oldPrice > 0 && (
          <p className="text-[11px] text-[var(--text-muted)] line-through sm:text-[12px]">
            ${oldPrice.toFixed(2)}
          </p>
        )}

        <p className="text-[14px] font-bold leading-tight text-[var(--primary-light)] sm:text-[16px]">
          {formatPrice(price)}
        </p>
      </div>
    </div>
  );
}
