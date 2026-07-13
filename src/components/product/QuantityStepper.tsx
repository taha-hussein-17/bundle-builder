import type { MouseEvent } from 'react';

export interface QuantityStepperProps {
   quantity?: number;
  onIncrement?: (e: MouseEvent<HTMLButtonElement>) => void;
  onDecrement?: (e: MouseEvent<HTMLButtonElement>) => void;
}

export function QuantityStepper({
  quantity = 1,
  onIncrement,
  onDecrement,
}: QuantityStepperProps) {
  return (
    <div className="flex items-center gap-2">
     <button
  disabled={quantity === 0}
  onClick={onDecrement}
  className="
    w-10 h-10 flex items-center justify-center
    rounded-[8px] border-2
    border-[#D1D5DB] bg-[#D1D5DB]
    text-[#111827] text-[16px] font-semibold
    transition-colors
    hover:border-[rgba(78,47,210,1)]
    disabled:cursor-not-allowed
    disabled:bg-[#F3F4F6]
    disabled:border-[#E5E7EB]
    disabled:text-[#9CA3AF]
    disabled:hover:border-[#E5E7EB]
  "
>
  −
</button>
      <span className="text-[16px] quantity font-[900] text-[#111827] w-8 text-center">
        {quantity}
      </span>
      <button
        onClick={onIncrement}
        className="w-10 h-10 flex items-center justify-center rounded-[8px] border-2 border-[#D1D5DB] bg-[#D1D5DB] text-[#111827] text-[16px] font-semibold hover:border-[rgba(78,47,210,1)] transition-colors"
      >
        +
      </button>
    </div>
  );
}
