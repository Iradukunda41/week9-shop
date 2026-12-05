import { ShoppingCart, Star } from "lucide-react";

export default function ProductCard({ product, onAdd }) {
  return (
    <article className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm transition hover:-translate-y-0.5 hover:shadow-md">
      <div className="flex aspect-[4/3] items-center justify-center bg-slate-50 p-5">
        <img className="h-full w-full object-contain" src={product.thumbnail} alt={product.title} loading="lazy" />
      </div>
      <div className="p-4">
        <p className="text-xs font-semibold uppercase tracking-wide text-teal-700">{product.category}</p>
        <h3 className="mt-1 min-h-12 font-semibold text-slate-900">{product.title}</h3>
        <div className="mt-2 flex items-center gap-1 text-sm text-amber-600">
          <Star size={14} fill="currentColor" aria-hidden="true" />
          <span>{Number(product.rating || 0).toFixed(1)}</span>
          <span className="text-slate-400">· {product.stock} in stock</span>
        </div>
        <div className="mt-4 flex items-center justify-between gap-2">
          <span className="text-lg font-bold text-slate-950">${Number(product.price).toFixed(2)}</span>
          <button className="inline-flex items-center gap-2 rounded-lg bg-teal-700 px-3 py-2 text-xs font-semibold text-white hover:bg-teal-800" onClick={() => onAdd(product)}>
            <ShoppingCart size={15} aria-hidden="true" /> Add
          </button>
        </div>
      </div>
    </article>
  );
}