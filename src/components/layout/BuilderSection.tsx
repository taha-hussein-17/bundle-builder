import { useBundle } from '@/context/BundleContext';
import { bundleSteps } from '@/data/steps';

import { Accordion } from '../accordion/Accordion';
import { ProductGrid } from '../products';

export function BuilderSection() {
  const { currentStep, selectedCount, setStep, nextStep } = useBundle();
  const totalSteps = bundleSteps.length;

  return (
    <section className="space-y-3 sm:space-y-4 products-grid-container">
      {bundleSteps.map((step) => {
        const IconComponent = step.icon;
        const isFirstStep = step.id === 1;

        return (
          <Accordion
            key={step.key}
            step={step.id}
            totalSteps={totalSteps}
            title={step.title}
            selectedCount={selectedCount}
            isOpen={currentStep === step.id}
            icon={<IconComponent />}
            onStepClick={setStep}
          >
            <div className="space-y-4 sm:space-y-6 ">
              <ProductGrid products={step.products} />
              <div className="flex justify-center pt-2">
                <button
                  onClick={nextStep}
                  className={`w-full max-w-[360px] ${
                    isFirstStep
                      ? 'rounded-[7px] border-1 text-[18px]'
                      : 'rounded-[8px] border-2 text-[14px]'
                  } border-[var(--primary)] bg-white px-6 py-3 font-semibold text-[var(--primary)] transition-colors hover:bg-[var(--primary)] hover:text-white sm:px-8 sm:py-3.5 sm:text-[15px]`}
                >
                  {step.nextLabel}
                </button>
              </div>
            </div>
          </Accordion>
        );
      })}
    </section>
  );
}
