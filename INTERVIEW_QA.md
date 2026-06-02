# CryptoBucks – Interview Q&A

---

## 2–3 Minute Project Explanation (Spoken Script)

> Use this when an interviewer says *"Tell me about your project"* or *"Walk me through what you built."*

---

"So I built a project called **CryptoBucks** — it's a real-time cryptocurrency tracking web app built entirely with React.

The idea is simple: anyone who follows crypto knows how annoying it is to jump between different sites just to check prices, see what's trending, or keep an eye on a few specific coins. CryptoBucks brings all of that into one clean dashboard.

On the main page, you get a **live table of cryptocurrencies** — pulled from the CoinGecko public API — showing the current price, market cap, total volume, and percentage changes over the last 1 hour, 24 hours, and 7 days. You can **search for any coin**, **filter by currency** — so USD, INR, EUR, whatever you need — and **sort** by market cap, volume, or rank. There's also pagination so you can browse through hundreds of coins.

If you click on any coin, a **detail panel slides in** with deeper information — the coin's description, all-time high and low, market cap rank, and most importantly, an **interactive line chart** built with Recharts. You can toggle between price, market cap, and total volume, and switch the time range between 7, 14, and 30 days.

There's also a **Trending page** that shows the top trending coins right now, and a **Saved page** — basically a personal watchlist. You click the star icon on any coin and it gets saved to localStorage, so it persists even after you close the browser. The Saved page then fetches live data for just those coins and shows the same table.

On the technical side, I used **React Context API** to manage state across the app — three separate contexts for crypto data, trending data, and the saved watchlist. I used **React Router v6** with nested routes so the coin detail panel renders as an overlay without unmounting the main table. And to handle CoinGecko's rate limits, I implemented an **in-memory cache using useRef**, so if you've already fetched data for a particular page or coin, it serves from cache instead of hitting the API again.

The whole thing is styled with **Tailwind CSS** and the search input uses **lodash.debounce** to avoid firing an API call on every single keystroke.

Overall it was a great project to work on because it touches a lot of real-world front-end concerns — API integration, state management, data visualisation, performance optimisation, and persistent storage — all in one app."

---

## 1. Tell me about your project.

CryptoBucks is a real-time cryptocurrency tracking web application built with React. It allows users to browse live data for hundreds of cryptocurrencies, search and filter coins, view detailed price charts, track trending coins, and save their favourite coins locally. The app fetches live market data from the CoinGecko public API and presents it in a clean, responsive UI.

---

## 2. What problem does your project solve?

Keeping track of cryptocurrency prices and market trends can be overwhelming — data is scattered, hard to filter, and constantly changing. CryptoBucks solves this by bringing all the essential information into one place: live prices, market cap, volume, percentage changes across 1H / 24H / 7D timeframes, trending coins, and a personal watchlist — all without requiring any login or account.

---

## 3. Why did you choose this project?

Cryptocurrency is a domain where real-time data, API integration, and state management all come together in a meaningful way. It was a great opportunity to practise:
- Consuming a real public REST API (CoinGecko)
- Managing complex shared state across multiple pages using React Context
- Building a multi-page SPA with React Router v6
- Working with data visualisation through charts

It also produces a tangible, portfolio-worthy product that demonstrates practical front-end skills.

---

## 4. What is your role in the project?

I was responsible for the entire project — from planning the component architecture and setting up routing, to implementing all features, styling, API integration, state management, and performance optimisations like response caching.

---

## 5. Is it an individual or team project?

This is an individual project. All design decisions, code, and implementation were done independently.

---

## 6. What technologies did you use?

| Technology | Purpose |
|---|---|
| **React 18** | UI library for building the component tree |
| **React Router DOM v6** | Client-side routing and nested routes |
| **React Context API** | Global state management (crypto data, trending, saved coins) |
| **CoinGecko REST API** | Live cryptocurrency market data |
| **Recharts** | Line chart visualisation for price / market cap / volume |
| **Tailwind CSS** | Utility-first styling and responsive layout |
| **localStorage** | Persisting the user's saved/watchlist coins across sessions |
| **lodash.debounce** | Debouncing the search input to reduce unnecessary API calls |

---

## 7. Why did you choose those technologies?

- **React** – Component-based architecture makes it easy to break the UI into reusable pieces (Table, Chart, Filters, Pagination, etc.) and manage re-renders efficiently.
- **React Context API** – The app has three distinct data domains (crypto market data, trending coins, saved coins). Context avoids prop-drilling and keeps each domain cleanly separated into its own provider (`CryptoContext`, `TrendingContext`, `StorageContext`).
- **React Router v6** – Nested routes (`<Outlet />`) allow the coin detail panel (`CryptoDetails`) to render as an overlay on top of the table without unmounting the parent page — a clean UX pattern.
- **CoinGecko API** – It is free, well-documented, and provides all the data needed: market listings, coin details, historical chart data, and trending coins.
- **Recharts** – A React-native charting library that integrates naturally with component state and supports custom tooltips with minimal boilerplate.
- **Tailwind CSS** – Speeds up styling significantly with utility classes, and the config file makes it easy to define a consistent design system (custom colours like `cyan`, `gray-200`, etc.).
- **localStorage** – A zero-dependency way to persist the watchlist without needing a backend or database.

---

## 8. What challenges did you face?

1. **API Rate Limiting** – CoinGecko's free tier has strict rate limits. Solved this by implementing an in-memory cache using `useRef` so repeated requests for the same data (same currency, sort, page, coin ID) are served from cache instead of hitting the API again.

2. **State Synchronisation Across Contexts** – `StorageContext` depends on `currency` and `sortBy` from `CryptoContext`. Getting the saved coins to re-fetch with the correct currency required careful context nesting and dependency management in `useEffect`.

3. **Chart Data Transformation** – The CoinGecko chart endpoint returns raw arrays of `[timestamp, value]` pairs. These had to be mapped into `{ date, prices }` objects that Recharts can consume, and the date had to be converted from a Unix timestamp to a readable string.

4. **Search with Debounce** – Triggering an API call on every keystroke was causing excessive requests. Integrating `lodash.debounce` on the search input reduced this to a single call after the user stops typing.

5. **Persistent Watchlist Logic** – Handling the edge cases of the save/remove toggle (checking localStorage on mount, keeping the star icon state in sync with the stored list) required careful use of `useLayoutEffect` to read storage before the first paint.

---

## 9. What features did you implement?

**1. Live Crypto Table**
The homepage shows a table of cryptocurrencies with their live price, market cap, total volume, and how much the price has changed in the last 1 hour, 24 hours, and 7 days. All this data comes from the CoinGecko API and updates whenever you reload or change a filter.

**2. Search**
There is a search bar where you can type any coin name — like Bitcoin or Ethereum — and the table updates to show that coin. I added a small delay so it doesn't fire an API call on every single letter you type, only after you stop typing. This is called debouncing.

**3. Filters — Currency and Sort**
You can type any currency like USD, INR, or EUR and all the prices will switch to that currency. There's also a dropdown to sort the coins — for example by highest market cap, lowest volume, and so on. These filters all trigger a fresh API call so the data stays accurate.

**4. Pagination**
Since there are hundreds of coins, the table shows 10 at a time by default. You can click next or previous to go through the pages, and you can also change how many coins show per page.

**5. Coin Detail Panel**
When you click on any coin, a panel opens on the right side of the screen — without leaving the page. It shows the coin's logo, a short description, and key stats like its all-time high price, all-time low, market cap rank, and what hashing algorithm it uses. It also shows a live chart.

**6. Interactive Chart**
Inside the coin detail panel, there's a line chart that shows how the price has moved over time. You can switch between three views — Price, Market Cap, or Total Volume. You can also change the time range to 7 days, 14 days, or 30 days. The chart is built using a library called Recharts.

**7. Trending Page**
There's a separate page that shows the top trending cryptocurrencies right now — basically what everyone is searching for. This data comes from CoinGecko's trending endpoint. There's a refresh button to reload the list.

**8. Saved / Watchlist Page**
On the main table, each coin has a star icon. If you click it, that coin gets saved. There's a separate Saved page that shows only your saved coins with all the same live data — price, volume, percentage changes. The saved list stays in the browser even after you close and reopen it, because I stored it in localStorage.

**9. Response Caching**
If you've already loaded data for a specific page or coin, the app remembers it in memory. So if you go back to the same coin or page, it doesn't make another API call — it just shows the data it already has. This helps avoid hitting CoinGecko's rate limits on the free tier.

**10. Reset Button**
Every page has a reset button. Clicking it clears any filters or search you've applied and refreshes the data back to the default state.

---

## 10. What improvements can be added in future?

1. **User Authentication** – Add login/signup so the watchlist syncs across devices instead of being limited to localStorage.
2. **Portfolio Tracker** – Let users enter how many coins they hold and track the total portfolio value in real time.
3. **Price Alerts** – Notify users (via browser notifications or email) when a coin crosses a set price threshold.
4. **Dark / Light Theme Toggle** – Currently the app uses a fixed dark theme; a theme switcher would improve accessibility and user preference support.
5. **News Feed Integration** – Pull in crypto-related news headlines alongside coin data using a news API.
6. **Comparison Feature** – Allow users to select two or more coins and compare their charts side by side.
7. **Backend + Database** – Replace localStorage with a proper backend (Node.js + MongoDB or Firebase) for persistent, cross-device data storage.
8. **PWA Support** – Make the app installable as a Progressive Web App with offline caching for the last-fetched data.
9. **Better Error Handling UI** – Currently errors are only logged to the console. Adding user-facing error messages and retry buttons would improve the experience.
10. **Unit & Integration Tests** – Add tests using React Testing Library and Jest to cover context logic, API calls, and component rendering.
