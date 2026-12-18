import { Router } from 'express';
import { z } from 'zod';
import { PINNED, convertAmount, currencyName, getUsdRates, ratesForBase } from '../services/currency.js';

const r = Router();
const code = z.string().length(3).transform((s) => s.toUpperCase());

async function load(res, next) {
  try { return await getUsdRates(); }
  catch (e) { res.status(503).json({ error: 'Exchange rates are temporarily unavailable. Please try again later.' }); return null; }
}

r.get('/currency/currencies', async (_req, res, next) => {
  const d = await load(res, next); if (!d) return;
  const all = Object.keys(d.rates).sort().map((c) => ({ code: c, name: currencyName(c), pinned: PINNED.includes(c) }));
  const pinned = PINNED.map((c) => all.find((x) => x.code === c)).filter(Boolean);
  res.json({ pinned, currencies: all, updatedAt: d.updatedAt });
});

r.get('/currency/rates', async (req, res, next) => {
  const p = code.safeParse(req.query.base || 'USD');
  if (!p.success) return res.status(400).json({ error: 'Invalid base currency' });
  const d = await load(res, next); if (!d) return;
  try {
    res.set('Cache-Control', 'public, max-age=300');
    res.json({ base: p.data, rates: ratesForBase(d.rates, p.data), updatedAt: d.updatedAt, stale: d.stale, source: d.source });
  } catch { res.status(400).json({ error: 'Unsupported currency' }); }
});

r.get('/currency/convert', async (req, res, next) => {
  const p = z.object({ from: code, to: code, amount: z.coerce.number().finite().min(0).max(1e15) }).safeParse(req.query);
  if (!p.success) return res.status(400).json({ error: 'Provide valid from, to and amount' });
  const d = await load(res, next); if (!d) return;
  try {
    const { rate, result } = convertAmount(d.rates, p.data.from, p.data.to, p.data.amount);
    res.set('Cache-Control', 'public, max-age=300');
    res.json({ ...p.data, rate, result, updatedAt: d.updatedAt, stale: d.stale });
  } catch { res.status(400).json({ error: 'Unsupported currency' }); }
});

export default r;
