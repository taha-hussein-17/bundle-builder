import { CheckoutButton } from "./CheckoutButton";

export function ReviewSummary() {
  return (
    <div className="pt-6">
      <div className="flex justify-between items-end">
        <div>
          <p className="text-sm text-gray-400 line-through">
            $238.81
          </p>

          <h2 className="text-4xl font-bold text-primary">
            $187.89
          </h2>
        </div>

        <span className="rounded-full bg-primary px-3 py-1 text-xs text-white">
          as low as $19/mo
        </span>
      </div>

      <p className="my-5 text-center text-sm text-green-600">
        Congrats! You're saving $50.92
      </p>

      <CheckoutButton />

      <button className="mt-4 w-full text-center text-sm text-[#484848] underline">
        Save my system for later
      </button>
    </div>
  );
}