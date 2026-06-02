# CryptoBucks Interview Notes

## 1. Two-Minute Project Explanation

CryptoBucks is a React web app that shows cryptocurrency market data from the CoinGecko API. It lets users search coins, sort them, view trending tokens, save favorites locally, and open a detailed coin modal with charts. The app is fully frontend and uses browser localStorage for saved coins.

## 2. Technical Explanation for Interviewers

- Built with **React** and **React Router DOM** for single-page navigation.
- Uses **Context API** to share crypto data, trending data, and saved coin data across components.
- Fetches data from the **CoinGecko API** using `fetch()`.
- Uses **Tailwind CSS** for styling and **Recharts** for the price chart.
- Local favorites are saved with **localStorage**.
- The app has three main pages: Crypto market list, trending coins, and saved coins.

## 3. Beginner Explanation

Imagine a website where you can look up cryptocurrency prices, see which ones are trending, and keep a list of your favorites. This project does that. It gets live prices from an online service and draws the information on the screen using React.

## 4. Architecture Explanation

- `src/index.js` starts the app and shows pages.
- `src/pages/Home.js` wraps pages with shared data providers.
- `cryptoData` is loaded by `CryptoContext` and shown in `TableComponent`.
- `TrendingContext` loads the trending list.
- `StorageContext` loads saved coin IDs and uses localStorage.
- `CryptoDetails` is shown by route and portal for the detailed coin screen.

## 5. Challenges Faced

- Handling API data for different pages and views.
- Managing shared state for search, pagination, and saved items.
- Making a modal work cleanly with routing and portals.
- Preventing too many API calls from search input.

## 6. Future Improvements

- Add user authentication and backend storage for saved coins.
- Fix save button logic and trending page key usage.
- Add mobile-friendly responsive design.
- Add advanced chart features and range selection.
- Improve API error handling and retries.

## 7. Why These Technologies Were Chosen

- **React**: Easy to build UI components and manage state.
- **React Router**: Simple route system for pages and details.
- **Tailwind CSS**: Fast styling with utility classes.
- **Recharts**: Quick charts without building graphs by hand.
- **CoinGecko API**: Reliable free crypto data source.
- **localStorage**: Simple way to save favorites without a backend.

## 8. Possible Interview Questions and Answers

### Q1: What does this project do?
A1: It shows cryptocurrency market data, trending coins, and saved favorites using live data from CoinGecko.

### Q2: Which state management technique do you use?
A2: I use React Context for shared state between pages and components.

### Q3: Why use localStorage?
A3: localStorage saves user favorites locally in the browser without needing a backend.

### Q4: How do you avoid too many API calls when searching?
A4: I use `lodash.debounce` to delay search requests until the user stops typing for 2 seconds.

### Q5: How does the detail modal work?
A5: It uses a React Router route and `ReactDOM.createPortal` to render the modal outside the regular page flow.

### Q6: What are the main pages?
A6: Crypto list, Trending coins, and Saved coins.

### Q7: Is there a backend or database?
A7: No backend. Data comes from CoinGecko, and saved coins are stored in `localStorage`.

### Q8: What would you improve first?
A8: I would improve the save/remove logic in `Saved.js`, fix key handling in `Trending.js`, and make search result state more robust.

## 9. Important Technical Concepts

- `React Context`
- `React Router` nested routes
- `fetch()` API calls
- `localStorage`
- `useEffect` and `useLayoutEffect`
- `debounce` to control API calls
- `createPortal` for modals
- component-driven architecture

## 10. Resume-Friendly Project Description

**CryptoBucks** is a React-based cryptocurrency dashboard that shows live market data, trending coins, and saved favorites using the CoinGecko API. It features search, filters, pagination, and interactive charts, with client-side persistence using localStorage.

## 11. Simple Real-Life Example

Think of CryptoBucks like a newspaper for crypto prices. The homepage is like the front page, trending coins are the popular stories, and saved coins are like articles you marked to read later.

## 12. Files to Mention in an Interview

- `src/index.js` – app start and routing
- `src/pages/Home.js` – top-level layout and providers
- `src/context/CryptoContext.js` – main crypto data provider
- `src/components/TableComponent.js` – coin list table
- `src/components/Chart.js` – coin history chart
- `src/components/CryptoDetails.js` – coin detail modal
- `src/context/StorageContext.js` – local storage favorites

## 13. Suggested Improvements to Mention

- Add backend or cloud storage for saved coins
- Use a better pagination count instead of a fixed `250` pages
- Improve error handling for API failures
- Remove or update unused `App.js` and `App.css`
- Clean up duplicated save logic and stale state handling

## 14. One-Minute Summary

CryptoBucks is a React crypto tracker that uses CoinGecko for data, React Router for navigation, and localStorage for saved items. It is a frontend-only app with simple state sharing through React Context.
