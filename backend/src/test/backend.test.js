import test from 'node:test';
import assert from 'node:assert/strict';
import { convertAmount, ratesForBase } from '../services/currency.js';
import { tools, toolBySlug } from '../data/tools.js';
import { sitemapXml } from '../services/seo.js';

const usd = { USD: 1, PKR: 280, EUR: 0.5 };

test('convert PKR -> EUR via USD', () => {
  const { rate, result } = convertAmount(usd, 'PKR', 'EUR', 560);
  assert.equal(rate, 0.5 / 280);
  assert.equal(result, 1);
});
test('unsupported currency throws', () => assert.throws(() => convertAmount(usd, 'XXX', 'USD', 1)));
test('ratesForBase makes base = 1', () => assert.equal(ratesForBase(usd, 'PKR').PKR, 1));
test('registry integrity', () => {
  for (const t of tools) {
    assert.ok(t.faqs.length >= 4, `${t.slug} faqs`);
    assert.ok(t.related.every((s) => toolBySlug(s)), `${t.slug} related`);
  }
});
test('sitemap lists every tool', () => {
  const x = sitemapXml();
  for (const t of tools) assert.ok(x.includes(`/tools/${t.slug}`));
});
