import reviewImage from '@/assets/images/reviewImage.png';

export function GuaranteeBadge() {
  return (
    <img
      src={reviewImage}
      alt="100% Wyze satisfaction guarantee"
      className="h-[80px] w-[80px] object-contain sm:h-[110px] sm:w-[110px] flex-shrink-0"
    />
  );
}
