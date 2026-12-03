import { expect, test } from '@playwright/test';

// New Year strip and firework band under body[data-new-year] (the First light
// switch in ChristmasTheme, 1 to 7 January SA time), against a local
// dev server only. Run like festive.spec.mjs:
//   npx next dev -p 3111
//   E2E_BASE_URL=http://localhost:3111 SHOTS_DIR=<dir> npx playwright test newyear.spec.mjs
// @playwright/test is not a dependency of this repo: copy this file into a
// throwaway folder with @playwright/test installed and run it there.
const base = process.env.E2E_BASE_URL ?? 'http://localhost:3111';
const shots = process.env.SHOTS_DIR;
if (!['localhost', '127.0.0.1'].includes(new URL(base).hostname)) throw new Error(`Refusing: ${base} is not local`);

test.setTimeout(180_000);

const LONG = 'Happy New Year from SatoshisAndRands. The 2027/28 tax year starts on 1 March.';
const SHORT = 'Happy New Year from SatoshisAndRands.';
const ACCENT = 'Gelukkige Nuwejaar';
const XMAS_SHORT = 'Merry Christmas from SatoshisAndRands.';

async function block(page) {
  await page.route('**/api/market', (r) => r.abort());
  await page.route('**/api/news', (r) => r.abort());
}
const attrs = (page) =>
  page.evaluate(() => ({ xmas: document.body.hasAttribute('data-christmas'), ny: document.body.hasAttribute('data-new-year') }));
const noOverflow = (page) => page.locator('.festive-strip').evaluate((el) => el.scrollWidth <= el.clientWidth);
const strip = (page) => page.locator('.festive-strip');
const nyGroup = (page) => page.locator('.festive-strip-newyear');
const xmasGroup = (page) => page.locator('.festive-strip-christmas');

test.describe('desktop clock', () => {
  test.use({ viewport: { width: 1440, height: 900 } });

  test('a tab open over midnight on 31 December flips from Christmas to New Year', async ({ page }) => {
    await page.clock.install({ time: new Date('2026-12-31T23:59:50+02:00') });
    await block(page);
    await page.goto(`${base}/`, { waitUntil: 'networkidle' });
    expect(await attrs(page)).toEqual({ xmas: true, ny: false });
    await expect(xmasGroup(page)).toBeVisible();
    await expect(nyGroup(page)).toBeHidden();

    await page.clock.runFor(20_000);
    expect(await attrs(page)).toEqual({ xmas: false, ny: true });
    await expect(strip(page)).toBeVisible();
    await expect(nyGroup(page)).toBeVisible();
    await expect(nyGroup(page).locator('.festive-strip-long')).toHaveText(LONG);
    await expect(nyGroup(page).locator('.festive-strip-accent')).toHaveText(ACCENT);
    await expect(xmasGroup(page)).toBeHidden();
    await expect(xmasGroup(page).locator('.festive-strip-long')).toBeHidden();
    await expect(page.getByText(XMAS_SHORT, { exact: true })).toBeHidden();
    expect(await strip(page).boundingBox()).toMatchObject({ x: 0, y: 0, width: 1440, height: 36 });
    expect(await noOverflow(page)).toBe(true);

    const band = page.locator('.festive-lights');
    await expect(band).toBeVisible();
    expect(await band.evaluate((el) => getComputedStyle(el).pointerEvents)).toBe('none');
    expect(await band.evaluate((el) => getComputedStyle(el).backgroundImage)).toContain('newyear-bursts.svg');
    expect((await band.boundingBox()).height).toBe(34);
    // Trimm's First light illustration shows beside the wordmark alongside the strip.
    await expect.poll(() => page.locator('.christmas-mark').first().evaluate((el) => getComputedStyle(el, '::after').backgroundImage))
      .toContain('first-light-2027');
  });

  test('8 January: neither attribute, strip and band hidden', async ({ page }) => {
    await page.clock.install({ time: new Date('2027-01-08T00:00:05+02:00') });
    await block(page);
    await page.goto(`${base}/`, { waitUntil: 'networkidle' });
    expect(await attrs(page)).toEqual({ xmas: false, ny: false });
    await expect(strip(page)).toBeHidden();
    await expect(page.locator('.festive-lights')).toBeHidden();
  });

  test('tax tools: the fixed nav sits under the New Year strip', async ({ page }) => {
    await page.clock.install({ time: new Date('2027-01-03T10:00:00+02:00') });
    await block(page);
    await page.goto(`${base}/tax-tools/cgt`, { waitUntil: 'networkidle' });
    expect(await attrs(page)).toEqual({ xmas: false, ny: true });
    const nb = await page.locator('nav.brand-app-nav').boundingBox();
    expect(nb.y).toBe(36);
    expect(await page.evaluate(() => document.elementFromPoint(720, 18)?.closest('.festive-strip') !== null)).toBe(true);
    const lb = await page.locator('.festive-lights').boundingBox();
    expect(Math.abs(lb.y - (nb.y + nb.height))).toBeLessThanOrEqual(1);
    expect(lb.height).toBe(34);
    if (shots) await page.screenshot({ path: `${shots}/sx-newyear-taxtools-desktop.png` });
  });

  test('desktop homepage screenshot', async ({ page }) => {
    await page.clock.install({ time: new Date('2027-01-01T09:00:00+02:00') });
    await block(page);
    await page.goto(`${base}/`, { waitUntil: 'networkidle' });
    await expect(nyGroup(page)).toBeVisible();
    if (shots) await page.screenshot({ path: `${shots}/sx-newyear-desktop.png` });
  });
});

for (const width of [768, 900]) {
  test.describe(`width ${width}`, () => {
    test.use({ viewport: { width, height: 900 } });
    test('long New Year copy fits on one unclipped line', async ({ page }) => {
      await page.clock.install({ time: new Date('2027-01-02T09:00:00+02:00') });
      await block(page);
      for (const route of ['/', '/tax-tools/cgt', '/blog']) {
        await page.goto(`${base}${route}`, { waitUntil: 'networkidle' });
        await expect(nyGroup(page).locator('.festive-strip-long')).toBeVisible();
        await expect(nyGroup(page).locator('.festive-strip-short')).toBeHidden();
        expect(await noOverflow(page)).toBe(true);
        expect((await strip(page).boundingBox()).height).toBe(36);
      }
    });
  });
}

test.describe('phone', () => {
  test.use({ viewport: { width: 390, height: 844 } });

  test('short copy on one 32px line; the menu button still opens', async ({ page }) => {
    await page.clock.install({ time: new Date('2027-01-01T09:00:00+02:00') });
    await block(page);
    await page.goto(`${base}/`, { waitUntil: 'networkidle' });
    expect(await attrs(page)).toEqual({ xmas: false, ny: true });
    await expect(nyGroup(page).locator('.festive-strip-short')).toBeVisible();
    await expect(nyGroup(page).locator('.festive-strip-short')).toHaveText(SHORT);
    await expect(strip(page)).toContainText(ACCENT);
    expect((await strip(page).boundingBox()).height).toBe(32);
    expect((await nyGroup(page).locator('.festive-strip-long').boundingBox()).width).toBeLessThanOrEqual(1);
    expect(await noOverflow(page)).toBe(true);
    if (shots) await page.screenshot({ path: `${shots}/sx-newyear-phone.png` });

    const button = page.locator('.site-mobile-nav button');
    await button.click({ timeout: 5000 });
    await expect(page.locator('#mobile-site-links')).toBeVisible();
    await expect(button).toHaveAttribute('aria-expanded', 'true');
  });
});
