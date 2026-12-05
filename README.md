# Week 9 Shop — Loading, Error & Empty States

A complete React + Vite + Tailwind mini-shop demonstrating the Week 9 Day 2 classwork.

## Run the project

```bash
npm install
npm run dev
```

Open the local URL printed by Vite (usually http://localhost:5173).

## Build

```bash
npm run build
npm run preview
```

## What is included

1. Product card, grid and details skeletons.
2. `useDelayedFlag` hook to avoid flashing loaders.
3. Refreshing state that keeps the previous category's products visible.
4. Reusable error state with retry and test controls for a bad URL, HTTP 500 and offline mode.
5. App-level and Reviews-widget error boundaries using `react-error-boundary`.
6. Empty cart, no search results and all-orders-delivered states.
7. Accessible live status messages, `role="alert"` and `aria-busy`.

## Try the states

- Use the category dropdown to see the old grid remain while the next category loads.
- Search for a phrase that does not match any product to see the no-results state.
- Use **Test: 404**, **Test: 500**, or **Test: Offline** in the API test panel, then press **Try again** after restoring the normal API.
- Tick **Crash Reviews widget** to make only the Reviews panel fail. The product page remains available.
- Use the **Show empty cart** and **Show all orders delivered** buttons to preview the other empty states.
- Use **Reset demo** to return to the normal shop.

## Screenshots and STATES.md

The `STATES.md` file contains a checklist and screenshot slots. Run the app, capture screenshots of the product grid's loading, success, refreshing, error and empty states, then place the images in `docs/screenshots/` and update the file names in `STATES.md`.

Suggested screenshot names:
- `01-loading.png`
- `02-success.png`
- `03-refreshing.png`
- `04-error.png`
- `05-empty-search.png`
- `06-empty-cart.png`
- `07-done.png`

The screenshots are intentionally left for you to capture from your running app so they show the actual UI on your computer.
