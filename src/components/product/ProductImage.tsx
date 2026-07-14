export interface ProductImageProps {
  src: string;
  mainImage: string;
  alt: string;
}

export function ProductImage({ mainImage, alt }: ProductImageProps) {
  return (
    <div className="main-image flex items-center justify-center flex-shrink-0">
      <img
        src={mainImage}
        alt={alt}

      />
    </div>
  );
}
