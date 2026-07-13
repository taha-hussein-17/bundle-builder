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
        className="mt-3 h-[48px] w-full rounded-[8px] bg-[var(--primary-light)] text-[16px] font-bold text-white transition-colors hover:bg-[var(--primary-hover)] sm:mt-4 sm:h-[52px] sm:text-[18px]"
      >
        Checkout
      </button>

      {showDialog && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50">
          <div className="rounded-[12px] bg-white p-6 shadow-lg">
            <h2 className="mb-4 text-[20px] font-bold text-[var(--text-primary)]">
              Bundle Saved
            </h2>
            <p className="mb-6 text-[14px] text-[var(--text-muted)]">
              Your security bundle has been created successfully!
            </p>
            <button
              onClick={handleCloseDialog}
              className="h-[44px] w-full rounded-[8px] bg-[var(--primary)] text-[16px] font-bold text-white transition-colors hover:bg-[var(--primary-hover)]"
            >
              Continue
            </button>
          </div>
        </div>
      )}
    </>
  );
}
