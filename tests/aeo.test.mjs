import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { KIT } from '../src/lib/kit.ts';
import { kitProductSchema, webApplicationSchema } from '../src/lib/seo/schema.ts';
import { PAGE_DATES, pageDate } from '../src/lib/seo/page-dates.ts';

test('kit Product schema price comes from kit.ts', () => {
  const p = kitProductSchema({ preorderOpen: true });
  assert.equal(p['@type'], 'Product');
  assert.equal(p.offers.price, String(KIT.preorderPrice));
  assert.equal(p.offers.priceCurrency, 'ZAR');
  assert.equal(p.offers.availability, 'https://schema.org/PreOrder');
  assert.equal('availability' in kitProductSchema({ preorderOpen: false }).offers, false);
});

test('WebApplication schema is free and in ZAR', () => {
  const w = webApplicationSchema({ name: 'X', path: '/tax-tools/cgt', description: 'd' });
  assert.equal(w['@type'], 'WebApplication');
  assert.equal(w.url, 'https://satoshisandrands.com/tax-tools/cgt');
  assert.equal(w.offers.price, '0');
});

test('page dates are real ISO dates, not today by default', () => {
  for (const [path, d] of Object.entries(PAGE_DATES)) {
    assert.match(d, /^\d{4}-\d{2}-\d{2}$/, path);
    assert.ok(!Number.isNaN(pageDate(path).getTime()), path);
  }
  assert.ok(new Set(Object.values(PAGE_DATES)).size > 3);
  assert.equal(pageDate('/nope'), undefined);
});

test('comparison page: prices from kit.ts, dated, FAQ answers visible, disclaimer kept', async () => {
  const { comparedArticle, comparedFaqs, CHECKED_ON } = await import('../src/content/blog/compared.ts');
  const c = comparedArticle.content;
  assert.ok(c.includes(`R${KIT.preorderPrice} pre-order`));
  assert.ok(c.includes(`R${KIT.launchPrice} after launch`));
  assert.ok(c.includes(KIT.deliveryDate));
  assert.ok(c.includes(`Last checked ${CHECKED_ON}`));
  assert.ok(c.includes('Not financial or tax advice. Consult a registered tax practitioner.'));
  for (const f of comparedFaqs) assert.ok(c.includes(`<h3>${f.q}</h3>`), f.q);
  assert.equal(comparedArticle.faqs.length, comparedFaqs.length);
  assert.ok(!/<[^>]+>/.test(comparedArticle.faqs[1].a));
});

test('comparison page is linked from /tax-tools, llms.txt and the sitemap source', () => {
  const slug = 'crypto-tax-tools-south-africa-compared';
  assert.ok(readFileSync('src/app/tax-tools/page.tsx', 'utf8').includes(slug));
  assert.ok(readFileSync('src/app/llms.txt/route.ts', 'utf8').includes(slug));
  assert.ok(readFileSync('src/content/blog/articles.ts', 'utf8').includes('comparedArticle'));
});
