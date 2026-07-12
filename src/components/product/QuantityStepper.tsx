export function QuantityStepper() {
  return (
    <div className="flex items-center gap-1">
      <button className="w-5 h-5 flex items-center justify-center rounded border border-gray-300 hover:bg-gray-100 transition text-xs">
        -
      </button>
      <span className="text-xs font-medium text-gray-900 w-4 text-center">1</span>
      <button className="w-5 h-5 flex items-center justify-center rounded border border-gray-300 hover:bg-gray-100 transition text-xs">
        +
      </button>
    </div>
  );
}
