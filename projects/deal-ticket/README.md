🇵🇱 [Wersja polska](README.pl.md)

# Deal Ticket demo

A small learning demo of an order entry screen ("deal ticket") for a **fictional** trading platform. Prices are made up and no real money or trading is involved: orders are only saved to a JSON file.

The goal is to show the four parts of a web application side by side.

## Live demo

**Try it: https://deal-ticket.onrender.com**

The demo is hosted on Render's free plan, so:
- after 15 minutes without visitors the app goes to sleep, and the first visit after that takes about a minute to load,
- orders are not saved permanently: they disappear whenever the app restarts or goes to sleep.

## The four parts

| Part | Where | What it does |
|---|---|---|
| ① Frontend | `frontend/index.html`, `styles.css`, `app.js` | The screen in the browser: form, Buy/Sell toggle, bottom drawer with the Trade default suggestion |
| ② API | `backend/server.js` | The "contract" between frontend and backend: three endpoints (see below) |
| ③ Backend | `backend/tradeDefault.js`, `backend/db.js` | Logic on the server: calculates the suggestion, validates and saves orders |
| ④ Database | `data/*.json` | Instruments, 16 fictional past trades, and saved orders |

### API endpoints

| Method | Address | Returns |
|---|---|---|
| GET | `/api/instruments` | Instruments with fake live bid/ask prices |
| GET | `/api/trade-default/:symbol` | Suggestion calculated from past trades (404 if there is no history, e.g. USD/JPY) |
| POST | `/api/orders` | Validates the order and appends it to `data/orders.json` |

### How Trade default is calculated

For the selected instrument, the backend looks at past trades and takes:
- **direction:** the most frequent one (mode),
- **size:** the median (so a single unusually large trade doesn't skew it),
- **stop loss and take profit distance in pips:** the median, converted into prices from the current price.

## Data flow: from choosing an instrument to applying the suggestion

1. On page load `app.js` calls `GET /api/instruments` → `server.js` → `db.js` reads `instruments.json` → the dropdown is filled.
2. You choose an instrument → `app.js` calls `GET /api/trade-default/XAUUSD`.
3. `server.js` → `db.js` reads `trades.json` → `tradeDefault.js` calculates the suggestion → JSON goes back to the browser.
4. `app.js` puts the suggestion in the drawer and slides it open.
5. You click **Apply to ticket** → `app.js` fills in the form. This step happens only in the browser, with no new request.
6. **Place order** → `POST /api/orders` → validation → `db.js` appends to `orders.json`.

## Run it

Requires [Node.js](https://nodejs.org).

```sh
cd projects/deal-ticket
npm install   # downloads Express into node_modules/
npm start     # starts the server
```

Then open http://localhost:3000.

To reset saved orders, replace the contents of `data/orders.json` with `[]`.

## Test the system states

The screen explains every wait and every failure (PRD section 4B). Some of these states only happen on the hosted demo, so the server has two test-only switches. They're off unless you set them when starting the server:

| What you want to see | Start the server with | Then |
|---|---|---|
| "Starting the demo server" message | `DEMO_SLOW_START_MS=10000 npm start` | Open the page: the message appears after 3 s and disappears after 10 s |
| Loading error after 90 s | `DEMO_SLOW_START_MS=100000 npm start` | Wait 90 s for the error, then click **Try again** |
| Order error from the server (5xx) | `DEMO_FAIL_ORDERS=1 npm start` | Place an order |

The slow start counts from the first API request, like a sleeping host waking up when someone visits. Restart the server to see it again.

Two more states need Chrome DevTools → **Network** tab, throttling menu (normally "No throttling"):
- **"Sending…"**: choose "Slow 3G", then place an order.
- **No connection**: choose "Offline", then place an order. After about 6 seconds, "Prices paused, reconnecting…" appears under the prices.
