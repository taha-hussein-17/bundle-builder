export interface QuantityStepperProps {
  quantity?: number;
  onIncrement?: (e?: React.MouseEvent) => void;
  onDecrement?: (e?: React.MouseEvent) => void;
}

export function QuantityStepper({
  quantity = 1,
  onIncrement,
  onDecrement,
}: QuantityStepperProps) {
  return (
    <div className="flex items-center gap-2">
      <button
        onClick={onDecrement}
        className="w-10 h-10 flex items-center justify-center rounded-[8px] border-2 border-[#D1D5DB] bg-white text-[#111827] text-[16px] font-semibold hover:border-[rgba(78,47,210,1)] transition-colors"
      >
        −
      </button>
      <span className="text-[16px] font-bold text-[#111827] w-8 text-center">
        {quantity}
      </span>
      <button
        onClick={onIncrement}
        className="w-10 h-10 flex items-center justify-center rounded-[8px] border-2 border-[#D1D5DB] bg-white text-[#111827] text-[16px] font-semibold hover:border-[rgba(78,47,210,1)] transition-colors"
      >
        +
      </button>
    </div>
  );
}
