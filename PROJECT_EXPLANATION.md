# CryptoBucks Project Explanation

## 1. What is CryptoBucks?

CryptoBucks is a web application that helps users explore cryptocurrency market data. It is built using React and fetches live information from the CoinGecko public API.

This project is a frontend-only application with no backend server or database. It stores user favorites locally in the browser using `localStorage`.

---

## 2. Project Domain

- Domain: **Web App / FinTech / Cryptocurrency Tracker**
- It belongs to the **web application** category, with a focus on finance and cryptocurrency data.
- It uses **external APIs** and client-side state management.

---

## 3. Main Technologies Used

- **JavaScript** – Main language for app logic.
- **React** – UI framework.
- **React Router** – Page navigation.
- **Tailwind CSS** – Styling utility library.
- **Recharts** – Charting library.
- **CoinGecko API** – External cryptocurrency data source.
- **localStorage** – Browser storage for saved coins.
- **npm** – Package manager.
- **Create React App** – Project setup and build tools.

---

## 4. Architecture Overview

### 4.1. Frontend Structure

The app is organized into these layers:

- `public/` – Static HTML and manifest.
- `src/` – React source code.
  - `src/pages/` – Page-level views.
  - `src/components/` – Reusable components.
  - `src/context/` – Shared data providers.
  - `src/assets/` – Icons and images.

### 4.2. Data Flow

The application works like this:

1. User opens the website.
2. React app loads and renders the `Home` layout.
3. `React Router` decides which page to show (`Crypto`, `Trending`, or `Saved`).
4. The appropriate context provider fetches API data (CoinGecko).
5. The data is stored in React state and displayed in the UI.
6. When a user clicks a coin, the details modal fetches extra info.
7. When a user saves a coin, it is stored in `localStorage`.

A simple diagram:

```
Browser/User
    |
    v
index.js -> Home.js -> Page Component
    |             |       \
    |             |        ``CryptoContext`` / ``TrendingContext`` / ``StorageContext``
    |             |       /
    |             v
    |        Component UI (Table/Card/Modal)
    |             |
    |             v
    +----> CoinGecko API <---- (fetch data)
                  |
             localStorage (saved coins)
```

### 4.3. Backend / Database

- **No backend server** in this project.
- **No database** is used.
- The app depends on the external **CoinGecko API** for all coin data.
- It uses browser `localStorage` as a simple client-side persistence layer for saved coins.

---

## 5. File and Folder Summary

### Root Files

- `package.json`: Defines project dependencies, scripts, and scripts.
- `package-lock.json`: Locks exact dependency versions.
- `.gitignore`: Lists files and folders that Git should ignore.
- `README.md`: Project documentation.
- `postcss.config.js`: Tailwind CSS plugin configuration.
- `tailwind.config.js`: Tailwind theme and content settings.
- `For-Tutorial.txt`: Extra tutorial note not required for runtime.

### Public Folder

- `public/index.html`: The HTML page loaded by the browser.
- `public/manifest.json`: Metadata for progressive web app behavior.
- `public/favicon.ico`: Browser tab icon.
- `public/logo192.png`, `public/logo512.png`: App icons.
- `public/robots.txt`: Instructions for web crawlers.

### src Folder

- `src/index.js`: App entry point, router configuration, and render target.
- `src/App.js`: Default placeholder component from Create React App. Not actively used.
- `src/App.css`: Default app styling. Not actively used in current pages.
- `src/index.css`: Tailwind imports and global font.
- `src/reportWebVitals.js`: Performance tracking helper.
- `src/setupTests.js`: Testing setup for Jest.

### src/context

- `CryptoContext.js`: Main provider for coin market data, search, filters, and coin details.
- `TrendingContext.js`: Provider for trending coins.
- `StorageContext.js`: Provider for saved coins and localStorage handling.

### src/components

- `constants.js`: API request headers configuration.
- `Logo.js`: App logo link component.
- `Navigation.js`: Top navigation bar between pages.
- `Filters.js`: Search, currency, sort, and reset controls.
- `Search.js`: Search input with debounce logic.
- `TableComponent.js`: Coin list table for the Crypto page.
- `Pagination.js`: Controls page navigation and items-per-page.
- `Chart.js`: Coin market chart using Recharts.
- `CryptoDetails.js`: Full coin details modal.
- `TrendingCoin.js`: Single trending coin card.

### src/assets

- Contains SVG icons and images used by components.
- Example files: `search-icon.svg`, `submit-icon.svg`, `pagination-arrow.svg`, `logo.svg`, `twitter-circle-filled.svg`, etc.

---

## 6. Detailed Component and File Roles

### `src/index.js`

- Starts the React app.
- Imports `ReactDOM.createRoot` and renders the app.
- Creates the routing structure with `createBrowserRouter`.
- Defines paths for `/`, `/trending`, `/saved`, and nested coin detail routes.
- Connects routes to page components and the `CryptoDetails` modal.

### `src/pages/Home.js`

- Wraps the entire application with context providers.
- Renders the main layout, logo, navigation, and an `Outlet` for pages.
- Provides shared data to all pages.

### `src/pages/Crypto.js`

- Displays the main Crypto page.
- Contains the `Filters` component and `TableComponent`.
- Used for browsing coin lists and viewing details.

### `src/pages/Trending.js`

- Displays trending coins in card format.
- Uses `TrendingContext` to fetch data.
- Uses `TrendingCoin` cards to display each item.

### `src/pages/Saved.js`

- Displays coins saved by the user.
- Uses `StorageContext` to read saved IDs and fetch market info.
- Shows a table with saved coins and a remove/save button.

### `src/context/CryptoContext.js`

- Manages all main coin data and filters.
- Stores state for:
  - `cryptoData` – list of coins
  - `searchData` – search results
  - `coinData` – detailed info for one coin
  - `coinSearch` – selected search coin id
  - `currency`, `sortBy`, `page`, `perPage`
  - `error` – API error messages
- Fetches
  - `/coins/markets` for market data
  - `/search` for search results
  - `/coins/{id}` for details
- Uses a cache object to avoid duplicate requests.
- Exposes methods and states through context for components.

### `src/context/TrendingContext.js`

- Fetches trending coin data from CoinGecko.
- Stores `trendData` in state.
- Uses `useEffect` to load data once.
- Provides a reset function for re-fetching.

### `src/context/StorageContext.js`

- Manages saved coin IDs in browser `localStorage`.
- Reads saved coins on app load.
- Saves and removes coin IDs.
- Fetches saved coin market data from `/coins/markets`.
- Provides `saveCoin`, `removeCoin`, `savedData`, and `allCoins`.

### `src/components/constants.js`

- Builds request headers for API calls.
- Only sets `x-cg-demo-api-key` when an environment variable exists.
- Protects requests from invalid undefined headers.

### `src/components/Navigation.js`

- Renders the top navigation bar.
- Uses `NavLink` to highlight the active page.
- Links to `/`, `/trending`, and `/saved`.

### `src/components/Logo.js`

- Shows the app logo and name.
- Links back to the home page.

### `src/components/Filters.js`

- Contains the search box and filter controls.
- Allows currency input and sorting selection.
- Uses `resetFunction` to reset the filter state.
- Sends search requests to the crypto context.

### `src/components/Search.js`

- Provides keyword search with debounce.
- Delays API requests by 2 seconds after typing stops.
- Displays a dropdown of search results.
- Allows coin selection from suggestions.

### `src/components/TableComponent.js`

- Shows the main cryptocurrency table.
- Displays symbol, name, price, volume, and percent changes.
- Includes save buttons and links to details.
- Uses `CryptoContext` and `StorageContext`.

### `src/components/Pagination.js`

- Allows paging through data.
- Includes `PerPage` input to set items per page.
- Provides previous, next, and jump buttons.
- Depends on context state for `page` and `perPage`.

### `src/components/Chart.js`

- Draws a line chart using Recharts.
- Fetches market history for the selected coin.
- Supports changing chart type and days range.
- Converts API data into chart-friendly format.

### `src/components/CryptoDetails.js`

- Shows a modal popup with detailed coin data.
- Uses `ReactDOM.createPortal` to render on top of the page.
- Displays price, market cap, volume, high/low, sentiment, and links.
- Includes the chart for the coin.

### `src/components/TrendingCoin.js`

- Renders one trending coin card.
- Navigates to the coin detail modal when clicked.
- Shows name, market rank, BTC price, and score.

### `src/App.js` and `src/App.css`

- Default Create React App files.
- Not used by the current page routes.
- Can be removed or left as legacy fallback.

---

## 7. How Frontend and API Communicate

This app uses only frontend code to talk to the CoinGecko API.

### What happens when a user does something?

- User types a search term.
- `Search.js` fires a debounced call to `CryptoContext.getSearchResult()`.
- `CryptoContext` calls `https://api.coingecko.com/api/v3/search?query=...`.
- API returns matching coins.
- Search results appear in the dropdown.

### When a page loads

- `CryptoContext` calls `/coins/markets` with the selected currency, page, and sort options.
- Data returns as a list of coins.
- `TableComponent` shows the data in a table.

### When a user clicks a coin

- `CryptoDetails` calls `/coins/{id}` and shows extra data.
- `Chart.js` calls `/coins/{id}/market_chart` to display price history.

### Saved coins

- `StorageContext` reads saved IDs from localStorage.
- It calls `/coins/markets?ids=...` to load current prices.
- The saved page shows the results.

---

## 8. User Request Story

A simple story of how the app works:

- The user opens the website.
- React loads the home layout and navigation.
- The app fetches a list of coins from CoinGecko.
- The table populates with coin data.
- The user searches or filters by currency.
- The app calls CoinGecko again and updates the table.
- The user clicks a coin.
- A modal opens with detailed information and charts.
- The user can save the coin as a favorite.
- The favorite list is stored in the browser.

---

## 9. Important Concepts Used

- **React Context**: Shares data across multiple components without passing props down manually.
- **React Router**: Handles multi-page navigation in a single-page app.
- **API Fetching**: Uses `fetch()` to get data from CoinGecko.
- **localStorage**: Saves user favorites in the browser.
- **Debouncing**: Limits how often the search API is called.
- **Portals**: Renders the coin details modal outside the normal DOM tree.
- **Caching**: Simple in-memory caching in `CryptoContext` reduces duplicate API requests.

---

## 10. Good and Bad Practices Observed

### Good practices

- Uses React Context for shared data.
- Uses Tailwind for consistent styling.
- Uses debounce to reduce search API calls.
- Uses `localStorage` for saved coin persistence.
- Separates the app into pages and reusable components.

### Bad practices and fixes

- `App.js` and `App.css` are unused and can be removed.
- `Saved.js` and `TableComponent.js` duplicate save logic.
- The save button calls `saveCoin` twice if the coin is not already saved.
- `Trending.js` uses `key={data.coin_id}` but imports the wrong `data` object.
- `Search.js` calls `setSearchData()` with no value, which sets it to `undefined`.
- `totalPages` is hard-coded to `250`; it should come from API data or a better pagination scheme.
- `CryptoDetails.js` uses `useLayoutEffect` where `useEffect` is usually enough.

---

## 11. Optimization Ideas

- Use real pagination data from the CoinGecko API instead of a fixed 250 pages.
- Add loading and error states in the trending page.
- Cache search results longer and clear stale entries.
- Use `useMemo` and `useCallback` to reduce re-renders.
- Replace large SVG buttons with smaller icon components.
- Add tests for context providers and page rendering.

---

## 12. Final Notes

- This project is a **pure frontend React app**.
- It uses **external API calls** for all crypto data.
- It is suitable as a beginner-level React portfolio project.
- The app is easy to improve by adding authentication, better charts, and a backend.
