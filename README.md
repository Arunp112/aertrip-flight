# Aertrip - Flight Results (Assignment)

This repository contains a small React app implementing the Aertrip flight search UI and filters for the take-home assignment.

## What this implements
- Sticky header
- Search form (from, to, depart date, optional return date, passengers)
- Flight results displayed as cards using the JSON in `public/flightData.json`
- Sorting: Price (low→high default, toggles to high→low), Duration (shortest first), Depart earliest, Arrival earliest
- Price filter: min / max slider that filters results and updates the displayed count
- Clear filters resets price and sort to defaults
- Redux used for central state (flights, filters, filteredFlights)
- Basic booking flow stores bookings in `localStorage` (confirm dialog)

## Files of interest
- `src/App.jsx` — app skeleton and home page
- `src/components/SearchForm.jsx` — search controls
- `src/components/Filters.jsx` — sorting and price slider; dispatches filter actions
- `src/components/FlightsList.jsx` — list view (single column) and toolbar
- `src/components/FlightCard.jsx` — single flight card UI and booking modal
- `src/store.js` — Redux store, filtering and sorting logic
- `public/flightData.json` — sample API payload used by the app

## How to run (Windows / PowerShell)
1. Install dependencies

```powershell
npm install
```

2. Start dev server (Vite)

```powershell
npm run dev
```

Open the URL printed by the dev server (typically `http://localhost:5173` or the alternative port it chooses).

## How to use
- Use the search form to pick `From` and `To` (routes come from `flightData.json`).
- By default the app fetches all flights and applies the default sort: Price Low → High.
- Use the Sort controls in the left panel to change sort order. Clicking the Price option toggles between low→high and high→low.
- Use the Price sliders to change min/max; results and the flight count update immediately after you release the slider.
- Click `Clear All Filters` to restore defaults.

## Assumptions & tradeoffs
- The assignment JSON is small and local (`public/flightData.json`) — no remote API authentication or rate limits handled.
- Date filtering for return trips currently matches routes; optionally the return date can be used to further filter by departure date. (If you want, I can enforce exact return-date filtering.)
- Focus was on correctness of filtering/sorting logic and clear component boundaries rather than pixel-perfect styling.
- Tests: no unit tests are included in this snapshot to keep the project minimal. I can add Jest tests for `store.js` filtering/sorting on request.

## Notes on correctness & testability
- Sorting and price filtering logic lives in `src/store.js` (pure functions: `applyFilters`, `applySorting`). Those functions are easy to unit-test. I recommend adding Jest tests that call `applyFilters` / `applySorting` with sample flight arrays.

## Next improvements (optional)
- Add unit tests for sort/filter functions.
- Add return-trip pairing UI (select outbound + return and confirm round-trip booking).
- Improve styling to match the reference designs pixel-perfectly and add accessibility improvements.

If you want me to add any of the optional improvements (tests, strict return-date filtering, pair-selection UI), tell me which and I'll implement them next.

---
Generated: README for assignment submission
# React + Vite
