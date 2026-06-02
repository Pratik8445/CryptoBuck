# CryptoBucks

CryptoBucks is a beginner-friendly web app for tracking cryptocurrencies using live data from the CoinGecko API. It is built with React and displays market information, trending coins, saved favorites, and detailed charts.

## Introduction

CryptoBucks helps users explore crypto coins in a clean and simple way. Users can:

- Search for coins by name
- Filter by currency and sorting order
- Browse coin market data in a table
- Save favorite coins locally
- View trending coins
- Open a detailed modal with charts and extra stats

## Features

- Live crypto data from CoinGecko
- Search box with debounce to limit API requests
- Sort and filter by currency and market data
- Paginated coin list for easy browsing
- Trending coin list page
- Saved coins stored locally in browser storage
- Coin detail modal with charts and key metrics

## Tech Stack

- React.js
- React Router DOM
- Tailwind CSS
- Recharts
- CoinGecko API
- Local Storage
- Create React App

## Folder Structure

- `public/` → Static HTML and app icons
- `src/` → Main React source code
  - `components/` → Reusable UI parts
  - `context/` → App-wide data providers
  - `pages/` → Page views for routes
  - `assets/` → Images and icons
- `package.json` → Project dependencies and scripts
- `tailwind.config.js` → Tailwind CSS settings
- `postcss.config.js` → PostCSS and Tailwind plugins

## How It Works

1. `public/index.html` provides a root HTML page.
2. `src/index.js` starts React and sets up routing.
3. `Home.js` wraps the app with context providers and renders navigation.
4. The Crypto page loads market data via `CryptoContext`.
5. Trending and Saved pages use their own contexts for special data.
6. All API calls happen in context providers.
7. The UI shows data in tables, trend cards, and a details modal.

## Installation Steps

```bash
cd "C:\Users\pratik raj\OneDrive\Desktop\CryptoBucks-main"
npm install
```

## Run Instructions

```bash
npm start
```

Then open:

```text
http://localhost:3000
```

## Future Improvements

- Add sign-in and user accounts
- Improve save logic and error handling
- Add more charts and time-range options
- Add real-time refresh or websocket updates
- Improve mobile responsiveness

## Notes

- This app has no backend server. It is a frontend app using external CoinGecko APIs.
- It stores favorites using browser `localStorage`.
- The app uses React Router for navigation between pages.
