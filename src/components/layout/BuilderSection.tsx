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
    <section className="space-y-6">
      {/* Example Accordions */}
      <Accordion
        step={1}
        totalSteps={4}
        title="Choose your cameras"
        selectedCount={2}
        isOpen={true}
        icon={<CameraIcon />}
      >
        <div className="space-y-8">
          <ProductGrid />
          <div className="flex justify-center">
            <button className="rounded-lg border-2 border-[#5B4CF5] bg-white text-[#5B4CF5] px-8 py-3 font-semibold hover:bg-[#5B4CF5] hover:text-white transition-colors">
              Next Step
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
        <div className="space-y-8">
          <ProductGrid />
          <div className="flex justify-center">
            <button className="rounded-lg border-2 border-[#5B4CF5] bg-white text-[#5B4CF5] px-8 py-3 font-semibold hover:bg-[#5B4CF5] hover:text-white transition-colors">
              Next Step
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
        <div className="space-y-8">
          <ProductGrid />
          <div className="flex justify-center">
            <button className="rounded-lg border-2 border-[#5B4CF5] bg-white text-[#5B4CF5] px-8 py-3 font-semibold hover:bg-[#5B4CF5] hover:text-white transition-colors">
              Next Step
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
        <div className="space-y-8">
          <ProductGrid />
          <div className="flex justify-center">
            <button className="rounded-lg border-2 border-[#5B4CF5] bg-white text-[#5B4CF5] px-8 py-3 font-semibold hover:bg-[#5B4CF5] hover:text-white transition-colors">
              Next Step
            </button>
          </div>
        </div>
      </Accordion>
    </section>
  );
}
