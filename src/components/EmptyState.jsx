import { Search, ShoppingBag, PartyPopper } from "lucide-react";

const icons = { search: Search, cart: ShoppingBag, done: PartyPopper };

export default function EmptyState({ type = "search", title, description, action }) {
  const Icon = icons[type] || Search;
  return (
    <section className="mx-auto max-w-md py-14 text-center" aria-live="polite">
      <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-teal-50 text-teal-700">
        <Icon size={27} aria-hidden="true" />
      </div>
      <h2 className="mt-4 text-xl font-bold text-slate-900">{title}</h2>
      {description && <p className="mt-2 text-sm leading-6 text-slate-600">{description}</p>}
      {action && <div className="mt-5">{action}</div>}
    </section>
  );
}