import { useBundle } from '@/context/BundleContext';
import { bundleSteps } from '@/data/steps';

import { Accordion } from '../accordion/Accordion';
import { ProductGrid } from '../products';

export function BuilderSection() {
  const { currentStep, selectedCount, setStep, nextStep } = useBundle();
  const totalSteps = bundleSteps.length;

  return (
    <section className="space-y-3 px-0 products-grid-container">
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
              <div className="flex justify-center mb-2 pt-2">
                <button
                  onClick={nextStep}
                  className={`max-w-[245px] px-6 nextLabel-btn h-[39px] ${
                    isFirstStep
                      ? 'rounded-[7px] border-1 text-[16px]'
                      : 'rounded-[8px] border-2 text-[16px]'
                  } border-[var(--primary)] bg-white px-4  font-[900] font-gilroy text-[var(--primary)] transition-colors hover:bg-[var(--primary)] hover:text-white  sm:text-[16px] `}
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
