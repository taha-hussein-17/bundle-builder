export function ProductInfo() {
  return (
    <div className="space-y-1">
      <h3 className="text-base font-semibold text-gray-900">Product Title</h3>
      <p className="text-xs text-gray-600 line-clamp-2">
        Product description goes here. It has two lines of text.
      </p>
      <a href="#" className="text-xs text-[#4E2FD2] font-medium hover:underline">
        Learn More
      </a>
    </div>
  );
}
