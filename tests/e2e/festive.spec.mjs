import { expect, test } from '@playwright/test';

// December strip and lights, against a local dev server only:
//   npx next dev -p 3111
//   E2E_BASE_URL=http://localhost:3111 SHOTS_DIR=<dir> npx playwright test tests/e2e/festive.spec.mjs
// @playwright/test is not a dependency of this repo: copy this file into a
// throwaway folder with @playwright/test installed and run it there. Not part
// of `npm test`, which only collects tests/*.test.mjs.
const base = process.env.E2E_BASE_URL ?? 'http://localhost:3111';
const shots = process.env.SHOTS_DIR;
if (!['localhost', '127.0.0.1'].includes(new URL(base).hostname)) throw new Error(`Refusing: ${base} is not local`);

test.setTimeout(180_000);

const LONG = 'Merry Christmas from SatoshisAndRands. Enjoy the break, the tax calculators will still be here in January.';
const SHORT = 'Merry Christmas from SatoshisAndRands.';
const ACCENT = 'Geseënde Kersfees';

async function open(page, on, route = '/') {
  // No live third-party data in tests: the market and news routes are cut off,
  // and the pages render their empty states.
  await page.route('**/api/market', (r) => r.abort());
  await page.route('**/api/news', (r) => r.abort());
  await page.goto(`${base}${route}`, { waitUntil: 'networkidle' });
  // ChristmasTheme decides by the real date; the test sets the gate itself.
  await page.evaluate((v) => {
    document.body.removeAttribute('data-new-year');
    if (v) document.body.setAttribute('data-christmas', '');
    else document.body.removeAttribute('data-christmas');
  }, on);
}

const noOverflow = (page) => page.locator('.festive-strip').evaluate((el) => el.scrollWidth <= el.clientWidth);

// True for each x where the band, if it took the pointer, would be the top element.
const bandOnTop = (page, xs) =>
  page.evaluate((xs) => {
    const band = document.querySelector('.festive-lights');
    const r = band.getBoundingClientRect();
    band.style.pointerEvents = 'auto';
    const out = xs.map((x) => document.elementFromPoint(x, r.top + r.height / 2) === band);
    band.style.pointerEvents = '';
    return out;
  }, xs);

// The element the band hangs from: its parent.
const header = (page) => page.locator('.festive-lights').locator('..');

test.describe('homepage, desktop', () => {
  test.use({ viewport: { width: 1440, height: 900 } });

  test('strip at the very top on one line, lights under the price ticker', async ({ page }) => {
    await open(page, false);
    const nav = page.locator('nav.hv2-nav');
    const ticker = page.locator('.hv2-ticker');
    const navBefore = (await nav.boundingBox());
    const tickerHBefore = (await ticker.boundingBox()).height;
    await page.evaluate(() => document.body.setAttribute('data-christmas', ''));

    const strip = page.locator('.festive-strip');
    await expect(strip).toBeVisible();
    const sb = await strip.boundingBox();
    expect(sb).toMatchObject({ x: 0, y: 0, width: 1440, height: 36 });
    await expect(strip).toContainText(LONG);
    await expect(strip).toContainText(ACCENT);
    await expect(page.locator('.festive-strip-christmas .festive-strip-short')).toBeHidden();
    expect(await noOverflow(page)).toBe(true);
    expect(await strip.evaluate((el) => getComputedStyle(el).backgroundColor)).toBe('rgb(13, 13, 13)');
    expect(await strip.evaluate((el) => getComputedStyle(el).color)).toBe('rgb(244, 239, 230)');
    expect(await page.locator('.festive-strip-christmas .festive-strip-accent').evaluate((el) => getComputedStyle(el).color)).toBe('rgb(245, 166, 35)');

    // The nav moves down by the strip only; nothing changes height.
    const nb = await nav.boundingBox();
    expect(nb.y - navBefore.y).toBe(36);
    expect(nb.height).toBe(navBefore.height);
    expect((await ticker.boundingBox()).height).toBe(tickerHBefore);

    // Lights hang from the ticker's bottom edge, not the nav.
    const lights = page.locator('.festive-lights');
    await expect(lights).toHaveCount(1);
    expect(await header(page).getAttribute('class')).toContain('hv2-ticker');
    const lb = await lights.boundingBox();
    const tb = await ticker.boundingBox();
    expect(lb.height).toBe(30);
    expect(lb.width).toBe(1440);
    expect(Math.abs(lb.y - (tb.y + tb.height))).toBeLessThanOrEqual(1);
    expect(await lights.evaluate((el) => getComputedStyle(el).pointerEvents)).toBe('none');
    expect(await lights.getAttribute('aria-hidden')).toBe('true');
    expect(await bandOnTop(page, [40, 360, 720, 1080, 1400])).toEqual([true, true, true, true, true]);
    // The hero below still takes clicks through the band.
    await page.locator('.hv2-hero a, .hv2-hero input').first().click({ trial: true });
    if (shots) await page.screenshot({ path: `${shots}/sx-festive-desktop.png` });

    // Scrolling: the strip leaves, the sticky nav stays at the top and paints over the lights.
    await page.evaluate(() => window.scrollTo(0, 600));
    await page.waitForTimeout(300);
    expect((await nav.boundingBox()).y).toBe(0);
    await expect(strip).not.toBeInViewport();
    await page.evaluate(() => window.scrollTo(0, 0));
  });

  test('January: without the attribute neither element is visible', async ({ page }) => {
    await open(page, false);
    await expect(page.locator('.festive-strip')).toBeHidden();
    await expect(page.locator('.festive-lights')).toBeHidden();
    await open(page, false, '/tax-tools/cgt');
    await expect(page.locator('.festive-strip')).toBeHidden();
    await expect(page.locator('.festive-lights')).toBeHidden();
    expect((await page.locator('nav.brand-app-nav').boundingBox()).y).toBe(0);
  });
});

test.describe('tax tools, desktop', () => {
  test.use({ viewport: { width: 1440, height: 900 } });

  test('the fixed nav and shell sit under the strip, and the lights hang from the nav', async ({ page }) => {
    await open(page, true, '/tax-tools/cgt');
    const strip = page.locator('.festive-strip');
    await expect(strip).toBeVisible();
    expect(await strip.boundingBox()).toMatchObject({ y: 0, height: 36 });
    await expect(strip).toContainText(LONG);
    const nav = page.locator('nav.brand-app-nav');
    const nb = await nav.boundingBox();
    expect(nb.y).toBe(36);
    expect(nb.height).toBe(60);
    // The strip is not covered by the fixed nav.
    expect(await page.evaluate(() => document.elementFromPoint(720, 18)?.closest('.festive-strip') !== null)).toBe(true);
    const lb = await page.locator('.festive-lights').boundingBox();
    expect(Math.abs(lb.y - (nb.y + nb.height))).toBeLessThanOrEqual(1);
    expect(lb.height).toBe(30);
    expect(await bandOnTop(page, [40, 360, 720, 1080, 1400])).toEqual([true, true, true, true, true]);
    // The scrolling tool area starts under the nav, not behind it.
    const shellTop = await page.locator('.tax-sidebar').evaluate((el) => el.getBoundingClientRect().top).catch(() => null);
    if (shellTop !== null) expect(shellTop).toBeGreaterThanOrEqual(nb.y + nb.height);
    // The tool's own nav links still take clicks.
    await nav.getByRole('link', { name: 'Trader Classifier' }).click({ trial: true });
    if (shots) await page.screenshot({ path: `${shots}/sx-festive-taxtools-desktop.png` });
  });
});

// Every page whose top header carries the band.
const LIGHT_ROUTES = [
  '/',
  '/tax-tools',
  '/tax-tools/cgt',
  '/tax-tools/classifier',
  '/tax-tools/carf',
  '/blog',
  '/blog/declare-crypto-on-itr12',
  '/market',
  '/learn',
  '/learn/glossary',
  '/learn/wallet-security',
];
// Pages with no top header of their own (a back link only): strip, no lights.
const STRIP_ONLY_ROUTES = ['/about', '/privacy', '/crypto-tax-kit'];

test.describe('every public page, desktop', () => {
  test.use({ viewport: { width: 1440, height: 900 } });

  test('one strip on one line; one band hanging from the header and painting over the page', async ({ page }) => {
    const problems = [];
    for (const route of LIGHT_ROUTES) {
      await open(page, true, route);
      await expect(page.locator('.festive-strip')).toHaveCount(1);
      await expect(page.locator('.festive-lights')).toHaveCount(1);
      if (!(await noOverflow(page))) problems.push(`${route} strip overflows`);
      const sb = await page.locator('.festive-strip').boundingBox();
      if (sb.y !== 0 || sb.height !== 36) problems.push(`${route} strip ${JSON.stringify(sb)}`);
      const hb = await header(page).boundingBox();
      const lb = await page.locator('.festive-lights').boundingBox();
      if (Math.abs(lb.y - (hb.y + hb.height)) > 1 || lb.height !== 30) problems.push(`${route} band ${JSON.stringify(lb)}`);
      const hits = await bandOnTop(page, [40, 360, 720, 1080, 1400]);
      if (hits.includes(false)) problems.push(`${route} covered ${JSON.stringify(hits)}`);
      // The header itself sits clear of the strip.
      if (hb.y < 36) problems.push(`${route} header at ${hb.y}`);
    }
    for (const route of STRIP_ONLY_ROUTES) {
      await open(page, true, route);
      await expect(page.locator('.festive-strip')).toHaveCount(1);
      await expect(page.locator('.festive-lights')).toHaveCount(0);
    }
    expect(problems).toEqual([]);
  });
});

for (const width of [640, 768, 900]) {
  test.describe(`width ${width}`, () => {
    test.use({ viewport: { width, height: 900 } });

    test('strip stays on one unclipped line', async ({ page }) => {
      for (const route of ['/', '/tax-tools/cgt', '/blog']) {
        await open(page, true, route);
        await expect(page.locator('.festive-strip')).toBeVisible();
        expect(await noOverflow(page)).toBe(true);
        if (width < 768) await expect(page.locator('.festive-strip-christmas .festive-strip-short')).toBeVisible();
        else await expect(page.locator('.festive-strip-christmas .festive-strip-short')).toBeHidden();
        expect((await page.locator('.festive-strip').boundingBox()).height).toBe(36);
      }
    });
  });
}

test.describe('phone', () => {
  test.use({ viewport: { width: 390, height: 844 } });

  test('strip is one 32px line with the short copy; hero clear of the sticky nav', async ({ page }) => {
    for (const route of ['/', '/tax-tools/cgt', '/blog', '/learn']) {
      await open(page, true, route);
      const strip = page.locator('.festive-strip');
      await expect(strip).toBeVisible();
      expect((await strip.boundingBox()).height).toBe(32);
      await expect(page.locator('.festive-strip-christmas .festive-strip-short')).toBeVisible();
      await expect(page.locator('.festive-strip-christmas .festive-strip-short')).toHaveText(SHORT);
      await expect(strip).toContainText(ACCENT);
      // The long copy stays in the page for screen readers, clipped to 1px.
      expect((await page.locator('.festive-strip-christmas .festive-strip-long').boundingBox()).width).toBeLessThanOrEqual(1);
      expect(await noOverflow(page)).toBe(true);
    }
    await open(page, true, '/tax-tools/cgt');
    expect((await page.locator('nav.brand-app-nav').boundingBox()).y).toBe(32);

    await open(page, true, '/');
    const navBottom = await page.locator('nav.hv2-nav').evaluate((el) => el.getBoundingClientRect().bottom);
    const h1Top = await page.locator('h1').evaluate((el) => el.getBoundingClientRect().top);
    expect(h1Top).toBeGreaterThanOrEqual(navBottom);
    if (shots) await page.screenshot({ path: `${shots}/sx-festive-phone.png` });
  });
});

test.describe('phone, short screen', () => {
  // Short enough that the open site menu reaches up over the lights band.
  test.use({ viewport: { width: 390, height: 520 } });

  test('the site menu opens and paints over the lights', async ({ page }) => {
    await open(page, true, '/');
    const button = page.locator('.site-mobile-nav button');
    await button.click({ timeout: 5000 });
    const menu = page.locator('#mobile-site-links');
    await expect(menu).toBeVisible();
    await expect(button).toHaveAttribute('aria-expanded', 'true');
    const lb = await page.locator('.festive-lights').boundingBox();
    const mb = await menu.boundingBox();
    expect(mb.y).toBeLessThanOrEqual(lb.y);
    const x = mb.x + mb.width / 2;
    expect(await bandOnTop(page, [x])).toEqual([false]);
    const hit = await page.evaluate(([px, py]) => !!document.elementFromPoint(px, py)?.closest('#mobile-site-links'), [x, lb.y + lb.height / 2]);
    expect(hit).toBe(true);
    await menu.getByRole('link', { name: 'Tax tools' }).click({ trial: true });
  });
});


test('First light switches at both Johannesburg midnights on an open page', async ({ page }) => {
  await page.clock.install({ time: new Date('2026-12-31T21:55:00Z') });
  await page.goto(base, { waitUntil: 'domcontentloaded' });
  const body = page.locator('body');
  await expect(body).toHaveAttribute('data-christmas', '', { timeout: 30_000 });
  const icon = page.locator('.christmas-icon:visible').first();
  await icon.hover();
  await expect(icon).toHaveAttribute('title', 'Merry Xmas');
  expect(await icon.evaluate(el => el.matches(':hover') && el.closest('a')?.getAttribute('href') === '/')).toBe(true);
  await page.clock.pauseAt(new Date('2026-12-31T21:59:59Z'));
  await expect(body).not.toHaveAttribute('data-new-year', '');

  await page.clock.fastForward(1000);
  await expect(body).toHaveAttribute('data-new-year', '');
  await expect(icon).toHaveCount(0);
  await expect(body).not.toHaveAttribute('data-christmas', '');
  const mark = page.locator('.christmas-mark').first();
  await expect.poll(() => mark.evaluate(el => getComputedStyle(el, '::after').backgroundImage))
    .toContain('first-light-2027');

  await page.clock.fastForward(7 * 24 * 60 * 60 * 1000 - 1);
  await expect(body).toHaveAttribute('data-new-year', '');
  await page.clock.fastForward(1);
  await expect(body).not.toHaveAttribute('data-new-year', '');
  await expect(body).not.toHaveAttribute('data-christmas', '');
});
