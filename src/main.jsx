import React from "react";
import ReactDOM from "react-dom/client";
import { ErrorBoundary } from "react-error-boundary";
import App from "./App.jsx";
import "./index.css";

function AppFallback({ resetErrorBoundary }) {
  return (
    <main className="mx-auto max-w-xl p-8 text-center" role="alert">
      <div className="mb-3 text-4xl" aria-hidden="true">⚠️</div>
      <h1 className="text-2xl font-bold text-slate-900">The shop could not be displayed</h1>
      <p className="mt-2 text-slate-600">A page error occurred. Try loading the shop again.</p>
      <button className="button-primary mt-5" onClick={resetErrorBoundary}>Reload shop</button>
    </main>
  );
}

ReactDOM.createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <ErrorBoundary FallbackComponent={AppFallback}>
      <App />
    </ErrorBoundary>
  </React.StrictMode>
);