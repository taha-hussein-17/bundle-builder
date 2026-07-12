export function ProductVariants() {
  return (
    <div className="flex gap-1.5">
      {['White', 'Grey', 'Black'].map((color) => (
        <button
          key={color}
          className="px-3 py-1 border border-gray-300 rounded text-xs font-medium text-gray-700 hover:border-gray-400 transition"
        >
          {color}
        </button>
      ))}
    </div>
  );
}
