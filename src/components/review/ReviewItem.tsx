interface Props {
  id: string;
  title: string;
  quantity: number;
  price: number;
  oldPrice?: number;
}

export function ReviewItem({ id, title, quantity, price, oldPrice }: Props) {
  return (
    <div id={id} className="flex items-center gap-4 py-3">
      <div className="w-12 h-12 rounded-lg bg-white flex items-center justify-center flex-shrink-0">
        <span className="text-gray-400 text-xs">Img</span>
      </div>

      <div className="flex-1">
        <h5 className="text-[18px] font-semibold text-[#111]">
          {title}
        </h5>
      </div>

      <div className="flex items-center gap-2 flex-shrink-0">
        <button className="w-8 h-8 rounded-md border border-[#D1D5DB] bg-white text-[#111] hover:border-[#5B4CF5] transition-colors flex items-center justify-center">
          −
        </button>

        <span className="text-[16px] text-[#111] w-6 text-center font-medium">
          {quantity}
        </span>

        <button className="w-8 h-8 rounded-md border border-[#D1D5DB] bg-white text-[#111] hover:border-[#5B4CF5] transition-colors flex items-center justify-center">
          +
        </button>
      </div>

      <div className="text-right flex-shrink-0">
        {oldPrice && (
          <p className="text-[14px] line-through text-[#9CA3AF]">
            ${oldPrice}
          </p>
        )}

        <p className="text-[20px] font-bold text-[#5B4CF5]">
          {price === 0 ? "FREE" : `$${price}`}
        </p>
      </div>
    </div>
  );
}