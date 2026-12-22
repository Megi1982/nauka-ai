🇵🇱 [Wersja polska](PRD.pl.md)

# PRD: Deal Ticket v2

| | |
|---|---|
| **Status** | Approved |
| **Owner** | Design lead |
| **Last updated** | 2026-12-22 |
| **Based on** | UX audit of Deal Ticket v1 ([live demo](https://deal-ticket.onrender.com)) |

> **Demo disclaimer.** Deal Ticket is a learning demo of a **fictional** trading platform. Prices, contract sizes and account values are made up. Leverage limits follow ESMA rules for retail clients only so the demo behaves realistically. Nothing here is real trading or financial advice.

---

## 1. Problem

Deal Ticket v1 lets a user place an order, but it leaves out information the user needs before committing money, and it says nothing while the system is busy or fails.

1. **No view of risk before sending.** The user sets a stop loss but never sees what it means in money, or how much margin the order ties up. The first number they see in a currency is after the order has gone through.
2. **Silent waiting and vague errors.** After 15 minutes without visitors the hosted demo goes to sleep, and the first load takes about a minute with no explanation. The submit button is disabled while an order is sent, but nothing says why. Network errors are not handled at all.
3. **Hidden slippage.** The screen refreshes prices every 2 seconds, while the server fills the order at its own current price. The fill can differ from what the user saw, and the confirmation does not show it.
4. **Colour is the only cue for Buy vs Sell.** That fails [WCAG 2.2 SC 1.4.1 Use of Color](https://www.w3.org/WAI/WCAG22/Understanding/use-of-color.html) and is risky for users with colour vision deficiency, especially on a screen where picking the wrong side costs money.

## 2. User

**Primary: retail trader on mobile.** A retail client in the ESMA sense: trades their own money in small sizes, often on a phone, between other tasks. They know what a stop loss is but don't calculate margin in their head. Their main fear is a costly mistake: wrong direction, wrong size, or a price they didn't expect.

**Secondary: someone reviewing the demo.** A hiring manager or design peer opening the portfolio link. They judge whether the product thinking holds up: honest states, clear risk information, accessible controls. For them, the wake-up state is the first impression.

## 3. Goals and metrics

| Goal | Metric | Target | How we measure it in the demo |
|---|---|---|---|
| The user knows the risk before committing | Share of orders sent through the summary step | 100% | Code path: `POST /api/orders` is only called from the Confirm button |
| Risk numbers are correct | Potential loss and margin match the reference calculation | 100% of test cases | Unit tests with the examples in section 6 |
| No unexplained waiting | Every loading and error state has a message and an action | 3 of 3 states | Acceptance criteria B1–B3 pass |
| Slippage is visible | Orders whose confirmation shows the fill price and the difference | 100% | Saved orders include `requestedPrice` and `fillPrice` |
| Slippage stays within what the user accepted | Orders filled outside the tolerance without a requote | 0 | Server test: a move beyond the tolerance always returns a requote |
| Buy/Sell is readable without colour | Non-colour cue plus accessible name on both buttons | Passes WCAG 1.4.1, and 1.4.3 contrast ≥ 4.5:1 | Manual check in greyscale and with VoiceOver |

## 4. Scope of v2

### A. Order summary before sending

Clicking the order button no longer sends the order. It opens a **summary** with:
- instrument, direction, size, entry price (current bid or ask), stop loss, take profit,
- **potential loss at stop loss** and **potential profit at take profit**, next to each other, in account currency,
- **required margin**, in account currency, with the leverage used (e.g. "30:1"),
- slippage tolerance (see C),
- a **Confirm** button, which sends the order, and a **Back** button, which returns to the form with every value kept.

**Calculation rules (demo values)**

| Item | Rule |
|---|---|
| Account currency | USD (fictional account) |
| Contract size | FX: 1 lot = 100,000 units of the base currency. Gold: 1 lot = 100 oz |
| Leverage (ESMA retail limits) | Major FX pairs (EUR/USD, GBP/USD, USD/JPY): 30:1. Gold: 20:1 |
| Required margin | `size × contractSize × entryPrice ÷ leverage`, converted to USD |
| Potential loss at SL | `size × contractSize × |entryPrice − stopLoss|`, converted to USD |
| Potential profit at TP | `size × contractSize × |takeProfit − entryPrice|`, converted to USD |
| Conversion to USD | Pairs quoted in USD (EUR/USD, GBP/USD, gold): none. USD/JPY: margin is already in USD (the base currency). The loss and the profit are in JPY: the loss is divided by the stop loss price, the profit by the take profit price |
| No stop loss | The summary shows "No stop loss: potential loss is not limited" instead of a number |
| No take profit | The summary shows "No take profit set" instead of a number |

Leverage and contract size are stored per instrument in `data/instruments.json`, so the frontend and the backend use the same values.

### B. System states

Each state says **what is happening** and **what the user can do**.

| State | When | Message (draft copy) | Action |
|---|---|---|---|
| **Waking up the server** | The first API call takes longer than 3 s | "Starting the demo server. This can take up to a minute after a quiet period." Progress indicator. | None needed. After 90 s it becomes the error state |
| **Sending the order** | Between Confirm and the response | Button label "Sending…", form locked | None. The user can't send twice |
| **Error** | Network failure, timeout, or server error (5xx) | Plain description, e.g. "We couldn't reach the server. Your order was not placed." | **Try again**, which keeps the entered values |

Validation errors (400) keep working as in v1: the message is shown above the order button. *(Clarified during implementation: the server returns plain messages without a field name, so showing them next to the field needs an API change. Moved to backlog item B3.)*

*Until the summary exists (PR 4), these states apply to the "Place order" button: it shows "Sending…", and **Try again** checks the order again with the values in the form and the current prices, then sends it. PR 4 moves both to Confirm and the summary.*

### C. Slippage

- **Before sending:** the summary says that the fill price can differ from the price shown, and gives the **slippage tolerance**.
- **Tolerance:** default 2 pips for FX and 20 pips (2.00 USD) for gold. The user can change it in the summary, between 0 and 10 pips for FX and 0 and 100 for gold.
- **Requote:** if the server price has moved against the user by more than the tolerance, the order is **not** filled. The user sees the new price and an updated potential loss and margin, and chooses **Accept new price** or **Cancel**. A move in the user's favour is always filled at the better price.
- **At most one requote:** after the user accepts the new price, the order is filled if the price is still within the tolerance of that new price. If it isn't, the order is not placed, there is no second requote, and the user sees "The price is moving too fast, so we can't place your order right now. Your order was not placed."
- **Confirmation:** shows the fill price, the price the user saw, and the difference in pips and in USD (e.g. "Filled at 1.08506, 0.6 pips worse than 1.08500 (−6.00 USD)").

API change: `POST /api/orders` accepts `requestedPrice`, `slippageTolerancePips` and `requoteAccepted`. When the price is outside the tolerance it answers `409 Conflict` with the new price. When `requoteAccepted` is `true` and the price is outside the tolerance again, it answers `409 Conflict` with `reason: "price_moving_too_fast"` and no new price. Accepted orders store `requestedPrice` and `fillPrice`.

### D. Buy/Sell arrows

- Buy shows **▲** and Sell shows **▼** next to the label, in addition to the colour.
- The arrows are decorative for screen readers (`aria-hidden="true"`). The button text ("Buy" / "Sell") stays the accessible name.
- The selected side is announced as a radio button state: the buttons are a `role="radiogroup"` of `role="radio"` buttons with `aria-checked`, because Buy and Sell exclude each other. *(Changed during implementation from `aria-pressed`, which is meant for independent toggle buttons.)*
- Text and arrows meet a contrast of at least 4.5:1 in both states, selected and not selected. To meet it, filled Sell buttons use a darker red, `--sell-fill: #c9363b`: white text on it is 5.15:1 (it was 3.91:1).

## 5. Out of scope

- Bottom navigation and new screens (Positions, History).
- Risk slider.
- A real account: balance, free margin and account currency choice. The account is fictional and always in USD.
- Saving orders permanently. The hosted demo still loses them when it restarts.
- Margin close-out, negative balance protection, and the other ESMA rules that apply to open positions rather than order entry.

## 6. User stories and acceptance criteria

Criteria use the **Given / When / Then** format so each one can be turned into an automated or manual test. Unless stated otherwise, the prices are fixed for the test.

### A. Order summary

**A1. As a trader, I want to see my potential loss before I send an order, so I know what is at stake.**
- **Given** EUR/USD with ask 1.08500, Buy, 1 lot, stop loss 1.08300, **when** I open the summary, **then** the potential loss is **200.00 USD**.
- **Given** USD/JPY with ask 151.520, Buy, 1 lot, stop loss 151.020, **when** I open the summary, **then** the potential loss is **331.08 USD** (50,000 JPY ÷ 151.020).
- **Given** Gold with ask 2330.40, Buy, 1 lot, stop loss 2320.40, **when** I open the summary, **then** the potential loss is **1,000.00 USD**.
- **Given** no stop loss, **when** I open the summary, **then** I see "No stop loss: potential loss is not limited" and no number.

**A2. As a trader, I want to see the required margin, so I know how much of my account the order ties up.**
- **Given** EUR/USD, Buy, 1 lot at 1.08500, **when** I open the summary, **then** the margin is **3,616.67 USD** and the leverage shown is **30:1**.
- **Given** USD/JPY, 1 lot, **when** I open the summary, **then** the margin is **3,333.33 USD** (100,000 USD ÷ 30).
- **Given** Gold, Buy, 1 lot at 2330.40, **when** I open the summary, **then** the margin is **11,652.00 USD** and the leverage shown is **20:1**.

**A3. As a trader, I want to confirm the order on purpose, so I don't send it by accident.**
- **Given** a valid form, **when** I click the order button, **then** the summary opens and **no** request is sent to `POST /api/orders`.
- **Given** the summary is open, **when** I click **Confirm**, **then** exactly one order request is sent.
- **Given** the summary is open, **when** I click **Back**, **then** the form shows the same values I entered.
- **Given** the summary, **then** every money value is marked as demo ("Demo values").

**A4. As a trader, I want to see my potential profit at take profit next to my potential loss, so I can weigh the reward against the risk.**
- **Given** EUR/USD with ask 1.08500, Buy, 1 lot, take profit 1.08900, **when** I open the summary, **then** the potential profit is **400.00 USD**.
- **Given** EUR/USD with bid 1.08490, Sell, 1 lot, take profit 1.08090, **when** I open the summary, **then** the potential profit is **400.00 USD**.
- **Given** USD/JPY with ask 151.520, Buy, 1 lot, take profit 152.520, **when** I open the summary, **then** the potential profit is **655.65 USD** (100,000 JPY ÷ 152.520).
- **Given** Gold with ask 2330.40, Buy, 1 lot, take profit 2350.40, **when** I open the summary, **then** the potential profit is **2,000.00 USD**.
- **Given** both a stop loss and a take profit, **when** I open the summary, **then** the potential loss and the potential profit are shown next to each other, in the same currency and format.
- **Given** no take profit, **when** I open the summary, **then** I see "No take profit set" and no number.

### B. States

**B1. As a visitor, I want to know why the app is slow to load, so I don't think it's broken.**
- **Given** the instruments request has not answered after 3 s, **then** I see the wake-up message and a progress indicator.
- **Given** the wake-up message is showing, **when** the instruments arrive, **then** the message disappears and the form can be used.
- **Given** no answer after 90 s, **then** the error state from B3 is shown.

**B2. As a trader, I want to see that my order is being sent, so I don't send it twice.**
- **Given** I clicked Confirm, **while** waiting for the response, **then** the button says "Sending…", it is disabled, and the form cannot be changed.
- **Given** the response has arrived, **then** the form is unlocked.

**B3. As a trader, I want to know what went wrong and what to do, so I'm not left guessing whether my order went through.**
- **Given** the order request fails because of the network or a 5xx error, **then** I see a message saying the order **was not placed**, and a **Try again** button.
- **Given** I click **Try again**, **then** the summary opens again with my values and current prices.
- **Given** a 400 validation error, **then** the message is shown as in v1, above the order button. *(Field-level messages: backlog item B3.)*

### C. Slippage

**C1. As a trader, I want to know about slippage before sending, so the fill price doesn't surprise me.**
- **Given** the summary is open, **then** it shows the slippage tolerance (default 2 pips for FX, 20 pips for Gold) and one sentence explaining slippage.
- **Given** I change the tolerance to a value outside the allowed range, **then** Confirm is disabled and a message gives the range.

**C2. As a trader, I want a requote when the price moved too much, so I'm never filled worse than I accepted.**
- **Given** Buy EUR/USD at a requested price of 1.08500 with a tolerance of 2 pips, **when** the server ask is 1.08530, **then** the API answers 409 with the new price and **no** order is saved.
- **Given** the same order, **when** the server ask is 1.08515, **then** the order is filled at 1.08515.
- **Given** a Buy, **when** the server ask is lower than the requested price, **then** the order is filled at the lower price, whatever the tolerance.
- **Given** a requote, **then** I see the new price, an updated potential loss and margin, and the buttons **Accept new price** and **Cancel**. **Cancel** sends nothing.

**C3. As a trader, I want to see the actual fill price, so I know what really happened.**
- **Given** an order filled at 1.08506 after I saw 1.08500 (Buy, 1 lot EUR/USD), **then** the confirmation says "Filled at 1.08506, 0.6 pips worse than 1.08500 (−6.00 USD)".
- **Given** the fill equals the requested price, **then** the confirmation says "Filled at the requested price".
- **Given** an accepted order, **then** `data/orders.json` stores both `requestedPrice` and `fillPrice`.

**C4. As a trader, I want at most one requote, so I'm not stuck in a loop of new prices.**
- **Given** Buy EUR/USD, a tolerance of 2 pips and a requote to 1.08530 that I accepted, **when** the server ask is 1.08545, **then** the order is filled at 1.08545.
- **Given** the same accepted requote, **when** the server ask is 1.08560, **then** the API answers 409 with `reason: "price_moving_too_fast"`, **no** order is saved and **no** new price is offered.
- **Given** that answer, **then** I see "The price is moving too fast, so we can't place your order right now. Your order was not placed." and there is no **Accept new price** button.
- **Given** that message, **when** I close it, **then** the ticket keeps the values I entered.

### D. Accessibility

**D1. As a trader with colour vision deficiency, I want to tell Buy and Sell apart without colour, so I don't pick the wrong side.**
- **Given** the screen in greyscale, **then** Buy shows ▲ and Sell shows ▼, and the two are distinguishable.
- **Given** a screen reader, **when** focus is on a side button, **then** it reads "Buy" or "Sell" plus its selected (checked) state, and does not read the arrow symbol.
- **Given** both states (selected and not selected), **then** text and arrow contrast is at least 4.5:1.

## 7. Risks

| Risk | Impact | Mitigation |
|---|---|---|
| Fictional values are taken as real | Reviewers or users misread the demo as a real product or as advice | "Demo values" label in the summary, disclaimer in the README and this PRD |
| Extra steps slow down order entry | Confirm, plus a possible requote, add friction for experienced traders | Keep the summary to one screen, make Confirm the primary action, measure the steps in usability tests. A "skip summary" setting is a v3 candidate |
| Frontend and backend calculations drift apart | The summary shows a different loss or margin than the server uses | One calculation module with unit tests, leverage and contract size stored in one place (`instruments.json`) |
| API contract change for slippage | Old frontend and new backend (or the reverse) break each other | Ship the backend change and the frontend change in one PR, and let missing tolerance fall back to the default |
| Wake-up state is hard to test | The state only happens on Render after the app goes to sleep | Simulate a slow response locally with an artificial delay. Check it once on Render before merging |
| Simplified ESMA rules | Real platforms apply more rules (close-out, negative balance protection) | Listed as out of scope. Leverage limits are the only ESMA rule the demo follows |

## 8. Decisions

Decided in the PRD review on 2026-12-14.

- **At most one requote.** After the user accepts the new price, the order is filled if the price is within the tolerance. If not, the user sees that the price is moving too fast and the order can't be placed right now. There is no second requote. See section 4C and story C4.
- **The summary shows potential profit at TP and potential loss at SL.** Both are shown next to each other, so the user can compare reward and risk. See section 4A and story A4.

## 9. Delivery plan

Pull requests in order of risk, starting with the safest:

| # | Pull request | What changes | Why in this order |
|---|---|---|---|
| 0 | `docs/prd-deal-ticket-v2` | This PRD | Docs only |
| 1 | Buy/Sell arrows (D) | HTML, CSS, aria attributes, contrast of the filled Sell button | Visual only, easy to revert |
| 2 | System states (B) | `app.js`, HTML and styles, plus test-only switches in `server.js` | No API change |
| 3 | Risk, reward and margin calculation (A, logic) | New backend module with tests, leverage and contract size in `instruments.json` | Logic and tests first, no UI yet |
| 4 | Order summary and Confirm (A, UI) | Summary screen built on PR 3 | Changes the order flow |
| 5 | Slippage and requote (C) | `POST /api/orders` contract (tolerance, 409 with the new price, at most one requote), requote screen, fill price in the confirmation | Highest risk: changes the API and fill logic |

## 10. Backlog

Items found during v2 work that are outside the v2 scope. Each one gets a GitHub issue.

### B1. Arrow keys in the Buy/Sell radio group

*Found while building PR 1. Priority: low. Size: small (`app.js` only).*

Buy and Sell are a radio group, so screen readers announce them as radio buttons. Users then expect the arrow keys to work, as the [WAI-ARIA radio group pattern](https://www.w3.org/WAI/ARIA/apg/patterns/radio/) describes. Today only Tab moves between the two buttons. The ticket is still usable from the keyboard (WCAG 2.1.1 is met), but the control doesn't behave the way its role promises.

**As a keyboard or screen reader user, I want to switch between Buy and Sell with the arrow keys, so the direction control behaves like every other radio group.**
- **Given** focus on Sell, **when** I press → or ↓, **then** focus moves to Buy and Buy becomes selected.
- **Given** focus on Buy, **when** I press ← or ↑, **then** focus moves to Sell and Sell becomes selected.
- **Given** focus on Buy, **when** I press → or ↓, **then** focus wraps to Sell and Sell becomes selected (and the same the other way round).
- **Given** focus on a button that isn't selected, **when** I press Space, **then** it becomes selected.
- **Given** no side is selected, **when** I Tab into the group, **then** focus lands on Sell, the first button. **Given** a side is selected, **then** focus lands on the selected button.
- **Given** focus in the group, **when** I press Tab, **then** focus leaves the group: only one of the two buttons is in the Tab order (roving tabindex).
- **Given** a side selected with the keyboard, **then** the order button updates exactly as after a click.

**Risk:** an arrow key changes the trade direction, which matters more than in an ordinary form. The order summary with Confirm (section 4A) is the safety net before anything is sent.

### B2. Never place the same order twice after a lost reply (idempotency)

*Found while building PR 2. Priority: medium. Size: medium (`server.js`, `db.js`, `app.js`, API change).*

The frontend never stops waiting for an order reply by itself, so in a normal failure "Your order was not placed" is true. One gap remains: the connection can drop **after** the server saved the order but **before** the reply reached the browser. The user then sees "not placed", clicks **Try again**, and the order is saved twice. The usual fix is an idempotency key: the browser gives each order attempt a unique id, and the server saves an id only once.

**As a trader, I want Try again to be safe, so a lost connection can never leave me with two positions instead of one.**
- **Given** an order form, **when** I click the order button (Confirm, after PR 4), **then** the request carries a new `idempotencyKey`.
- **Given** a failed request, **when** I click **Try again**, **then** the request carries the **same** key.
- **Given** the server already saved an order with that key, **when** the same key arrives again, **then** it saves nothing new and answers with the saved order.
- **Given** I change any value in the form after the error, **then** the next attempt gets a new key, because it's a different order.
- **Given** a request without a key (old frontend), **then** the server behaves as today.

**Risk:** this changes the `POST /api/orders` contract, so frontend and backend change in one PR, like the slippage work (section 7). It fits well together with PR 5.

### B3. Validation messages next to the field

*Found while building PR 2. Priority: low. Size: small to medium (`server.js`, `app.js`, styles, API change).*

Today a validation error (from the browser check or a 400 from the server) is shown above the order button, as in v1. On a phone, the field it concerns may be far from the message. The server returns plain text such as "Stop loss must be below the entry price", with no field name, so the frontend can't tell which field to mark.

**As a trader, I want an error shown next to the field that caused it, so I can fix it without searching.**
- **Given** a stop loss on the wrong side of the price, **when** I place the order, **then** the message is shown under the Stop loss field, and the field is marked as invalid (`aria-invalid="true"`, linked to the message with `aria-describedby`).
- **Given** a 400 response, **then** each error names its field (e.g. `{ "field": "stopLoss", "message": "..." }`) and is shown under that field.
- **Given** several errors, **then** focus moves to the first invalid field.
- **Given** I correct the field, **then** its message disappears.
- **Given** an error that belongs to no field (e.g. unknown instrument), **then** it is shown above the order button, as today.

**Risk:** changing the shape of 400 responses breaks an older frontend that expects `errors` as a list of strings. Keep `errors` and add a new `fieldErrors` list next to it.
