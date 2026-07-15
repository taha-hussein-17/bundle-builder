import type { ReviewItem as ReviewItemType } from '@/context/BundleContext';

interface Props {
  item: ReviewItemType;
  onDecrement?: (productId: string, variantId: string) => void;
  onIncrement?: (productId: string, variantId: string) => void;
}

export function ReviewItem({ item, onDecrement, onIncrement }: Props) {
  const formatPrice = (value: number) => {
    if (value === 0) return 'FREE';
    return `$${value.toFixed(2)}`;
  };

  return (
    <div id={item.id} className="flex items-center gap-2 py-2 sm:gap-2 sm:py-2.5">
      <div className="flex h-[41px] w-[41px] flex-shrink-0 items-center justify-center rounded-[5px] bg-white sm:h-11 sm:w-11">
        <img
          src={item.image}
          alt={item.title}
          className="h-full w-full object-contain p-1"
        />
      </div>

      <div className="min-w-0 flex-1">
        <h6 className="truncate text-[14px] font-medium letter-spacing-[0.5%] text-[var(--text-primary)] sm:text-[14px]">
          {item.title}
        </h6>
        {item.variantLabel && (
          <p className="text-[12px] text-[var(--text-muted)] sm:text-[13px]">
            {item.variantLabel}
          </p>
        )}
      </div>

      <div className="flex flex-shrink-0 items-center gap-1 px-2 sm:gap-1.5">
        <button
          onClick={() => onDecrement?.(item.productId, item.variantId)}
          className="flex h-[20px] w-[20px] font-bold items-center justify-center rounded-[4px] bg-white text-[12px] text-[#575757] transition-colors hover:border-[var(--primary)] sm:h-7 sm:w-7 sm:text-[14px]"
        >
          −
        </button>

        <span className="w-4 text-center text-[14px] font-medium sm:w-5 sm:text-[14px]">
          {item.quantity}
        </span>

        <button
          onClick={() => onIncrement?.(item.productId, item.variantId)}
          className="flex h-[20px] w-[20px] font-bold items-center justify-center rounded-[4px] bg-white text-[12px] text-[#575757] transition-colors hover:border-[var(--primary)] sm:h-7 sm:w-7 sm:text-[14px]"
        >
          +
        </button>
      </div>

      <div className="flex-shrink-0 text-right">
        {item.originalPrice > item.unitPrice && (
          <p className="text-[14px] font-bold review-item-price text-[#6F7882] line-through sm:text-[12px]">
            {formatPrice(item.originalPrice)}
          </p>
        )}
        <p className="text-[14px] font-bold review-item-price  text-[#4E2FD2] sm:text-[16px]">
          {formatPrice(item.totalPrice)}
        </p>
      </div>
    </div>
  );
}
