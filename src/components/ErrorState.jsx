import { AlertTriangle, RefreshCw } from "lucide-react";

export function getErrorMessage(error) {
  if (!navigator.onLine) return "You appear to be offline. Check your internet connection and try again.";
  if (error?.status === 404) return "We couldn't find that product list. Check the request URL and try again.";
  if (error?.status >= 500) return "Our product service is having a problem. Please try again in a moment.";
  return error?.message || "We couldn't load the products. Please try again.";
}

export default function ErrorState({ error, onRetry, title = "We couldn't load products" }) {
  return (
    <div className="mx-auto max-w-lg rounded-2xl border border-red-200 bg-red-50 p-7 text-center" role="alert">
      <AlertTriangle className="mx-auto h-9 w-9 text-red-600" aria-hidden="true" />
      <h2 className="mt-3 text-lg font-bold text-red-950">{title}</h2>
      <p className="mt-2 text-sm leading-6 text-red-800">{getErrorMessage(error)}</p>
      <button className="mt-5 inline-flex items-center gap-2 rounded-lg bg-red-700 px-4 py-2.5 text-sm font-semibold text-white hover:bg-red-800" onClick={onRetry}>
        <RefreshCw size={16} aria-hidden="true" /> Try again
      </button>
    </div>
  );
}