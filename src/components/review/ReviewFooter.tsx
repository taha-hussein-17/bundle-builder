import { CheckoutButton } from './CheckoutButton';
import { GuaranteeBadge } from './GuaranteeBadge';

export function ReviewFooter() {
  return (
    <div className="pt-3 sm:pt-4">
      <div className="flex items-end justify-between gap-3 sm:gap-4">
        <GuaranteeBadge />

        <div className="flex flex-col items-end gap-1 sm:gap-1.5">
          <span className="inline-flex rounded-[4px] bg-[var(--primary)] px-2 py-0.5 text-[9px] font-semibold text-white sm:px-2.5 sm:py-1 sm:text-[10px]">
            as low as $19.19/mo
          </span>

          <div className="flex items-end gap-1.5 sm:gap-2">
            <p className="text-[16px] font-medium text-[var(--text-muted)] line-through sm:text-[18px]">
              $238.81
            </p>
            <h2 className="text-[22px] font-bold leading-none text-[var(--primary)] sm:text-[26px]">
              $187.89
            </h2>
          </div>
        </div>
      </div>

      <p className="mt-3 text-center text-[13px] font-medium text-[var(--accent-green)] sm:mt-4 sm:text-[14px]">
        Congrats! You&apos;re saving $50.92 on your security bundle!
      </p>

      <CheckoutButton />

      <button className="mt-2 w-full cursor-pointer pb-1 text-center text-[13px] italic text-[var(--primary)] underline underline-offset-2 sm:mt-3 sm:text-[14px]">
        Save my system for later
      </button>
    </div>
  );
}
