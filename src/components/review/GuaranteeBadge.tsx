import reviewImage from '@/assets/images/reviewImage.png';

export function GuaranteeBadge() {
  return (
    <img
      src={reviewImage}
      alt="100% Wyze satisfaction guarantee"
      className="h-[130px] w-[130px] review-footer-image object-contain sm:h-[78px] sm:w-[78px] flex-shrink-0"
    />
  );
}
