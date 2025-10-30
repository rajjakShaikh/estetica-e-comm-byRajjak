import { useMemo } from "react";
import { useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import * as yup from "yup";
import { useCartStore } from "../store/useStore";
import { useNavigate } from "react-router-dom";

type FormValues = {
  serviceTotal: number;
  orderDiscountPercent: number;
  taxPercent: number;
};

const schema: yup.ObjectSchema<FormValues> = yup.object({
  serviceTotal: yup.number().min(0).required(),
  orderDiscountPercent: yup.number().min(0).max(100).required(),
  taxPercent: yup.number().min(0).max(100).required(),
});

export default function AppointmentCompletion() {
  const { items, updateQuantity, totalPrice } = useCartStore();
  const navigate = useNavigate();
  const methods = useForm<FormValues>({
    resolver: yupResolver(schema),
    defaultValues: {
      serviceTotal: 1800,
      orderDiscountPercent: 0,
      taxPercent: 18,
    },
  });

  const productTotal = totalPrice();
  const values = methods.watch();
  const summary = useMemo(() => {
    const sub = values.serviceTotal + productTotal;
    const discountAmt = (sub * (values.orderDiscountPercent || 0)) / 100;
    const afterDiscount = sub - discountAmt;
    const taxAmt = (afterDiscount * (values.taxPercent || 0)) / 100;
    const final = afterDiscount + taxAmt;
    return { sub, discountAmt, taxAmt, final };
  }, [values, productTotal]);

  return (
    <div className="w-full max-w-[1200px] mx-auto px-6 pt-6">
      <div className="mb-4">
        <h1 className="text-lg font-bold text-gray-900">Order Completion</h1>
        <p className="text-xs text-gray-500">Booking Summary · APT-001</p>
      </div>

      <div className="grid grid-cols-[1fr_360px] gap-6 items-start">
        <section className="bg-white rounded-lg border border-gray-200 p-4">
          <div className="flex items-center justify-between mb-3">
            <h2 className="font-semibold">Products Used</h2>
          </div>
          <div className="flex flex-col gap-3">
            {items.map(({ product, quantity }) => (
              <div
                key={product.id}
                className="border border-gray-200 rounded-lg p-3"
              >
                <div className="flex items-start justify-between">
                  <div className="font-medium text-gray-800">
                    {product.title}
                  </div>
                  <div className="text-sm text-gray-600">
                    Unit Price: ₹{product.price.toFixed(2)}
                  </div>
                </div>
                <div className="mt-2 flex items-center justify-between">
                  <div className="text-xs text-gray-500">Quantity</div>
                  <div className="flex items-center gap-2">
                    <button
                      onClick={() =>
                        updateQuantity(product.id, Math.max(0, quantity - 1))
                      }
                      className="w-7 h-7 rounded bg-gray-100 hover:bg-gray-200"
                    >
                      -
                    </button>
                    <span className="min-w-[20px] text-center">{quantity}</span>
                    <button
                      onClick={() => updateQuantity(product.id, quantity + 1)}
                      className="w-7 h-7 rounded bg-gray-100 hover:bg-gray-200"
                    >
                      +
                    </button>
                  </div>
                </div>
                <div className="mt-2 flex items-center justify-between">
                  <div className="text-xs text-gray-500">Total</div>
                  <div className="font-semibold">
                    ₹{(product.price * quantity).toFixed(2)}
                  </div>
                </div>
              </div>
            ))}
          </div>
          <button
            onClick={() => navigate("/")}
            className="mt-3 w-full py-2 border border-gray-200 rounded text-sm text-gray-700 bg-white hover:bg-gray-50"
          >
            + Add Extra Products
          </button>
        </section>

        {/* Right: Billing Summary */}
        <aside className="border border-gray-200 rounded-lg p-6 bg-white h-fit shadow">
          <h3 className="font-bold text-base mb-3">Billing Summary</h3>
          <form
            onSubmit={methods.handleSubmit(() => alert("Payment Completed"))}
            className="flex flex-col gap-3"
          >
            <label className="flex items-center justify-between gap-3">
              <span className="text-sm text-gray-600">Service Total</span>
              <input
                type="number"
                {...methods.register("serviceTotal", { valueAsNumber: true })}
                className="border px-2 py-1 rounded text-sm w-28 text-right"
              />
            </label>
            <div className="flex items-center justify-between">
              <span className="text-sm text-gray-600">Product Total</span>
              <span className="text-sm font-semibold">
                ₹{productTotal.toFixed(2)}
              </span>
            </div>
            <label className="flex items-center justify-between gap-3">
              <span className="text-sm text-gray-600">Order Discount (%)</span>
              <input
                type="number"
                {...methods.register("orderDiscountPercent", {
                  valueAsNumber: true,
                })}
                className="border px-2 py-1 rounded text-sm w-28 text-right"
              />
            </label>
            <div className="flex items-center justify-between">
              <span className="text-sm text-gray-600">
                Tax ({values.taxPercent || 0}%)
              </span>
              <span className="text-sm">₹{summary.taxAmt.toFixed(2)}</span>
            </div>
            <label className="flex items-center justify-between gap-3">
              <span className="text-sm text-gray-600">Tax (%)</span>
              <input
                type="number"
                {...methods.register("taxPercent", { valueAsNumber: true })}
                className="border px-2 py-1 rounded text-sm w-28 text-right"
              />
            </label>
            <div className="border-t pt-3 mt-1 flex items-center justify-between">
              <span className="text-sm font-semibold">Final Total</span>
              <span className="text-base font-bold">
                ₹{summary.final.toFixed(2)}
              </span>
            </div>
            <button
              type="submit"
              className="mt-3 py-2 rounded text-white font-semibold bg-gradient-to-r from-[#6C5DD3] to-[#BFA6FF] hover:opacity-90"
            >
              Complete Payment
            </button>
          </form>
        </aside>
      </div>
    </div>
  );
}

// function Row({
//   label,
//   value,
//   bold,
// }: {
//   label: string;
//   value: number;
//   bold?: boolean;
// }) {
//   return (
//     <div
//       className={
//         "flex justify-between " + (bold ? "font-bold text-lg" : "font-normal")
//       }
//     >
//       <span>{label}</span>
//       <span>₹{value.toFixed(2)}</span>
//     </div>
//   );
// }
