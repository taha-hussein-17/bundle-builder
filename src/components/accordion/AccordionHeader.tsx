import { clsx } from 'clsx';
import type { ReactNode } from 'react';
import { BiSolidUpArrow } from 'react-icons/bi';

export interface AccordionHeaderProps {
  step: number;
  totalSteps: number;
  title: string;
  selectedCount: number;
  isOpen: boolean;
  icon?: ReactNode;
  onStepClick?: (step: number) => void;
}

export function AccordionHeader({
  step,
  totalSteps,
  title,
  selectedCount,
  isOpen,
  icon,
  onStepClick,
}: AccordionHeaderProps) {
  return (
    <div 
      className="flex flex-col cursor-pointer"
      // to toggle accordion content open and close when clicked
      onClick={() => onStepClick?.(step)}
    >
      {/* Step indicator at very top */}
      <div className="px-4 sm:px-6 pt-3 sm:pt-4 pb-2 border-b border-[var(--border-light)]">
        <span className="text-[12px] sm:text-[11px] font-medium uppercase tracking-widest text-[var(--text-secondary)]">
          STEP {step} OF {totalSteps}
        </span>
      </div>
      
      {/* Main header content */}
      <div className="flex items-center justify-between px-4 sm:px-6 pb-3 sm:pb-4 pt-2 sm:pt-3">
        <div className="flex items-center gap-2.5 sm:gap-3">
          {icon && (
            <div className="flex items-center justify-center text-[var(--text-secondary)]">
              <span className="text-[20px] sm:text-[24px]">{icon}</span>
            </div>
          )}

          <h2 className="text-[22px] sm:text-[20px] font-semibold font-bold text-[var(--text-primary)]">
            {title}
          </h2>
        </div>

        <div className="flex items-center gap-2">
          {selectedCount > 0 && (
            <span className="text-[14px] font-[bold] sm:text-[13px] font-semibold text-[var(--primary-light)]">
              {selectedCount} selected
            </span>
          )}
          <BiSolidUpArrow 
            className={clsx(
              'h-[5px] w-[7x] text-[var(--primary-light)] transition-transform duration-200 ease-in-out transition-transform duration-300 sm:h-5 sm:w-5',
              !isOpen && 'rotate-180'
            )}
          />
        </div>
      </div>
    </div>
  );
}
