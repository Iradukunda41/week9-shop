export function ProductCardSkeleton() {
  return (
    <article className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm" aria-hidden="true">
      <div className="aspect-[4/3] bg-slate-200 motion-safe:animate-pulse" />
      <div className="space-y-3 p-4">
        <div className="h-4 w-4/5 rounded bg-slate-200 motion-safe:animate-pulse" />
        <div className="h-3 w-2/5 rounded bg-slate-200 motion-safe:animate-pulse" />
        <div className="flex items-center justify-between pt-2">
          <div className="h-5 w-1/3 rounded bg-slate-200 motion-safe:animate-pulse" />
          <div className="h-9 w-20 rounded-lg bg-slate-200 motion-safe:animate-pulse" />
        </div>
      </div>
    </article>
  );
}

export function ProductGridSkeleton({ count = 8 }) {
  return (
    <section aria-label="Loading products" role="status">
      <span className="sr-only">Loading products…</span>
      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
        {Array.from({ length: count }, (_, index) => <ProductCardSkeleton key={index} />)}
      </div>
    </section>
  );
}

export function ProductDetailsSkeleton() {
  return (
    <div className="grid gap-8 md:grid-cols-2" role="status" aria-label="Loading product details">
      <div className="aspect-square rounded-2xl bg-slate-200 motion-safe:animate-pulse" />
      <div className="space-y-5 py-2">
        <div className="h-4 w-1/4 rounded bg-slate-200 motion-safe:animate-pulse" />
        <div className="h-8 w-4/5 rounded bg-slate-200 motion-safe:animate-pulse" />
        <div className="h-4 w-1/3 rounded bg-slate-200 motion-safe:animate-pulse" />
        <div className="h-24 w-full rounded bg-slate-200 motion-safe:animate-pulse" />
        <div className="h-11 w-40 rounded-lg bg-slate-200 motion-safe:animate-pulse" />
      </div>
    </div>
  );
}