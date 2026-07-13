import { useBundle } from '@/context/BundleContext';

import { CheckoutButton } from './CheckoutButton';
import { GuaranteeBadge } from './GuaranteeBadge';

export function ReviewFooter() {
  const { subtotal, discount, total, saveBundle } = useBundle();

  const formatPrice = (value: number) => `$${value.toFixed(2)}`;

  const handleSave = () => {
    saveBundle();
    alert('System saved successfully!');
  };

  return (
    <div className="pt-3 sm:pt-4">
      <div className="flex items-end justify-between gap-3 sm:gap-4">
        <GuaranteeBadge />

        <div className="flex flex-col items-end gap-1 sm:gap-1.5">
          <span className="flex rounded-[3px] bg-[var(--primary)] items-center justify-center px-[8px] py-[5px] text-[12px] font-semibold text-white sm:px-2.5 sm:py-1">
            as low as ${((total / 12).toFixed(2))}/mo
          </span>

          <div className="flex items-end gap-1.5 sm:gap-2">
            <p className="text-[20px] font-medium text-[#6F7882] line-through sm:text-[18px]">
              {formatPrice(subtotal)}
            </p>
            <h2 className="text-[24px] font-bold leading-none text-[var(--primary)] sm:text-[26px]">
              {formatPrice(total)}
            </h2>
          </div>
        </div>
      </div>

      {discount > 0 && (
        <p className="mt-3 text-center text-[13px] font-medium text-[var(--accent-green)] sm:mt-4 sm:text-[14px]">
          Congrats! You&apos;re saving {formatPrice(discount)} on your security bundle!
        </p>
      )}

      <CheckoutButton />

      <button
        onClick={handleSave}
        className="mt-2 w-full cursor-pointer pb-1 text-center text-[13px] italic text-[#484848] underline underline-offset-2 sm:mt-3 sm:text-[14px]"
      >
        Save my system for later
      </button>
    </div>
  );
}
