// ① FRONTEND: behaviour of the screen.
// Talks to the ② API with fetch() and updates the page. It never touches the data files directly.

// Timings for the system states (PRD section 4B).
const LOAD_SLOW_MS = 3000; // show "Starting the demo server" after this long
const LOAD_TIMEOUT_MS = 90000; // give up loading and show an error after this long
const PRICE_REFRESH_MS = 2000;
const PRICE_TIMEOUT_MS = 5000;
const PRICE_FAILS_BEFORE_NOTICE = 3;

const MESSAGES = {
  waking: 'Starting the demo server. This can take up to a minute after a quiet period.',
  loadFailed: "We couldn't start the demo server. Check your connection and try again.",
  orderNetwork: "We couldn't reach the server. Your order was not placed.",
  orderServer: 'Something went wrong on our side. Your order was not placed.',
  pricesPaused: 'Prices paused, reconnecting…',
};

const state = {
  instruments: [],
  side: null, // no direction until the user picks one (or applies the suggestion)
  suggestion: null,
  suggestionFailed: false,
  sending: false,
  priceFails: 0,
};

const $ = (id) => document.getElementById(id);
const els = {
  instrument: $('instrument'),
  bid: $('bid'),
  ask: $('ask'),
  quote: $('quote'),
  pricesNotice: $('prices-notice'),
  size: $('size'),
  stopLoss: $('stopLoss'),
  takeProfit: $('takeProfit'),
  submit: $('submit'),
  message: $('form-message'),
  error: $('error'),
  wake: $('wake'),
  form: $('order-form'),
  fields: $('fields'),
  drawer: $('drawer'),
  drawerHandle: $('drawer-handle'),
  suggestion: $('suggestion'),
};

function currentInstrument() {
  return state.instruments.find((i) => i.symbol === els.instrument.value);
}

// ---------- API calls ----------
// Every call goes through request(), so every failure is sorted into one of a few kinds
// and the screen can explain it: 'network' (no connection), 'timeout' (we stopped waiting)
// or 'server' (5xx, or a reply that isn't JSON, like the HTML error page a host can return).
class ApiError extends Error {
  constructor(kind, status) {
    super(`API ${kind} error${status ? ` (${status})` : ''}`);
    this.kind = kind;
    this.status = status;
  }
}

async function request(url, { method = 'GET', body, timeoutMs } = {}) {
  let res;
  try {
    res = await fetch(url, {
      method,
      headers: body ? { 'Content-Type': 'application/json' } : undefined,
      body: body ? JSON.stringify(body) : undefined,
      signal: timeoutMs ? AbortSignal.timeout(timeoutMs) : undefined,
    });
  } catch (err) {
    throw new ApiError(err.name === 'TimeoutError' ? 'timeout' : 'network');
  }
  const data = await res.json().catch(() => null);
  if (res.status >= 500 || data === null) throw new ApiError('server', res.status);
  return { ok: res.ok, status: res.status, data };
}

async function fetchInstruments(timeoutMs) {
  const { ok, status, data } = await request('/api/instruments', { timeoutMs });
  if (!ok) throw new ApiError('server', status);
  return data;
}

async function fetchTradeDefault(symbol) {
  const { ok, status, data } = await request(`/api/trade-default/${symbol}`);
  if (status === 404) return null; // no history -> empty state
  if (!ok) throw new ApiError('server', status);
  return data;
}

// No timeout here on purpose: if we stopped waiting, the server might still save the order,
// and "Your order was not placed" would be untrue. The browser reports a dropped connection itself.
async function postOrder(order) {
  return request('/api/orders', { method: 'POST', body: order });
}

// ---------- System states ----------
function showWaking() {
  els.wake.innerHTML = `
    <p>${MESSAGES.waking}</p>
    <div class="progress" aria-hidden="true"><span></span></div>
  `;
}

function hideWaking() {
  els.wake.innerHTML = '';
}

// An error always says what happened and offers one action: Try again.
// Focus moves to the button, so keyboard and screen reader users land on the way out.
// The drawer closes first: on a phone the open drawer would cover the error.
function showError(text, onRetry) {
  setDrawer(false);
  els.error.innerHTML = `
    <p><span class="error-icon" aria-hidden="true">⚠</span>${text}</p>
    <button type="button" class="retry">Try again</button>
  `;
  const retry = els.error.querySelector('.retry');
  retry.addEventListener('click', () => {
    clearError();
    onRetry();
  });
  retry.focus();
}

function clearError() {
  els.error.innerHTML = '';
}

// One switch locks every field: the <fieldset disabled> in index.html does the work.
function lockForm(locked) {
  els.fields.disabled = locked;
  els.form.setAttribute('aria-busy', String(locked));
  const apply = $('apply');
  if (apply) apply.disabled = locked;
}

function setSending(sending) {
  state.sending = sending;
  lockForm(sending);
  renderSubmit();
}

function setPricesPaused(paused) {
  els.quote.classList.toggle('is-stale', paused);
  els.pricesNotice.textContent = paused ? MESSAGES.pricesPaused : '';
}

// ---------- Rendering ----------
function renderPrices() {
  const inst = currentInstrument();
  if (!inst) return;
  els.bid.textContent = inst.bid.toFixed(inst.decimals);
  els.ask.textContent = inst.ask.toFixed(inst.decimals);
}

// The order button has four looks: no side yet, Buy, Sell, and Sending….
function renderSubmit() {
  const side = state.side;
  els.submit.className = side ? `submit ${side}` : 'submit';
  els.submit.classList.toggle('is-sending', state.sending);
  els.submit.disabled = state.sending || !side;
  if (state.sending) els.submit.textContent = 'Sending…';
  else if (!side) els.submit.textContent = 'Choose Buy or Sell';
  else els.submit.textContent = `Place ${side === 'buy' ? 'Buy' : 'Sell'} order`;
}

// side is 'buy', 'sell' or null (nothing chosen yet). With null the order button is disabled.
function setSide(side) {
  state.side = side;
  document.querySelectorAll('.side').forEach((btn) => {
    const active = btn.dataset.side === side;
    btn.classList.toggle('is-active', active);
    btn.setAttribute('aria-checked', String(active));
  });
  renderSubmit();
}

function setDrawer(open) {
  els.drawer.classList.toggle('is-open', open);
  els.drawerHandle.setAttribute('aria-expanded', String(open));
}

function renderSuggestion() {
  const s = state.suggestion;
  if (state.suggestionFailed) {
    els.suggestion.innerHTML =
      '<p class="empty">We couldn\'t load the suggestion. Choose the instrument again to retry.</p>';
    return;
  }
  if (!s) {
    els.suggestion.innerHTML =
      '<p class="empty">No trade history for this instrument yet, so there is no suggestion.</p>';
    return;
  }
  const inst = currentInstrument();
  els.suggestion.innerHTML = `
    <div class="suggestion-grid">
      <div class="suggestion-item"><span>Direction</span><strong class="${s.side}">${s.side.toUpperCase()}</strong></div>
      <div class="suggestion-item"><span>Size</span><strong>${s.size} lots</strong></div>
      <div class="suggestion-item"><span>Stop loss (${s.stopLossPips} pips)</span><strong>${s.stopLoss.toFixed(inst.decimals)}</strong></div>
      <div class="suggestion-item"><span>Take profit (${s.takeProfitPips} pips)</span><strong>${s.takeProfit.toFixed(inst.decimals)}</strong></div>
    </div>
    <p class="based-on">Based on your last ${s.basedOn} ${inst.name} trades.</p>
    <button type="button" class="apply" id="apply">Apply to ticket</button>
  `;
  $('apply').addEventListener('click', applySuggestion);
}

function showMessage(text, type) {
  els.message.textContent = text;
  els.message.className = `message ${type || ''}`;
}

// Values typed or applied for one instrument make no sense for another (e.g. Gold SL 2313 vs GBP/USD ~1.27).
// Clear them, including the direction: a Buy chosen for Gold must not silently carry over to GBP/USD.
// The new suggestion waits in the drawer until the user clicks "Apply to ticket".
function clearTicketFields() {
  els.size.value = '';
  els.stopLoss.value = '';
  els.takeProfit.value = '';
  setSide(null);
}

// ---------- Actions ----------
async function onInstrumentChange() {
  renderPrices();
  clearTicketFields();
  showMessage('');
  clearError();
  try {
    state.suggestion = await fetchTradeDefault(els.instrument.value);
    state.suggestionFailed = false;
  } catch {
    state.suggestion = null;
    state.suggestionFailed = true;
  }
  renderSuggestion();
  setDrawer(true);
}

// Clicking "Apply" happens fully in the browser: no new request to the server.
function applySuggestion() {
  const s = state.suggestion;
  setSide(s.side);
  els.size.value = s.size;
  els.stopLoss.value = s.stopLoss;
  els.takeProfit.value = s.takeProfit;

  for (const field of [els.size, els.stopLoss, els.takeProfit]) {
    field.classList.add('just-filled');
    setTimeout(() => field.classList.remove('just-filled'), 900);
  }
  setDrawer(false);
  showMessage('Trade default applied. Review and place your order.');
}

// Quick check in the browser for fast feedback. The server checks again (never trust the client).
function validate(order, inst) {
  const entry = order.side === 'buy' ? inst.ask : inst.bid;
  const isBuy = order.side === 'buy';
  if (!(order.size > 0)) return 'Size must be greater than 0.';
  if (order.stopLoss != null && (isBuy ? order.stopLoss >= entry : order.stopLoss <= entry)) {
    return `Stop loss must be ${isBuy ? 'below' : 'above'} ${entry.toFixed(inst.decimals)}.`;
  }
  if (order.takeProfit != null && (isBuy ? order.takeProfit <= entry : order.takeProfit >= entry)) {
    return `Take profit must be ${isBuy ? 'above' : 'below'} ${entry.toFixed(inst.decimals)}.`;
  }
  return null;
}

// Reads the form every time, so "Try again" uses the values still in the fields
// and is checked against the current prices.
async function placeOrder() {
  if (state.sending) return; // never send the same order twice
  clearError();
  if (!state.side) return showMessage('Choose Buy or Sell first.', 'error');
  const inst = currentInstrument();
  const toNumber = (input) => (input.value === '' ? null : Number(input.value));
  const order = {
    symbol: inst.symbol,
    side: state.side,
    size: Number(els.size.value),
    stopLoss: toNumber(els.stopLoss),
    takeProfit: toNumber(els.takeProfit),
  };

  const error = validate(order, inst);
  if (error) return showMessage(error, 'error');

  showMessage('');
  setSending(true);
  try {
    const { ok, data } = await postOrder(order);
    if (ok) {
      showMessage(`Order ${data.id} accepted at ${data.entryPrice}. (Saved to orders.json, not a real trade.)`, 'success');
    } else if (Array.isArray(data.errors)) {
      showMessage(data.errors.join(' '), 'error'); // 400 validation, as in v1
    } else {
      throw new ApiError('server', 0);
    }
  } catch (err) {
    setSending(false); // unlock first, so the Try again button can take focus
    showError(err.kind === 'network' ? MESSAGES.orderNetwork : MESSAGES.orderServer, placeOrder);
    return;
  }
  setSending(false);
}

// Prices refresh every 2 seconds. The next refresh starts only after the last one finished,
// so a slow network never piles up requests. After a few failures in a row we say so,
// instead of quietly showing old prices.
async function refreshPrices() {
  try {
    state.instruments = await fetchInstruments(PRICE_TIMEOUT_MS);
    state.priceFails = 0;
    setPricesPaused(false);
    renderPrices();
  } catch {
    state.priceFails += 1;
    if (state.priceFails >= PRICE_FAILS_BEFORE_NOTICE) setPricesPaused(true);
  }
  setTimeout(refreshPrices, PRICE_REFRESH_MS);
}

// ---------- Start ----------
// First load. If it takes longer than 3 s, explain that the server is waking up.
// If it fails or takes longer than 90 s, show an error with Try again.
async function load() {
  lockForm(true);
  const slowTimer = setTimeout(showWaking, LOAD_SLOW_MS);
  try {
    state.instruments = await fetchInstruments(LOAD_TIMEOUT_MS);
  } catch {
    clearTimeout(slowTimer);
    hideWaking();
    showError(MESSAGES.loadFailed, load);
    return;
  }
  clearTimeout(slowTimer);
  hideWaking();

  els.instrument.innerHTML = state.instruments
    .map((i) => `<option value="${i.symbol}">${i.name}</option>`)
    .join('');
  lockForm(false);
  await onInstrumentChange();
  setTimeout(refreshPrices, PRICE_REFRESH_MS);
}

function bindEvents() {
  els.instrument.addEventListener('change', onInstrumentChange);
  els.form.addEventListener('submit', (event) => {
    event.preventDefault();
    placeOrder();
  });
  els.drawerHandle.addEventListener('click', () => setDrawer(!els.drawer.classList.contains('is-open')));
  document.querySelectorAll('.side').forEach((btn) =>
    btn.addEventListener('click', () => setSide(btn.dataset.side))
  );
}

bindEvents();
load();
