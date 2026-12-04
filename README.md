# Blue Travel Operations Dashboard

Responsive React dashboard for Blue Travel Agency India. It shows booking sales summary cards and a filterable, sortable transaction log, built from the supplied static mock API (30 bookings). No backend access is required.

## Requirements

- Node.js 20.19+ or 22.12+
- npm

## Setup

```bash
npm install
npm run dev       # http://localhost:5173
npm run build     # static output in dist/
npm run preview   # serve the production build at http://localhost:4173
npm test          # unit tests for filter / sort / summary logic (node:test, no extra deps)
```

### Deploying

`vite.config.js` sets `base: './'`, so `dist/` works from any path. Vercel / Netlify: build command `npm run build`, output directory `dist`. No environment variables or secrets are used.

## Features

- Summary cards: confirmed sales (sum of Confirmed amounts), bookings, confirmed count, pending count. **Always computed from the full dataset**, never from the filtered view.
- Transactions table with all 30 rows (scrolls inside its panel with a sticky header).
- Status filter (All / Confirmed / Pending / Cancelled) and date sort (newest first by default / oldest first). Both combine.
- Loading, error (with Try again) and empty states.
- Responsive: desktop >= 1024px (sidebar), tablet 600-1023px (top bar), mobile < 600px (stacked rows). No page-level horizontal overflow at 320 / 390 / 768 / 1440.
- Accessibility: labelled selects, semantic headings, visible focus ring on all controls, scroll region reachable by keyboard, table semantics kept in the stacked mobile layout (explicit ARIA roles), status shown as text as well as colour.
- Working `#overview` / `#transactions` anchors with `aria-current` on the active link.

## Component structure

```
src/
  main.jsx, App.jsx, App.module.css      layout shell (CSS Grid); owns data fetching
  components/
    Sidebar/            brand + nav anchors (becomes top bar < 1024px)
    Header/             page title + period subtitle (derived from data)
    MainContent/        owns filter state; derives summary and visible rows (useMemo)
    SummaryCard/        one stat card
    TransactionFilters/ the two labelled <select>s
    TransactionTable/   scrollable table / stacked rows
    StatusBadge/        coloured status pill (text + dot)
    StateMessage/       loading / error / empty block
  hooks/
    useTransactions.js  fetch + status + retry + abort on unmount
    useActiveSection.js current hash for nav highlighting
  utils/
    transactions.js     filterAndSortTransactions, summarizeTransactions, validation
    format.js           currency and period formatting
    constants.js        status / sort options and defaults
    renderProbe.js      dev-only render counter (no-op in production)
    transactions.test.js
  styles/global.css     design tokens + reset (only global stylesheet)
```

One component per file; each component has its own `*.module.css` (CSS Modules). No inline styles.

## Data contract

`GET {BASE_URL}api/transactions.json` (static file in `public/api/`) returns an array:

```json
{ "id": "BT-1001", "date": "2026-11-01", "destination": "Goa",
  "service": "Hotel", "amount": 2500, "status": "Confirmed" }
```

`status` is `Confirmed`, `Pending` or `Cancelled`; `amount` is an integer in INR. The URL is built from `import.meta.env.BASE_URL` so it works when deployed under a sub-path. A non-array payload is treated as an error.

## Filter implementation and performance

- Filter state (`statusFilter`, `sortOrder`) lives in `MainContent`.
- `visibleRows = useMemo(() => filterAndSortTransactions(...), [transactions, statusFilter, sortOrder])`. The helper filters, then sorts a **copy**; the fetched array is never mutated. Date ties are broken by booking id so ordering is stable.
- `summary` is memoised on `transactions` only, so changing a filter does not recompute it.
- `Sidebar`, `Header`, `SummaryCard`, `TransactionFilters`, `TransactionTable` and `StatusBadge` are wrapped in `React.memo` and receive primitive or memoised props. Rows use the booking id as `key`.

### Render verification

`useRenderProbe` increments `window.__renderCounts[name]` after each commit, in dev only. In the dev server, changing the status filter or the date sort gave these counts per change:

| Component | Re-renders |
| --- | --- |
| MainContent | 1 |
| TransactionFilters | 1 (its selected value changed) |
| TransactionTable | 1 (its rows changed) |
| Sidebar, Header, all 4 SummaryCards | 0 |

To reproduce: run `npm run dev`, open the console, read `window.__renderCounts`, change a filter, read it again. This is a documented observation method, not the React DevTools Profiler.

## Tests

`npm test` runs unit tests (reconciliation of card totals, each status filter, both sort directions, combined filters, no mutation, tie-breaking, empty input, validation). Browser results for the provided cases are in `TEST_RESULTS.csv`, with screenshots in `EVIDENCE/`.

## Notes

- Currency grouping follows the supplied design (`₹164,919`). For Indian lakh grouping (`₹1,64,919`) change `'en-US'` to `'en-IN'` in `src/utils/format.js`.
- The design shows five columns (no Service); `service` is in the data but not displayed.
