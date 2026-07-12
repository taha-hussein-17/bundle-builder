export interface ProductImageProps {
  src: string;
  mainImage: string;
  alt: string;
}

export function ProductImage({ mainImage, alt }: ProductImageProps) {
  return (
    <div className="w-[100px] h-[100px] md:w-60px md:h-60px flex items-center justify-center flex-shrink-0">
      <img
        src={mainImage}
        alt={alt}
        className="w-[100%] h-[100%]"
      />
    </div>
  );
}
