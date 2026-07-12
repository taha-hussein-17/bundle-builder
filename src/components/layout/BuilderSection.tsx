import { Accordion } from '../accordion/Accordion';
import {
  CameraIcon,
  ExtraIcon,
  SensorIcon,
  ShieldIcon,
} from '../icons';
import { ProductGrid } from '../products';

export function BuilderSection() {
  return (
    <section className="space-y-3 sm:space-y-4">
      <Accordion
        step={1}
        totalSteps={4}
        title="Choose your cameras"
        selectedCount={2}
        isOpen={true}
        icon={<CameraIcon />}
      >
        <div className="space-y-4 sm:space-y-6">
          <ProductGrid />
          <div className="flex justify-center pt-2">
            <button className="w-full max-w-[360px] rounded-[8px] border-2 border-[var(--primary)] bg-white px-6 py-3 text-[14px] font-semibold text-[var(--primary)] transition-colors hover:bg-[var(--primary)] hover:text-white sm:px-8 sm:py-3.5 sm:text-[15px]">
              Next: Choose your sensors
            </button>
          </div>
        </div>
      </Accordion>

      <Accordion
        step={2}
        totalSteps={4}
        title="Choose your plan"
        selectedCount={1}
        isOpen={false}
        icon={<ShieldIcon />}
      >
        <div className="space-y-4 sm:space-y-6">
          <ProductGrid />
          <div className="flex justify-center pt-2">
            <button className="w-full max-w-[360px] rounded-[8px] border-2 border-[var(--primary)] bg-white px-6 py-3 text-[14px] font-semibold text-[var(--primary)] transition-colors hover:bg-[var(--primary)] hover:text-white sm:px-8 sm:py-3.5 sm:text-[15px]">
              Next: Choose your sensors
            </button>
          </div>
        </div>
      </Accordion>

      <Accordion
        step={3}
        totalSteps={4}
        title="Choose your sensors"
        selectedCount={2}
        isOpen={false}
        icon={<SensorIcon />}
      >
        <div className="space-y-4 sm:space-y-6">
          <ProductGrid />
          <div className="flex justify-center pt-2">
            <button className="w-full max-w-[360px] rounded-[8px] border-2 border-[var(--primary)] bg-white px-6 py-3 text-[14px] font-semibold text-[var(--primary)] transition-colors hover:bg-[var(--primary)] hover:text-white sm:px-8 sm:py-3.5 sm:text-[15px]">
              Next: Add extra protection
            </button>
          </div>
        </div>
      </Accordion>

      <Accordion
        step={4}
        totalSteps={4}
        title="Add extra protection"
        selectedCount={1}
        isOpen={false}
        icon={<ExtraIcon />}
      >
        <div className="space-y-4 sm:space-y-6">
          <ProductGrid />
          <div className="flex justify-center pt-2">
            <button className="w-full max-w-[360px] rounded-[8px] border-2 border-[var(--primary)] bg-white px-6 py-3 text-[14px] font-semibold text-[var(--primary)] transition-colors hover:bg-[var(--primary)] hover:text-white sm:px-8 sm:py-3.5 sm:text-[15px]">
              Review your system
            </button>
          </div>
        </div>
      </Accordion>
    </section>
  );
}
