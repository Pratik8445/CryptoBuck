# CryptoBucks – How Features Are Implemented

> Simple explanations of how each feature works under the hood.
> Written so you can explain it naturally in an interview.

---

## 1. Live Crypto Table

**What it does:**
Shows a table with live coin data — price, market cap, total volume, and percentage changes for 1H, 24H, and 7D.

**How it's implemented:**
- There is a `CryptoContext` file that acts as the central data store for the app.
- Inside it, I call the CoinGecko API using the `fetch()` function wrapped in `useEffect`.
- The API returns an array of coin objects — each object has the coin's name, price, volume, market cap, and percentage changes.
- I store this in a state variable called `cryptoData`.
- The `TableComponent` reads `cryptoData` from Context using `useContext` and loops through it with `.map()` to render each row.
- For the price formatting, I used JavaScript's built-in `Intl.NumberFormat` which automatically formats the number based on the selected currency — so it adds ₹ for INR, $ for USD, and so on.
- Positive percentage changes show in green, negative ones show in red — this is handled by a simple conditional class in Tailwind.

**In simple words for interview:**
*"I fetch the data from CoinGecko in a Context file using useEffect, store it in state, and the Table component reads that state and renders each coin as a row using .map(). For the price, I used Intl.NumberFormat to handle currency formatting automatically."*

---

## 2. Search

**What it does:**
You type a coin name, a dropdown appears with matching coins, you click one, and the table updates to show only that coin.

**How it's implemented:**
- The Search component is split into two parts — `Search` and `SearchInput` — intentionally.
- `SearchInput` handles what you type and updates a local state called `searchText`.
- `Search` wraps the search call with `lodash.debounce` with a 2-second delay. This means the API is only called after you stop typing for 2 seconds — not on every single keystroke.
- The reason I split them into two components is important: if debounce was inside the same component that manages `searchText` state, every keystroke would cause a re-render and create a new debounce function, making debounce useless. By separating them, debounce stays stable.
- When you type, `getSearchResult()` from Context is called, which hits the CoinGecko search API and stores the results in `searchData`.
- The dropdown list is shown only when `searchText.length > 0`.
- When you click a coin from the dropdown, `setCoinSearch(coin.id)` is called. This updates the `coinSearch` state in Context, which is a dependency of the main `useEffect` in CryptoContext — so the table API is called again with that coin's ID and the table updates to show only that coin.

**In simple words for interview:**
*"I used lodash.debounce so the API is only called after the user stops typing, not on every keystroke. The search component is intentionally split into two parts because if debounce lived inside the same component that manages input state, re-renders on each keystroke would break debounce. When you select a coin from the dropdown, it updates a state in Context which triggers a fresh API call and the table filters to that coin."*

---

## 3. Filters — Currency and Sort

**What it does:**
You can type a currency (USD, INR, EUR) and the prices change. You can also sort the coins by market cap, volume, or rank.

**How it's implemented:**
- Both `currency` and `sortBy` are state variables inside `CryptoContext`.
- In `Filters.js`, the currency input uses a `ref` (useRef) to read the value. When you submit the form, it calls `setCurrency(val)` from Context.
- The sort dropdown calls `setSortBy(val)` on change.
- Both `currency` and `sortBy` are listed as dependencies in the `useEffect` inside CryptoContext. So whenever either of them changes, the `useEffect` runs again, calls the API with the new currency and sort value, and the table updates automatically.
- The currency is also passed into `Intl.NumberFormat` in the table, so the price symbols update too.

**In simple words for interview:**
*"Currency and sort order are state variables in Context. The Filters component updates those states when you change them. Since they are dependencies of the useEffect that calls the API, any change automatically triggers a fresh API call and the table re-renders with new data."*

---

## 4. Pagination

**What it does:**
Shows 10 coins at a time. You can go to the next or previous page, jump forward or backward, or change how many coins show per page.

**How it's implemented:**
- `page` and `perPage` are state variables in `CryptoContext`, both listed as `useEffect` dependencies. So changing either triggers a new API call with the updated page number and per-page count.
- The `Pagination` component reads `page`, `totalPages`, and `perPage` from Context.
- Total number of pages is calculated as `Math.ceil(totalPages / perPage)`.
- The next button calls `setPage(page + 1)` and the previous button calls `setPage(page - 1)`.
- There are also `...` (multi-step) buttons that jump 3 pages forward or backward at once.
- The `PerPage` component has a number input with a form. When you submit it, it calls `setPerPage(value)`, which changes how many coins the API returns per request.
- The pagination component only renders if `cryptoData.length >= perPage` — so it hides when there's only one page of results.

**In simple words for interview:**
*"Page number and per-page count are state variables in Context. Since they're dependencies of the useEffect, changing the page just updates the state and the API is automatically called again with the new page number. The total page count is calculated from the API's total result count divided by per-page."*

---

## 5. Saved / Watchlist Page

**What it does:**
Click the star on any coin to save it. A separate Saved page shows live data for only your saved coins. The list stays saved even after closing the browser.

**How it's implemented:**
- There is a separate `StorageContext` that manages all watchlist logic.
- Saved coin IDs are stored in `localStorage` as a JSON string — for example: `["bitcoin", "ethereum"]`.
- On app load, `useLayoutEffect` (not useEffect) reads from localStorage before the first render. This is important so the star icons show the correct filled/unfilled state immediately without any flicker.
- `saveCoin(id)` checks if the coin is already in localStorage. If not, it adds it to the array and saves it back.
- `removeCoin(id)` filters out the coin from the array and saves the updated list.
- The star button in the table checks `allCoins.includes(data.id)` — if true, it fills the star with cyan colour; otherwise it stays grey.
- On the Saved page, `getSavedData()` is called with all the saved coin IDs joined as a comma-separated string in the API URL. CoinGecko returns live data for only those coins.
- The Saved page shows the same table columns as the main table — price, volume, and percentage changes.

**In simple words for interview:**
*"Coin IDs are stored in localStorage as a JSON array. I used useLayoutEffect to read them before the first render so the star icons are already in the right state when the page loads. The saveCoin and removeCoin functions just update the array in state and sync it back to localStorage. The Saved page fetches live data by passing all saved coin IDs to the CoinGecko API in one request."*

---

## 6. Reset Button

**What it does:**
Clicking reset clears any search or filter and refreshes the data back to default.

**How it's implemented:**
- In `CryptoContext`, there is a function called `resetFunction()`.
- It simply sets `page` back to 1 and `coinSearch` back to an empty string.
- Since `page` and `coinSearch` are both dependencies of the main `useEffect`, resetting them triggers the API to be called again with the default values.
- Each page (Crypto, Trending, Saved) has its own reset button that calls the relevant reset function from its Context.
- For Trending, `resetTrendingResult()` re-fetches the trending data.
- For Saved, `resetSavedResult()` re-fetches the saved coins data.

**In simple words for interview:**
*"Reset just sets the state variables like page and coinSearch back to their default values. Since those are useEffect dependencies, the API automatically gets called again with the clean default values and the table refreshes."*

---

## Quick Summary Table

| Feature | Key concept used |
|---|---|
| Live Crypto Table | `useEffect` + `fetch` + `.map()` in JSX |
| Search | `lodash.debounce` + split components + `coinSearch` state |
| Filters | `currency` and `sortBy` as `useEffect` dependencies |
| Pagination | `page` and `perPage` as `useEffect` dependencies |
| Saved / Watchlist | `localStorage` + `useLayoutEffect` + `StorageContext` |
| Reset Button | Setting state back to default → `useEffect` re-runs |
