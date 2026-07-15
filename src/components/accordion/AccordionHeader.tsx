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
      <div className="py-[4px] px-4 border-b border-[#484848]">
        <span className="text-[11px] sm:text-[11.5px] letter-spacing-[1.6px] font-gilroy uppercase font-[500]  text-[var(--text-secondary)]">
          STEP {step} OF {totalSteps}
        </span>
      </div>
      
      {/* Main header content */}
      <div className="flex items-center justify-between px-3 py-[12px]">
        <div className="flex items-center gap-[2px] sm:gap-2">
          {icon && (
            <div className="flex items-center justify-center text-[var(--text-secondary)]">
              <span className="text-[26px] sm:text-[30px] letter-spacing-[0px] font-[400]  font-gilroy ">{icon}</span>
            </div>
          )}

          <h2 className="text-[22px] accordion-title sm:text-[20px] letter-spacing-[0px] font-gilroy  text-[var(--text-primary)]">
            {title}
          </h2>
        </div>

        <div className="flex items-center mt-1">
          {selectedCount > 0 && (
            <span className="text-[14px] font-[600] sm:text-[14px] text-[var(--primary-light)]">
              {selectedCount} selected
            </span>
          )}
          <BiSolidUpArrow 
            className={clsx(
              'h-[10px] w-[10px] text-[var(--primary-light)]  transition-transform duration-200 ease-in-out transition-transform duration-300',
              !isOpen && 'rotate-180'
            )}
          />
        </div>
      </div>
    </div>
  );
}
