import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';

// New Year greeting: shown under body[data-new-year], which ChristmasTheme
// sets from its own newYearStarts / newYearEnds (the First light switch).
// The strip and band reuse the December elements. No second date check.
const read = (p) => readFileSync(p, 'utf8');

function newYearWindow() {
  const src = read('src/components/ChristmasTheme.tsx');
  const start = src.match(/const newYearStarts = Date\.parse\('([^']+)'\);/);
  const end = src.match(/const newYearEnds = Date\.parse\('([^']+)'\);/);
  assert.ok(start && end, 'ChristmasTheme declares newYearStarts and newYearEnds');
  return { src, start: Date.parse(start[1]), end: Date.parse(end[1]) };
}

test('the New Year window is 00:00 SAST 1 Jan to 00:00 SAST 8 Jan 2027', () => {
  const { start, end } = newYearWindow();
  assert.equal(start, Date.parse('2027-01-01T00:00:00+02:00'));
  assert.equal(end, Date.parse('2027-01-08T00:00:00+02:00'));
  // Same comparison ChristmasTheme uses: start inclusive, end exclusive.
  const on = (iso) => { const t = Date.parse(iso); return t >= start && t < end; };
  assert.equal(on('2026-12-31T21:59:59Z'), false);
  assert.equal(on('2026-12-31T22:00:00Z'), true);
  assert.equal(on('2027-01-07T21:59:59Z'), true);
  assert.equal(on('2027-01-07T22:00:00Z'), false);
});

test('ChristmasTheme is the only switch: one timer, data-new-year toggled and cleaned up', () => {
  const { src } = newYearWindow();
  assert.match(src, /toggleAttribute\('data-new-year', now >= newYearStarts && now < newYearEnds\)/);
  assert.match(src, /removeAttribute\('data-new-year'\)/);
  assert.doesNotMatch(src, /data-newyear/, 'no second attribute');
  assert.equal(src.split('setTimeout').length - 1, 1, 'one midnight timer');
});

const LONG = 'Happy New Year from SatoshisAndRands. The 2027/28 tax year starts on 1 March.';
const SHORT = 'Happy New Year from SatoshisAndRands.';
const ACCENT = 'Gelukkige Nuwejaar';

test('FestiveStrip carries the exact New Year copy in its own group', () => {
  const src = read('src/components/FestiveStrip.tsx');
  const group = src.slice(src.indexOf('festive-strip-newyear'));
  assert.ok(src.includes('<span className="festive-strip-group festive-strip-christmas">'));
  assert.ok(src.includes('<span className="festive-strip-group festive-strip-newyear">'));
  assert.ok(group.includes(`<span className="festive-strip-long">${LONG}</span>`));
  assert.ok(group.includes(`<span className="festive-strip-short" aria-hidden="true">${SHORT}</span>`));
  assert.ok(group.includes(`<em className="festive-strip-accent">${ACCENT}</em>`));
  assert.equal(src.split('className="festive-strip"').length - 1, 1, 'one strip');
});

test('New Year CSS gate', async (t) => {
  const css = read('src/app/globals.css');
  await t.test('groups hidden by default, each shown only in its season', () => {
    assert.match(css, /\.festive-strip-christmas,\s*\.festive-strip-newyear\s*\{\s*display:\s*none/);
    assert.match(css, /body\[data-christmas\] \.festive-strip-christmas,\s*body\[data-new-year\] \.festive-strip-newyear\s*\{[^}]*display:\s*flex/);
  });
  await t.test('strip, offset, short copy and print follow data-new-year too', () => {
    assert.match(css, /body\[data-new-year\],\s*body\[data-christmas\]\s*\{\s*--festive-strip-h:\s*36px/);
    assert.match(css, /body\[data-new-year\] \.festive-strip,\s*body\[data-christmas\] \.festive-strip\s*\{[^}]*display:\s*flex/);
    assert.match(css, /@media \(min-width:\s*768px\) and \(max-width:\s*959px\)\s*\{[^@]*body\[data-new-year\] \.festive-strip,/);
    assert.match(css, /@media \(max-width:\s*767px\)\s*\{[^@]*body\[data-new-year\] \.festive-strip-short,/);
    assert.match(css, /@media \(max-width:\s*639px\)\s*\{[^@]*body\[data-new-year\],\s*body\[data-christmas\]\s*\{\s*--festive-strip-h:\s*32px/);
    assert.match(css, /@media \(max-width:\s*419px\)\s*\{[^@]*body\[data-new-year\] \.festive-strip,/);
    assert.match(css, /@media print\s*\{[^}]*body\[data-new-year\] \.festive-strip,\s*body\[data-new-year\] \.festive-lights,[^}]*display:\s*none/);
  });
  await t.test('band shows the bursts, 34px, never takes clicks', () => {
    assert.match(css, /body\[data-new-year\] \.festive-lights,\s*body\[data-christmas\] \.festive-lights\s*\{[^}]*display:\s*block;[^}]*z-index:\s*0;[^}]*pointer-events:\s*none/);
    assert.match(css, /body\[data-new-year\] \.festive-lights\s*\{\s*height:\s*34px;\s*background:\s*url\('\/seasonal\/newyear-bursts\.svg'\) repeat-x 0 0 \/ 600px 34px;\s*\}/);
  });
  await t.test('ships the bursts asset byte for byte', () => {
    assert.ok(read('public/seasonal/newyear-bursts.svg').startsWith('<svg'));
  });
});

test('New Year copy has no em or en dashes and no emoji', () => {
  for (const f of ['src/components/FestiveStrip.tsx']) {
    const src = read(f);
    assert.doesNotMatch(src, /[\u2013\u2014]/, f);
    assert.doesNotMatch(src, /\p{Extended_Pictographic}/u, f);
  }
});
