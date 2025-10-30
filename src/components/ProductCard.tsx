import type { Product } from "../types";
import { useCartStore } from "../store/useStore";

type Props = {
  product: Product;
};

export default function ProductCard({ product }: Props) {
  const addToCart = useCartStore((s) => s.addToCart);
  return (
    <div
      className="relative group border border-gray-200 rounded-lg p-4 flex flex-col gap-3 bg-white shadow-sm hover:shadow-md transition overflow-hidden cursor-pointer"
      onClick={() => addToCart(product)}
    >
      <img
        src={product.image}
        alt={product.title}
        className="h-36 object-contain mx-auto transition-opacity duration-200 group-hover:opacity-40"
      />
      <div className="font-semibold line-clamp-2 min-h-[40px] transition-opacity duration-200 group-hover:opacity-40">
        {product.title}
      </div>
      <div className="text-xs text-gray-500 transition-opacity duration-200 group-hover:opacity-40">
        {product.category}
      </div>
      <div className="flex justify-between items-center mt-1 transition-opacity duration-200 group-hover:opacity-40">
        <span className="font-bold text-gray-800">
          ₹{product.price.toFixed(2)}
        </span>
      </div>
      <div className="absolute inset-0 hidden group-hover:flex items-center justify-center">
        <div className="w-10 h-10 rounded-full bg-[#6C5DD3] text-white flex items-center justify-center shadow-lg">
          <svg
            viewBox="0 0 24 24"
            className="w-6 h-6"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
          >
            <path d="M12 5v14M5 12h14" strokeLinecap="round" />
          </svg>
        </div>
      </div>
    </div>
  );
}
