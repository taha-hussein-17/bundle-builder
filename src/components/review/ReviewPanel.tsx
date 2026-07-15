import { useBundle } from '@/context/BundleContext';

import { ReviewCategory } from './ReviewCategory';
import { ReviewFooter } from './ReviewFooter';
import { ReviewHeader } from './ReviewHeader';
import { ReviewItem } from './ReviewItem';

export function ReviewPanel() {
  const {
    cameraItems,
    planItems,
    sensorItems,
    accessoryItems,
    decreaseVariantQuantity,
    increaseVariantQuantity,
  } = useBundle();

  return (
    <aside className="sticky  review-container top-4 max-w-full self-start rounded-[12px] bg-[#EDF4FF] p-2 pe-10 sm:top-6 sm:px-3 sm:py-2">
        <ReviewHeader />
      <div className="review-content-container px-2">
       <h2 className=" text-[24px] review-content-title text-[var(--text-primary)]  sm:text-[24px]">
        Your security system
      </h2>

      <p className=" border-b border-b-2 pb-3 border-[var(--border-review)] review-content-description text-[14px]  text-[#1F1F1FBF]  sm:text-[14px]">
        Review your personalized protection system designed to keep what matters most safe.
      </p>
      {cameraItems.length > 0 && (
        <ReviewCategory title="CAMERAS">
          {cameraItems.map((item) => (
            <ReviewItem
              key={item.id}
              item={item}
              onDecrement={() => decreaseVariantQuantity(item.productId, item.variantId)}
              onIncrement={() => increaseVariantQuantity(item.productId, item.variantId)}
            />
          ))}
        </ReviewCategory>
      )}

      {sensorItems.length > 0 && (
        <ReviewCategory title="SENSORS">
          {sensorItems.map((item) => (
            <ReviewItem
              key={item.id}
              item={item}
              onDecrement={() => decreaseVariantQuantity(item.productId, item.variantId)}
              onIncrement={() => increaseVariantQuantity(item.productId, item.variantId)}
            />
          ))}
        </ReviewCategory>
      )}

      {accessoryItems.length > 0 && (
        <ReviewCategory title="ACCESSORIES">
          {accessoryItems.map((item) => (
            <ReviewItem
              key={item.id}
              item={item}
              onDecrement={() => decreaseVariantQuantity(item.productId, item.variantId)}
              onIncrement={() => increaseVariantQuantity(item.productId, item.variantId)}
            />
          ))}
        </ReviewCategory>
      )}

      {planItems.length > 0 && (
        <ReviewCategory title="PLAN">
          {planItems.map((item) => (
            <ReviewItem
              key={item.id}
              item={item}
              onDecrement={() => decreaseVariantQuantity(item.productId, item.variantId)}
              onIncrement={() => increaseVariantQuantity(item.productId, item.variantId)}
            />
          ))}
        </ReviewCategory>
      )}

      </div>
      <ReviewFooter />
    </aside>
  );
}
