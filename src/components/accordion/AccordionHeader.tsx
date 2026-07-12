import { clsx } from 'clsx';
import type { ReactNode } from 'react';
import { LuChevronDown } from 'react-icons/lu';

export interface AccordionHeaderProps {
  step: number;
  totalSteps: number;
  title: string;
  selectedCount: number;
  isOpen: boolean;
  icon?: ReactNode;
}

export function AccordionHeader({
  step,
  totalSteps,
  title,
  selectedCount,
  isOpen,
  icon,
}: AccordionHeaderProps) {
  return (
    <div className="flex items-center justify-between px-6 py-6">
      <div className="flex items-center gap-4">
        {icon && (
          <div className="flex items-center justify-center text-[#6B7280]">
            <span className="text-[24px]">{icon}</span>
          </div>
        )}

        <div className="space-y-[6px]">
          <span className="text-[11px] font-medium text-[#6B7280] uppercase tracking-widest">
            STEP {step} OF {totalSteps}
          </span>
          <h3 className="text-[34px] md:text-[26px] sm:text-[22px] font-semibold text-[#111827]">
            {title}
          </h3>
        </div>
      </div>

      <div className="flex items-center gap-3">
        <span className="text-sm font-semibold text-[#5B4CF5]">
          {selectedCount} selected
        </span>
        <LuChevronDown
          className={clsx(
            'w-5 h-5 text-gray-500 transition-transform duration-300',
            isOpen && 'rotate-180'
          )}
        />
      </div>
    </div>
  );
}
