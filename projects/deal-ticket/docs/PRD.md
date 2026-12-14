🇵🇱 [Wersja polska](PRD.pl.md)

# PRD: Deal Ticket v2

| | |
|---|---|
| **Status** | Draft for review |
| **Owner** | Design lead |
| **Last updated** | 2026-12-14 |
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
- **potential loss at stop loss**, in account currency,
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
| Conversion to USD | Pairs quoted in USD (EUR/USD, GBP/USD, gold): none. USD/JPY: margin is already in USD (the base currency). The loss is in JPY and is divided by the stop loss price |
| No stop loss | The summary shows "No stop loss: potential loss is not limited" instead of a number |

Leverage and contract size are stored per instrument in `data/instruments.json`, so the frontend and the backend use the same values.

### B. System states

Each state says **what is happening** and **what the user can do**.

| State | When | Message (draft copy) | Action |
|---|---|---|---|
| **Waking up the server** | The first API call takes longer than 3 s | "Starting the demo server. This can take up to a minute after a quiet period." Progress indicator. | None needed. After 90 s it becomes the error state |
| **Sending the order** | Between Confirm and the response | Button label "Sending…", form locked | None. The user can't send twice |
| **Error** | Network failure, timeout, or server error (5xx) | Plain description, e.g. "We couldn't reach the server. Your order was not placed." | **Try again**, which keeps the entered values |

Validation errors (400) keep working as in v1 and are shown next to the field they concern.

### C. Slippage

- **Before sending:** the summary says that the fill price can differ from the price shown, and gives the **slippage tolerance**.
- **Tolerance:** default 2 pips for FX and 20 pips (2.00 USD) for gold. The user can change it in the summary, between 0 and 10 pips for FX and 0 and 100 for gold.
- **Requote:** if the server price has moved against the user by more than the tolerance, the order is **not** filled. The user sees the new price and an updated potential loss and margin, and chooses **Accept new price** or **Cancel**. A move in the user's favour is always filled at the better price.
- **Confirmation:** shows the fill price, the price the user saw, and the difference in pips and in USD (e.g. "Filled at 1.08506, 0.6 pips worse than 1.08500 (−6.00 USD)").

API change: `POST /api/orders` accepts `requestedPrice` and `slippageTolerancePips`. When the price is outside the tolerance it answers `409 Conflict` with the new price. Accepted orders store `requestedPrice` and `fillPrice`.

### D. Buy/Sell arrows

- Buy shows **▲** and Sell shows **▼** next to the label, in addition to the colour.
- The arrows are decorative for screen readers (`aria-hidden="true"`). The button text ("Buy" / "Sell") stays the accessible name, and the selected side is announced with `aria-pressed`.
- Text and arrows meet a contrast of at least 4.5:1 in both states, selected and not selected.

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
- **Given** a 400 validation error, **then** the message is shown next to the field it concerns.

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

### D. Accessibility

**D1. As a trader with colour vision deficiency, I want to tell Buy and Sell apart without colour, so I don't pick the wrong side.**
- **Given** the screen in greyscale, **then** Buy shows ▲ and Sell shows ▼, and the two are distinguishable.
- **Given** a screen reader, **when** focus is on a side button, **then** it reads "Buy" or "Sell" plus its pressed state, and does not read the arrow symbol.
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

## 8. Open questions

- Is a requote after the user accepts the new price final, or can a second requote happen? Proposal: at most one requote, then a fill at the market price within the tolerance or an error.
- Should the summary show reward at take profit next to the potential loss? Proposal: yes, as secondary information, if it fits on one screen.

## 9. Delivery plan

Pull requests in order of risk, starting with the safest:

| # | Pull request | What changes | Why in this order |
|---|---|---|---|
| 0 | `docs/prd-deal-ticket-v2` | This PRD | Docs only |
| 1 | Buy/Sell arrows (D) | HTML, CSS, aria attributes | Visual only, easy to revert |
| 2 | System states (B) | `app.js` and styles | No API change |
| 3 | Risk and margin calculation (A, logic) | New backend module with tests, leverage and contract size in `instruments.json` | Logic and tests first, no UI yet |
| 4 | Order summary and Confirm (A, UI) | Summary screen built on PR 3 | Changes the order flow |
| 5 | Slippage and requote (C) | `POST /api/orders` contract (tolerance, 409 with the new price), requote screen, fill price in the confirmation | Highest risk: changes the API and fill logic |
