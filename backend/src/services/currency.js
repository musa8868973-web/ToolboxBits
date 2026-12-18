import { config } from '../config.js';

// NOTE: frankfurter.app (ECB) mein PKR nahi hota, isliye open.er-api.com primary hai.
const TIMEOUT = 8000;
export const PINNED = ['PKR', 'USD', 'EUR', 'GBP', 'AED', 'SAR', 'INR'];

async function fromErApi() {
  const res = await fetch('https://open.er-api.com/v6/latest/USD', { signal: AbortSignal.timeout(TIMEOUT) });
  if (!res.ok) throw new Error(`er-api ${res.status}`);
  const j = await res.json();
  if (j.result !== 'success') throw new Error('er-api failed');
  return { rates: j.rates, updatedAt: new Date(j.time_last_update_unix * 1000).toISOString(), source: 'open.er-api.com' };
}

async function fromFawaz() {
  const res = await fetch('https://cdn.jsdelivr.net/npm/@fawazahmed0/currency-api@latest/v1/currencies/usd.json', { signal: AbortSignal.timeout(TIMEOUT) });
  if (!res.ok) throw new Error(`fawaz ${res.status}`);
  const j = await res.json();
  const rates = Object.fromEntries(Object.entries(j.usd).map(([k, v]) => [k.toUpperCase(), v]));
  return { rates, updatedAt: new Date(j.date).toISOString(), source: 'currency-api' };
}

let cache = { data: null, fetchedAt: 0 };

/** Hamesha USD-base rates return karta hai. 1 ghante cache, fail ho to stale cache. */
export async function getUsdRates() {
  if (cache.data && Date.now() - cache.fetchedAt < config.currencyTtlMs) {
    return { ...cache.data, stale: false };
  }
  let lastErr;
  for (const provider of [fromErApi, fromFawaz]) {
    try {
      const data = await provider();
      cache = { data, fetchedAt: Date.now() };
      return { ...data, stale: false };
    } catch (e) { lastErr = e; }
  }
  if (cache.data) return { ...cache.data, stale: true };
  throw lastErr || new Error('No currency provider available');
}

export function convertAmount(usdRates, from, to, amount) {
  const f = usdRates[from], t = usdRates[to];
  if (!f || !t) throw new Error('Unsupported currency');
  const rate = t / f;
  return { rate, result: amount * rate };
}

export function ratesForBase(usdRates, base) {
  const b = usdRates[base];
  if (!b) throw new Error('Unsupported currency');
  return Object.fromEntries(Object.entries(usdRates).map(([k, v]) => [k, v / b]));
}

let names;
export function currencyName(code) {
  names ??= new Intl.DisplayNames(['en'], { type: 'currency' });
  try { return names.of(code) || code; } catch { return code; }
}
