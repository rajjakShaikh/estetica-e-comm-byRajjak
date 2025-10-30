import { useCartStore } from "../store/useStore";
import { useNavigate } from "react-router-dom";

export default function CartSidebar() {
  const { items, updateQuantity, removeFromCart, totalPrice } = useCartStore();
  const navigate = useNavigate();
  const disabled = items.length === 0;
  return (
    <aside className="fixed right-0 top-16 z-20 w-[320px] bg-white border-l border-gray-200 p-4 h-[calc(100vh-64px)] overflow-hidden flex flex-col">
      <h3 className="mt-0 mb-4 text-lg font-bold border-b pb-2 text-gray-800">
        Product Cart
      </h3>
      <div className="flex flex-col gap-3 flex-1 overflow-auto pr-1 min-h-0">
        {items.length === 0 && (
          <div className="text-gray-500">No items yet</div>
        )}
        {items.map(({ product, quantity }) => (
          <div
            key={product.id}
            className="grid grid-cols-[56px_1fr_auto] gap-2 items-center border-b pb-1 last:border-0 last:pb-0"
          >
            <img
              src={product.image}
              alt={product.title}
              className="h-14 object-contain"
            />
            <div>
              <div className="text-[15px] font-semibold leading-tight line-clamp-2">
                {product.title}
              </div>
              <div className="text-xs text-gray-500">
                ₹{product.price.toFixed(2)}
              </div>
            </div>
            <div className="flex items-center gap-1.5">
              <button
                onClick={() =>
                  updateQuantity(product.id, Math.max(0, quantity - 1))
                }
                className="w-7 h-7 bg-gray-100 text-gray-700 rounded hover:bg-gray-200"
              >
                -
              </button>
              <span>{quantity}</span>
              <button
                onClick={() => updateQuantity(product.id, quantity + 1)}
                className="w-7 h-7 bg-gray-100 text-gray-700 rounded hover:bg-gray-200"
              >
                +
              </button>
              <button
                onClick={() => removeFromCart(product.id)}
                title="Remove"
                className="ml-1 text-red-400 hover:text-red-700 text-lg px-2"
              >
                ×
              </button>
            </div>
          </div>
        ))}
      </div>
      <div className="mt-4 flex justify-between font-bold text-gray-800 text-base border-t pt-2">
        <span>Total</span>
        <span>₹{totalPrice().toFixed(2)}</span>
      </div>
      <button
        disabled={disabled}
        onClick={() => navigate("/appointment")}
        className="mt-3 w-full py-2 text-white rounded font-bold transition disabled:opacity-50 disabled:cursor-not-allowed bg-gradient-to-r from-[#6C5DD3] to-[#BFA6FF] hover:opacity-90"
      >
        Checkout
      </button>
    </aside>
  );
}
