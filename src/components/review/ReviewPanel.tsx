import { ReviewCategory } from "./ReviewCategory";
import { ReviewFooter } from "./ReviewFooter";
import { ReviewHeader } from "./ReviewHeader";
import { ReviewItem } from "./ReviewItem";

const cameras = [
  { id: "1", title: "Wyze Cam v4", quantity: 1, price: 27.98, oldPrice: 35.98 },
  { id: "2", title: "Wyze Cam Pan v3", quantity: 2, price: 47.98, oldPrice: 57.98 },
];

const sensors = [
  { id: "3", title: "Wyze Sense Motion Sensor", quantity: 2, price: 59.98, oldPrice: null },
  { id: "4", title: "Wyze Sense Hub (Required)", quantity: 1, price: 0.00, oldPrice: 29.92 },
];

const accessories = [
  { id: "5", title: "Wyze MicroSD Card (256GB)", quantity: 2, price: 41.96, oldPrice: null },
];

const plans = [
  { id: "6", title: "Cam Unlimited", quantity: 1, price: 9.99, oldPrice: 12.99 },
  { id: "7", title: "Fast Shipping", quantity: 1, price: 0.00, oldPrice: 5.99 },
];

export function ReviewPanel() {
  return (
    <aside className="w-full rounded-xl bg-[rgba(237, 244, 255, 1)] p-6 sticky top-8 self-start">
      <ReviewHeader />

      <ReviewCategory title="CAMERAS">
        {cameras.map((item) => (
          <ReviewItem key={item.id} {...item} />
        ))}
      </ReviewCategory>

      <ReviewCategory title="SENSORS">
        {sensors.map((item) => (
          <ReviewItem key={item.id} {...item} />
        ))}
      </ReviewCategory>

      <ReviewCategory title="ACCESSORIES">
        {accessories.map((item) => (
          <ReviewItem key={item.id} {...item} />
        ))}
      </ReviewCategory>

      <ReviewCategory title="PLAN">
        {plans.map((item) => (
          <ReviewItem key={item.id} {...item} />
        ))}
      </ReviewCategory>

      <ReviewFooter />
    </aside>
  );
}