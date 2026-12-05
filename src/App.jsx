import { useCallback, useEffect, useMemo, useState } from "react";
import { Search, WifiOff, ShoppingBag, RotateCw, X } from "lucide-react";
import { useDelayedFlag } from "./hooks/useDelayedFlag";
import { ProductGridSkeleton } from "./components/Skeletons";
import ProductCard from "./components/ProductCard";
import ErrorState from "./components/ErrorState";
import EmptyState from "./components/EmptyState";
import ReviewsWidget from "./components/ReviewsWidget";

const API = "https://dummyjson.com/products";

async function requestProducts(category = "all", testMode = "normal") {
  if (testMode === "offline") throw new TypeError("Network request failed");
  let url = API;
  if (testMode === "404") url = "https://dummyjson.com/this-route-does-not-exist";
  if (testMode === "500") url = "https://httpstat.us/500";
  if (category !== "all") url = `${API}/category/${encodeURIComponent(category)}`;

  const response = await fetch(url);
  if (!response.ok) {
    const error = new Error(`Request failed (${response.status})`);
    error.status = response.status;
    throw error;
  }
  const payload = await response.json();
  return payload.products || [];
}

export default function App() {
  const [products, setProducts] = useState([]);
  const [status, setStatus] = useState("loading");
  const [error, setError] = useState(null);
  const [category, setCategory] = useState("all");
  const [categories, setCategories] = useState([]);
  const [query, setQuery] = useState("");
  const [testMode, setTestMode] = useState("normal");
  const [cartCount, setCartCount] = useState(0);
  const [showEmptyCart, setShowEmptyCart] = useState(false);
  const [showDone, setShowDone] = useState(false);
  const [announcement, setAnnouncement] = useState("Loading products…");

  const isFetching = status === "loading" || status === "refreshing";
  const showSpinner = useDelayedFlag(isFetching, 300);

  useEffect(() => {
    fetch(`${API}/category-list`)
      .then((response) => {
        if (!response.ok) throw new Error("Could not load categories");
        return response.json();
      })
      .then(setCategories)
      .catch(() => setCategories([]));
  }, []);

  const loadProducts = useCallback(async ({ keepOld = false, mode = testMode, selectedCategory = category } = {}) => {
    const hasOldData = keepOld && products.length > 0;
    setStatus(hasOldData ? "refreshing" : "loading");
    setError(null);
    setAnnouncement(hasOldData ? "Updating products…" : "Loading products…");
    try {
      const nextProducts = await requestProducts(selectedCategory, mode);
      setProducts(nextProducts);
      setStatus("success");
      setAnnouncement(`${nextProducts.length} products loaded`);
    } catch (nextError) {
      setError(nextError);
      setStatus("error");
      setAnnouncement("Products could not be loaded");
    }
  }, [category, products, testMode]);

  useEffect(() => {
    loadProducts({ keepOld: false, mode: "normal", selectedCategory: "all" });
    // Initial request only.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const visibleProducts = useMemo(() => products.filter((product) =>
    product.title.toLowerCase().includes(query.toLowerCase())
  ), [products, query]);

  const changeCategory = (value) => {
    setCategory(value);
    setTestMode("normal");
    loadProducts({ keepOld: true, mode: "normal", selectedCategory: value });
  };

  const runTest = (mode) => {
    setTestMode(mode);
    loadProducts({ keepOld: products.length > 0, mode, selectedCategory: category });
  };

  const resetDemo = () => {
    setCategory("all");
    setQuery("");
    setTestMode("normal");
    setShowEmptyCart(false);
    setShowDone(false);
    loadProducts({ keepOld: products.length > 0, mode: "normal", selectedCategory: "all" });
  };

  const addToCart = () => {
    setCartCount((count) => count + 1);
    setShowEmptyCart(false);
    setShowDone(false);
  };

  const clearSearch = () => setQuery("");

  return (
    <div className="min-h-screen bg-slate-50">
      {!navigator.onLine && (
        <div className="flex items-center justify-center gap-2 bg-amber-100 px-4 py-2 text-sm font-medium text-amber-900" role="status">
          <WifiOff size={16} aria-hidden="true" /> You are offline. Some information may be out of date.
        </div>
      )}
      <header className="border-b border-slate-200 bg-white">
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-4 sm:px-6 lg:px-8">
          <a href="#" className="flex items-center gap-2 text-xl font-black tracking-tight text-slate-900">
            <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-teal-700 text-white"><ShoppingBag size={19} /></span>
            Mini<span className="text-teal-700">Shop</span>
          </a>
          <div className="flex items-center gap-2 rounded-full bg-slate-100 px-4 py-2 text-sm font-semibold text-slate-700">
            <ShoppingBag size={16} /> Cart <span className="rounded-full bg-teal-700 px-2 py-0.5 text-xs text-white">{cartCount}</span>
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
        <div className="mb-7">
          <p className="text-sm font-bold uppercase tracking-widest text-teal-700">Week 9 · Day 2</p>
          <h1 className="mt-2 text-3xl font-black tracking-tight text-slate-950 sm:text-4xl">States gallery</h1>
          <p className="mt-2 max-w-2xl text-slate-600">A mini-shop that handles loading, refreshing, errors and empty states clearly.</p>
        </div>

        <section className="panel mb-6 p-4 sm:p-5" aria-label="Product controls">
          <div className="grid gap-3 md:grid-cols-[1fr_220px_auto]">
            <label className="relative block">
              <span className="sr-only">Search products</span>
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={18} aria-hidden="true" />
              <input className="w-full rounded-lg border border-slate-300 py-2.5 pl-10 pr-10 text-sm" placeholder="Search products…" value={query} onChange={(event) => setQuery(event.target.value)} />
              {query && <button className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400" onClick={clearSearch} aria-label="Clear search"><X size={16} /></button>}
            </label>
            <label>
              <span className="sr-only">Filter by category</span>
              <select className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2.5 text-sm" value={category} onChange={(event) => changeCategory(event.target.value)}>
                <option value="all">All categories</option>
                {categories.map((item) => <option key={item} value={item}>{item.replaceAll("-", " ")}</option>)}
              </select>
            </label>
            <button className="button-secondary inline-flex items-center justify-center gap-2" onClick={resetDemo}><RotateCw size={15} /> Reset demo</button>
          </div>
          <div className="mt-4 flex flex-wrap items-center gap-2 border-t border-slate-100 pt-4">
            <span className="mr-1 text-xs font-bold uppercase tracking-wide text-slate-500">Test states</span>
            <button className="button-secondary" onClick={() => runTest("404")}>Test: 404</button>
            <button className="button-secondary" onClick={() => runTest("500")}>Test: 500</button>
            <button className="button-secondary" onClick={() => runTest("offline")}>Test: Offline</button>
            <button className="button-secondary" onClick={() => { setShowEmptyCart(true); setShowDone(false); }}>Show empty cart</button>
            <button className="button-secondary" onClick={() => { setShowDone(true); setShowEmptyCart(false); }}>Show all orders delivered</button>
          </div>
        </section>

        <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
          <h2 className="text-xl font-bold text-slate-900">Products</h2>
          <p className="text-sm text-slate-500">{visibleProducts.length} {visibleProducts.length === 1 ? "product" : "products"}</p>
        </div>

        <p className="sr-only" aria-live="polite" aria-atomic="true">{announcement}</p>

        {status === "loading" && (
          showSpinner
            ? <div className="py-8 text-center text-sm text-slate-500" role="status">Loading products…</div>
            : <ProductGridSkeleton />
        )}

        {status === "error" && products.length === 0 && (
          <ErrorState error={error} onRetry={() => loadProducts({ keepOld: false })} />
        )}

        {status === "error" && products.length > 0 && (
          <>
            <div className="mb-4 flex flex-wrap items-center justify-between gap-3 rounded-xl border border-amber-200 bg-amber-50 p-3 text-sm text-amber-900" role="alert">
              <span>Couldn't refresh products. Your previous results are still shown.</span>
              <button className="button-secondary" onClick={() => loadProducts({ keepOld: true })}>Try again</button>
            </div>
            <ProductGrid products={visibleProducts} onAdd={addToCart} isFetching={false} />
          </>
        )}

        {status === "success" && !showEmptyCart && !showDone && visibleProducts.length === 0 && (
          <EmptyState type="search" title={query ? `No products match "${query}"` : "No products found"} description="Try a different spelling or clear your search." action={<button className="button-primary" onClick={clearSearch}>Clear search</button>} />
        )}

        {status === "success" && !showEmptyCart && !showDone && visibleProducts.length > 0 && (
          <ProductGrid products={visibleProducts} onAdd={addToCart} isFetching={false} />
        )}

        {status === "refreshing" && (
          <div aria-busy="true">
            <div className="mb-3 flex items-center gap-2 text-sm font-medium text-teal-800" role="status">
              <span className="h-2 w-2 animate-pulse rounded-full bg-teal-600" /> Updating products…
            </div>
            <ProductGrid products={visibleProducts} onAdd={addToCart} isFetching />
          </div>
        )}

        {showEmptyCart && <div className="panel mt-6"><EmptyState type="cart" title="Your cart is empty" description="Add a product to your cart and it will appear here." action={<button className="button-primary" onClick={() => setShowEmptyCart(false)}>Browse products</button>} /></div>}
        {showDone && <div className="panel mt-6"><EmptyState type="done" title="All orders delivered!" description="You're all caught up. There are no pending orders." action={<button className="button-primary" onClick={() => setShowDone(false)}>Back to shop</button>} /></div>}

        <section className="mt-10">
          <ReviewsWidget />
        </section>

        <footer className="mt-10 border-t border-slate-200 py-6 text-center text-xs text-slate-500">
          Built for Advanced Frontend Web Development · Week 9 · Data Fetching in React
        </footer>
      </main>
    </div>
  );
}

function ProductGrid({ products, onAdd, isFetching }) {
  return (
    <div className={`grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 ${isFetching ? "opacity-60 transition-opacity" : "transition-opacity"}`} aria-busy={isFetching}>
      {products.map((product) => <ProductCard key={product.id} product={product} onAdd={onAdd} />)}
    </div>
  );
}