import { create } from "zustand";
import { persist } from "zustand/middleware";
import type { CartItem, Product } from "../types";

type ProductState = {
  products: Product[];
  categories: string[];
  searchQuery: string;
  selectedCategory: string | "all";
  page: number; // 1-based
  pageSize: number;
  loading: boolean;
  error?: string;
  setProducts: (items: Product[]) => void;
  setCategories: (items: string[]) => void;
  setSearchQuery: (q: string) => void;
  setSelectedCategory: (c: string | "all") => void;
  setPage: (p: number) => void;
  setLoading: (v: boolean) => void;
  setError: (e?: string) => void;
};

type CartState = {
  items: CartItem[];
  addToCart: (product: Product) => void;
  updateQuantity: (productId: number, quantity: number) => void;
  removeFromCart: (productId: number) => void;
  clearCart: () => void;
  totalPrice: () => number;
};

export const useProductStore = create<ProductState>((set) => ({
  products: [],
  categories: [],
  searchQuery: "",
  selectedCategory: "all",
  page: 1,
  pageSize: 8,
  loading: false,
  setProducts: (items) => set({ products: items }),
  setCategories: (items) => set({ categories: items }),
  setSearchQuery: (q) => set({ searchQuery: q, page: 1 }),
  setSelectedCategory: (c) => set({ selectedCategory: c, page: 1 }),
  setPage: (p) => set({ page: p }),
  setLoading: (v) => set({ loading: v }),
  setError: (e) => set({ error: e }),
}));

export const useCartStore = create<CartState>()(
  persist(
    (set, get) => ({
      items: [],
      addToCart: (product) => {
        const items = get().items.slice();
        const idx = items.findIndex((i) => i.product.id === product.id);
        if (idx >= 0) {
          items[idx] = { ...items[idx], quantity: items[idx].quantity + 1 };
        } else {
          items.push({ product, quantity: 1 });
        }
        set({ items });
      },
      updateQuantity: (productId, quantity) => {
        const items = get()
          .items.map((i) =>
            i.product.id === productId ? { ...i, quantity } : i
          )
          .filter((i) => i.quantity > 0);
        set({ items });
      },
      removeFromCart: (productId) => {
        set({ items: get().items.filter((i) => i.product.id !== productId) });
      },
      clearCart: () => set({ items: [] }),
      totalPrice: () =>
        get().items.reduce((sum, i) => sum + i.product.price * i.quantity, 0),
    }),
    {
      name: "cart-storage",
      partialize: (state) => ({ items: state.items }),
    }
  )
);

export function selectFilteredPagedProducts(state: ProductState): Product[] {
  const { products, searchQuery, selectedCategory, page, pageSize } = state;
  const normalizedQuery = searchQuery.trim().toLowerCase();
  const filtered = products.filter((p) => {
    const matchesQuery =
      !normalizedQuery ||
      p.title.toLowerCase().includes(normalizedQuery) ||
      p.description.toLowerCase().includes(normalizedQuery);
    const matchesCategory =
      selectedCategory === "all" || p.category === selectedCategory;
    return matchesQuery && matchesCategory;
  });
  const start = (page - 1) * pageSize;
  return filtered.slice(start, start + pageSize);
}

export function selectTotalFilteredCount(state: ProductState): number {
  const { products, searchQuery, selectedCategory } = state;
  const normalizedQuery = searchQuery.trim().toLowerCase();
  return products.filter((p) => {
    const matchesQuery =
      !normalizedQuery ||
      p.title.toLowerCase().includes(normalizedQuery) ||
      p.description.toLowerCase().includes(normalizedQuery);
    const matchesCategory =
      state.selectedCategory === "all" || p.category === selectedCategory;
    return matchesQuery && matchesCategory;
  }).length;
}
