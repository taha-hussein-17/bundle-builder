import { useState } from 'react';

export function CheckoutButton() {
  const [showDialog, setShowDialog] = useState(false);

  const handleCheckout = () => {
    setShowDialog(true);
  };

  const handleCloseDialog = () => {
    setShowDialog(false);
  };

  return (
    <>
      <button
        onClick={handleCheckout}
        className="w-[full] checkout-button rounded-[8px] bg-[var(--primary-light)] text-[16px] font-medium text-white transition-colors hover:bg-[var(--primary-hover)]  sm:text-[18px]"
      >
        Checkout
      </button>

      {showDialog && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50">
          <div className="rounded-[12px] bg-white p-6 shadow-lg">
            <h2 className="mb-4 text-[20px] font-medium text-[var(--text-primary)]">
              Bundle Saved
            </h2>
            <p className="mb-6 text-[14px] text-[var(--text-muted)]">
              Your security bundle has been created successfully!
            </p>
            <button
              onClick={handleCloseDialog}
              className="h-[44px] w-full rounded-[8px] bg-[var(--primary)] text-[16px] font-medium text-white transition-colors hover:bg-[var(--primary-hover)]"
            >
              Continue
            </button>
          </div>
        </div>
      )}
    </>
  );
}
