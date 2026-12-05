# States Gallery — Screenshot Checklist

Capture screenshots from the running app and save them in `docs/screenshots/`.

| State | How to show it | Screenshot |
|---|---|---|
| First-load skeleton | Refresh the page and capture before products arrive | `docs/screenshots/01-loading.png` |
| Success | Wait for the products to load | `docs/screenshots/02-success.png` |
| Refreshing | Change category and capture while the old products are faded | `docs/screenshots/03-refreshing.png` |
| Error | Select Test: 404 or Test: 500 | `docs/screenshots/04-error.png` |
| No search results | Search for a phrase such as `zzznomatch` | `docs/screenshots/05-empty-search.png` |
| Empty cart | Select Show empty cart | `docs/screenshots/06-empty-cart.png` |
| Done | Select Show all orders delivered | `docs/screenshots/07-done.png` |

## Verification checklist

- [ ] Skeleton dimensions match the product cards and details layout.
- [ ] Fast responses do not flash a spinner.
- [ ] Category changes keep old products visible until the new response arrives.
- [ ] Error message explains the issue and provides a retry action.
- [ ] App-level Error Boundary is present.
- [ ] Reviews Error Boundary catches the demo crash without hiding the shop.
- [ ] Empty cart, no-results and done states are present.
- [ ] Loading and result changes are announced with `aria-live`.
- [ ] Updating content uses `aria-busy`.
- [ ] Screenshots have been added above.

> Note: Screenshots are not pre-generated because the required states must be captured from the app while it is running.
