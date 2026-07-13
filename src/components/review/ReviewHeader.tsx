export function ReviewHeader() {
  return (
    <div className="border-b border-[var(--border-review)] pb-3 sm:pb-4">
      <span className="text-[12px] font-medium uppercase tracking-[0.12em] text-[#484848] sm:text-[11px]">
        REVIEW
      </span>

      <h2 className="mt-1 text-[22px] font-bold leading-tight letter-spacing-[0.6px] text-[var(--text-primary)] sm:mt-1.5 sm:text-[26px]">
        Your security system
      </h2>

      <p className="mt-1.5 text-[14px] leading-[1.6] text-[#666] sm:mt-2 sm:text-[13px]">
        Review your personalized protection system designed to keep what matters
        most safe.
      </p>
    </div>
  );
}
