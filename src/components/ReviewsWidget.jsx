import { useState } from "react";
import { ErrorBoundary } from "react-error-boundary";

function ReviewsContent() {
  const [shouldCrash, setShouldCrash] = useState(false);
  if (shouldCrash) throw new Error("boom");

  return (
    <div className="panel p-5">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h2 className="font-bold text-slate-900">Customer reviews</h2>
          <p className="mt-1 text-sm text-slate-500">This demo widget is protected by its own Error Boundary.</p>
        </div>
        <label className="flex items-center gap-2 text-sm text-slate-700">
          <input type="checkbox" checked={shouldCrash} onChange={(event) => setShouldCrash(event.target.checked)} />
          Crash Reviews widget
        </label>
      </div>
      <div className="mt-4 rounded-xl bg-slate-50 p-4 text-sm text-slate-600">
        “Good selection and a simple shopping experience.”
        <p className="mt-2 font-semibold text-slate-800">— Demo customer</p>
      </div>
    </div>
  );
}

function ReviewsFallback({ resetErrorBoundary }) {
  return (
    <div className="rounded-2xl border border-amber-200 bg-amber-50 p-5" role="alert">
      <h2 className="font-bold text-amber-950">Reviews are temporarily unavailable</h2>
      <p className="mt-1 text-sm text-amber-800">The reviews section had a rendering problem. The rest of the shop is still available.</p>
      <button className="button-secondary mt-3" onClick={resetErrorBoundary}>Try reviews again</button>
    </div>
  );
}

export default function ReviewsWidget() {
  return (
    <ErrorBoundary FallbackComponent={ReviewsFallback} onReset={() => {}}>
      <ReviewsContent />
    </ErrorBoundary>
  );
}