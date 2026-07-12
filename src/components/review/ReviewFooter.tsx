import guaranteeBadge from "@/assets/images/reviewImage.png";

import { CheckoutButton } from "./CheckoutButton";

export function ReviewFooter() {
  return (
    <div className="pt-6">
      <div className="flex items-end justify-between">
        <img
          src={guaranteeBadge}
          alt="Guarantee"
          className="w-28 h-28 object-contain"
        />

        <div className="flex flex-col items-end gap-2">
          <span className="inline-flex rounded-md bg-[var(--primary)] px-3 py-1 text-[11px] text-white">
            as low as $19/mo
          </span>
          
          <div className="flex items-end gap-2">
            <p className="text-[22px] text-gray-400 line-through font-medium">
              $238.81
            </p>
            <h2 className="text-[28px] font-bold text-[var(--primary)]">
              $187.89
            </h2>
          </div>
        </div>
      </div>

      <p className="text-center text-[16px] font-medium text-[#10B981] mt-5">
        Congrats! You're saving $50.92 on your security bundle!
      </p>

      <CheckoutButton />

      <button className="mt-4 w-full cursor-pointer text-center text-[16px] italic text-[var(--primary)] border-b border-[#DCE7F7] pb-1">
        Save my system for later
      </button>
    </div>
  );
}