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
    <aside className="sticky  review-container top-4 w-full self-start rounded-[12px] bg-[#EDF4FF] p-4 sm:top-6 sm:p-5">
      <div className="">
        <ReviewHeader />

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
