# CryptoBucks – STAR Method Explanation

> Use this when an interviewer asks:
> - "Tell me about a project you built."
> - "Describe a challenging project you worked on."
> - "Give me an example of something you're proud of."

---

## S – Situation

"So I was learning React and I wanted to build something that actually felt like a real product — not just a counter app or a todo list. I was exploring what kind of project would let me practise API calls, state management, and routing all at once. That's when I decided to build a crypto tracking app. Crypto data is live, constantly changing, and there's a free public API available — CoinGecko — so it was a perfect fit. The idea was simple: one app where you can check live coin prices, search for any coin, see a price chart, and save the ones you care about."

---

## T – Task

"My task was to build this entirely on my own. I had to figure out:
- How to fetch and display live data from an external API
- How to manage that data across multiple pages without passing props everywhere
- How to build features like search, filters, sorting, pagination, and a watchlist
- And how to make sure it actually worked well — not just looked good"

---

## A – Action

"I started by setting up React with React Router so I could have multiple pages — a main crypto page, a trending page, and a saved/watchlist page.

For data, I used the CoinGecko API. It gives you live prices, market cap, volume, percentage changes, trending coins, and historical chart data — all for free.

The first real challenge was state management. I had data that multiple pages needed — like the selected currency or sort order. Instead of drilling props everywhere, I used React's Context API and created three separate contexts: one for the main crypto data, one for trending coins, and one for the saved watchlist. This kept everything organised and easy to work with.

For the search feature, I noticed that making an API call on every single keystroke was causing way too many requests. So I added debouncing using lodash.debounce — it waits until the user stops typing before making the call. Small thing, but it made a big difference.

Then I ran into API rate limiting — CoinGecko's free tier only allows a certain number of requests per minute. To handle this, I added a simple cache using useRef. So if you've already loaded Bitcoin's data, and you go back to it, it just serves from memory instead of hitting the API again.

For the watchlist, I used localStorage so the saved coins stick around even after you close the browser. I had to be careful about timing here — I used useLayoutEffect to read from localStorage before the first render, so the star icons show the correct state right away without any flicker.

And for the coin detail page, I used React Router's nested routes with Outlet so when you click a coin, the detail panel opens as an overlay on top of the table — the main page stays in place, which feels much cleaner than navigating away completely.

The chart is built with Recharts. CoinGecko sends the data as timestamp-value pairs, so I had to transform that into a format Recharts understands. I added buttons to switch between price, market cap, and volume, and also between 7, 14, and 30 day ranges."

---

## R – Result

"By the end, I had a fully working four-page app — live crypto table with search, filters, sorting and pagination, a coin detail panel with an interactive chart, a trending coins page, and a personal watchlist that persists in the browser.

More importantly, I got genuinely comfortable with things I had only read about before — like when to use useEffect vs useLayoutEffect, how to structure Context so it doesn't become a mess, and how to deal with real-world API constraints like rate limiting.

It's the project I'm most confident talking about because I built every single part of it myself and I know exactly why I made each decision."

---

## Quick 30-second Version

> Use this if the interviewer just wants a brief intro before diving deeper.

"I built CryptoBucks — a React app that shows live cryptocurrency data using the CoinGecko API. You can search coins, filter by currency, sort by market cap or volume, view a price chart for any coin, and save a personal watchlist that persists in the browser. The main challenges were managing shared state across multiple pages using React Context, handling API rate limits with in-memory caching, and building a smooth UX with nested routes. It's an individual project and I handled everything from the architecture to the final styling."

---
