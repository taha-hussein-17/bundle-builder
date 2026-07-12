export interface ProductInfoProps {
  title: string;
  description: string;
}

export function ProductInfo({ title, description }: ProductInfoProps) {
  return (
    <div className="space-y-2">
      <h3 className="text-[20px] font-bold text-[#111827]">{title}</h3>
      <p className="text-[14px] text-[#6B7280] leading-relaxed line-clamp-2">
        {description}
      </p>
      <a
        href="#"
        className="text-[13px] text-[rgba(78,47,210,1)] font-semibold hover:underline inline-flex items-center"
      >
        Learn More
      </a>
    </div>
  );
}
