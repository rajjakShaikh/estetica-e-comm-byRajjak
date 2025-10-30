import { useRef } from "react";
import { useEffect } from "react";
import ProductCard from "../components/ProductCard";
import { fetchAllProducts, fetchCategories } from "../api/products";
import {
  useProductStore,
  selectFilteredPagedProducts,
  selectTotalFilteredCount,
} from "../store/useStore";

const SearchIcon = () => (
  <svg
    className="w-5 h-5 text-gray-400"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    viewBox="0 0 24 24"
  >
    <circle
      cx="11"
      cy="11"
      r="8"
      stroke="currentColor"
      strokeWidth="2"
      fill="none"
    ></circle>
    <line
      x1="21"
      y1="21"
      x2="16.65"
      y2="16.65"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
    ></line>
  </svg>
);

function Spinner() {
  return (
    <div className="flex items-center justify-center w-full py-10">
      <div className="h-6 w-6 border-2 border-indigo-500 border-t-transparent rounded-full animate-spin"></div>
      <span className="ml-2 text-sm text-gray-600">Loading products…</span>
    </div>
  );
}

export default function ProductsPage() {
  const state = useProductStore();
  const items = selectFilteredPagedProducts(state);
  const total = selectTotalFilteredCount(state);
  const loading = state.loading;
  const catScrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    let mounted = true;
    (async () => {
      try {
        useProductStore.getState().setLoading(true);
        const [prods, cats] = await Promise.all([
          fetchAllProducts(),
          fetchCategories(),
        ]);
        if (!mounted) return;
        useProductStore.getState().setProducts(prods);
        useProductStore.getState().setCategories(cats);
      } catch (e: unknown) {
        const message = e instanceof Error ? e.message : "Failed";
        state.setError(message);
      } finally {
        useProductStore.getState().setLoading(false);
      }
    })();
    return () => {
      mounted = false;
    };
  }, []);

  const pages = Math.max(1, Math.ceil(total / state.pageSize));

  return (
    <div className="w-full flex flex-row gap-6">
      {/* Products Area (Left, 70%) */}
      <main className="flex-1 max-w-5xl px-1 pb-6">
        {/* Search bar */}
        <div className="flex flex-col gap-4 mb-3 relative">
          <label className="sr-only">Search</label>
          <div className="relative w-full max-w-lg">
            <span className="absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none">
              <SearchIcon />
            </span>
            <input
              value={state.searchQuery}
              onChange={(e) => state.setSearchQuery(e.target.value)}
              placeholder="Search for Product..."
              className="pl-10 pr-3 py-2 rounded-full border border-gray-200 outline-none focus:ring-2 focus:ring-indigo-100 shadow-sm w-full bg-white disabled:opacity-60"
              type="text"
              disabled={loading}
            />
          </div>
          {/* Categorie Pills */}
          <div
            ref={catScrollRef}
            className="flex gap-2 overflow-x-auto pb-2 custom-scrollbar mt-1"
          >
            <CategoryPill
              label="All"
              active={state.selectedCategory === "all"}
              onClick={() => state.setSelectedCategory("all")}
            />
            {state.categories.map((cat) => (
              <CategoryPill
                key={cat}
                label={cat}
                active={state.selectedCategory === cat}
                onClick={() => state.setSelectedCategory(cat)}
              />
            ))}
          </div>
        </div>
        {/* Loader / Product grid */}
        {loading ? (
          <>
            <Spinner />
            <div className="grid gap-5 grid-cols-[repeat(auto-fill,minmax(220px,1fr))]">
              {Array.from({ length: 8 }).map((_, i) => (
                <div
                  key={i}
                  className="border border-gray-200 rounded-lg p-4 bg-white animate-pulse"
                >
                  <div className="h-36 bg-gray-200 rounded mb-3" />
                  <div className="h-4 bg-gray-200 rounded w-3/4 mb-2" />
                  <div className="h-3 bg-gray-200 rounded w-1/3" />
                </div>
              ))}
            </div>
          </>
        ) : (
          <>
            <div className="grid gap-5 grid-cols-[repeat(auto-fill,minmax(220px,1fr))]">
              {items.map((p) => (
                <ProductCard key={p.id} product={p} />
              ))}
            </div>
            <div className="mt-6 flex gap-3 justify-center">
              <button
                disabled={state.page === 1}
                onClick={() => state.setPage(state.page - 1)}
                className="px-4 py-1 bg-white rounded border text-gray-700 font-medium disabled:opacity-50"
              >
                Prev
              </button>
              <span className="p-2.5">
                {state.page} / {pages}
              </span>
              <button
                disabled={state.page >= pages}
                onClick={() => state.setPage(state.page + 1)}
                className="px-4 py-1 bg-white rounded border text-gray-700 font-medium disabled:opacity-50"
              >
                Next
              </button>
            </div>
          </>
        )}
      </main>
    </div>
  );
}

function CategoryPill({
  label,
  active,
  onClick,
}: {
  label: string;
  active: boolean;
  onClick: () => void;
}) {
  return (
    <button
      type="button"
      className={
        "px-4 py-1.5 rounded-full font-semibold text-sm whitespace-nowrap transition border " +
        (active
          ? "bg-black border-black text-white shadow-md"
          : "bg-gray-100 border-gray-200 text-black hover:bg-gray-200 hover:border-black")
      }
      onClick={onClick}
    >
      {label.charAt(0).toUpperCase() + label.slice(1)}
    </button>
  );
}
