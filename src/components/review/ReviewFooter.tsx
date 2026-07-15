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
      <div className="flex items-center footer-content justify-around  gap-3 sm:gap-4">
        <div className="flex items-center gap-5 justify-center">
          <GuaranteeBadge />
         <div className="flex flex-col text-[18px] gap-[25px] footer-description">
           <h6 className="font-[500]">30-day hassle-free returns </h6>
          <p className=' font-[500]'>If you're not totally in love with the product, we will refund you 100%.</p>
         </div>
        </div>

        <div className="flex padge-price  sm:w-[400px] flex-col items-end gap-1 sm:gap-1.5">
          <span className="flex rounded-[3px] bg-[var(--primary)] review-footer-padge items-center justify-center px-[4px] py-[2px] text-[12px] letter-spacing-[-5%] font-[var(--font-qilory)] text-white ">
            as low as ${((total / 12).toFixed(2))}/mo
          </span>

          <div className="flex items-end justify-end gap-1.5 sm:gap-2">
            <h6 className=" ">
              
              
            </h6>
            <h6 className="text-[24px] font-bold total-price-review leading-none text-[var(--primary)]">
              <sub className='text-[18px] sub-total-price-review font-medium text-[#6F7882] line-through'>{formatPrice(subtotal)}</sub>
              {formatPrice(total)}
            </h6>
          </div>
        </div>
      </div>

      {discount > 0 && (
        <p className="mt-3 text-center congrats-text text-[14px] font-[500] text-[var(--accent-green)] sm:mt-4 sm:text-[14px]">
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
